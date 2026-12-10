<script lang="ts">
  import { navigate } from 'astro:transitions/client'
  import * as Avatar from '@first-commit/svelte/components/avatar'
  import * as Button from '@first-commit/svelte/components/button'
  import * as Menu from '@first-commit/svelte/components/menu'
  import * as Stack from '@first-commit/svelte/layout/stack'
  import BellIcon from '@lucide/svelte/icons/bell'
  import BellDotIcon from '@lucide/svelte/icons/bell-dot'
  import CheckCheckIcon from '@lucide/svelte/icons/check-check'
  import DiscIcon from '@lucide/svelte/icons/disc-3'
  import ListMusicIcon from '@lucide/svelte/icons/list-music'
  import LogOutIcon from '@lucide/svelte/icons/log-out'
  import SettingsIcon from '@lucide/svelte/icons/settings'
  import UserPlusIcon from '@lucide/svelte/icons/user-plus'

  import {
    MAX_AGE,
    NOTIFICATIONS,
    NOTIFICATIONS_COOKIE,
    type NotificationId,
    SIGNED_OUT_COOKIE,
    serializeRead,
  } from '#/lib/account'
  import { deleteCookie, setCookie } from '#/lib/cookies'
  import { toaster } from '#/lib/toaster'
  import { m } from '#/messages/messages'
  import { localizeHref } from '#/messages/runtime'

  interface Props {
    /** Shows the menus; otherwise, the log in and sign up buttons. */
    loggedIn: boolean
    /** The notifications already read, from their cookie. */
    read: NotificationId[]
  }

  const { loggedIn, read: initialRead }: Props = $props()

  // Demo data: there is no account behind the app yet.
  const member = { name: 'Jade Carter', initials: 'JC', plan: 'Premium' }

  /** Under their trigger, aligned on its end (one object, not one per render). */
  // No portal: the menus render in the header, so they persist with it
  // across pages (a portal's content leaves with the old page's body).
  const positioning = { placement: 'bottom-end' } as const

  /** The account's items that lead to a page. */
  const pages: Record<string, string> = { settings: '/settings' }

  const key = 'examples.music-streaming-app.header'

  /** Demo notifications, each with its icon and text. */
  const notifications = {
    'new-release': {
      icon: DiscIcon,
      text: () =>
        m[`${key}.notifications_new_release`]({ artist: 'Nova Lights' }),
    },
    'playlist-updated': {
      icon: ListMusicIcon,
      text: () =>
        m[`${key}.notifications_playlist_updated`]({ playlist: 'Night Drive' }),
    },
    'new-follower': {
      icon: UserPlusIcon,
      text: () =>
        m[`${key}.notifications_new_follower`]({ name: 'Sam Rivera' }),
    },
  } satisfies Record<NotificationId, unknown>

  // Starts from the cookie, then follows what the menu marks as read.
  // svelte-ignore state_referenced_locally
  let read = $state(initialRead)
  const unread = $derived(NOTIFICATIONS.filter((id) => !read.includes(id)))

  const markRead = (ids: readonly NotificationId[]) => {
    read = [...new Set([...read, ...ids])]
    void setCookie(NOTIFICATIONS_COOKIE, serializeRead(read), MAX_AGE)
  }

  const isNotification = (value: string): value is NotificationId =>
    (NOTIFICATIONS as readonly string[]).includes(value)

  let root = $state<HTMLElement | null>(null)

  /**
   * Renders the page again, for the account the server now sees. The header
   * keeps the account from page to page (`transition:persist`): not this
   * once, or the old one would stay.
   */
  const reload = () => {
    root
      ?.closest('[data-astro-transition-persist]')
      ?.removeAttribute('data-astro-transition-persist')
    return navigate(location.pathname + location.search, { history: 'replace' })
  }

  const signIn = async () => {
    await deleteCookie(SIGNED_OUT_COOKIE)
    await reload()
    toaster.create({
      title: m[`${key}.signed_in`]({ name: member.name }),
      type: 'info',
    })
  }

  const signOut = async () => {
    await setCookie(SIGNED_OUT_COOKIE, '1', MAX_AGE)
    await reload()
    toaster.create({ title: m[`${key}.signed_out`](), type: 'info' })
  }
</script>

<!-- Menu's and Avatar's parts read their root's context: composed here, not in Astro. -->
<Stack.Root
  bind:ref={root}
  direction="row"
  gap="md"
  align="center"
>
  {#if loggedIn}
    <Menu.Root
      {positioning}
      onSelect={(details) => {
        if (details.value === 'mark-all-read') markRead(NOTIFICATIONS)
        else if (isNotification(details.value)) markRead([details.value])
      }}
    >
      <Menu.Trigger>
        {#snippet asChild(props)}
          <Button.Root
            {...props({
              'aria-label': unread.length
                ? m[`${key}.notifications_new`]()
                : m[`${key}.notifications`](),
            })}
            variant="ghost"
            tone="neutral"
            iconOnly
          >
            {#if unread.length}
              <BellDotIcon />
            {:else}
              <BellIcon />
            {/if}
          </Button.Root>
        {/snippet}
      </Menu.Trigger>
      <Menu.Positioner>
        <Menu.Content>
          <Menu.ItemGroup>
            <Menu.ItemGroupLabel>
              {m[`${key}.notifications`]()}
            </Menu.ItemGroupLabel>
            {#each unread as id (id)}
              {@const { icon: NotificationIcon, text } = notifications[id]}
              <Menu.Item value={id}>
                <NotificationIcon />
                {text()}
              </Menu.Item>
            {:else}
              <Menu.Item
                value="empty"
                disabled
              >
                {m[`${key}.notifications_empty`]()}
              </Menu.Item>
            {/each}
          </Menu.ItemGroup>
          {#if unread.length}
            <Menu.Separator />
            <Menu.Item value="mark-all-read">
              <CheckCheckIcon />
              {m[`${key}.notifications_mark_all_read`]()}
            </Menu.Item>
          {/if}
        </Menu.Content>
      </Menu.Positioner>
    </Menu.Root>

    <Menu.Root
      {positioning}
      onSelect={(details) => {
        if (details.value === 'sign-out') void signOut()
        const page = pages[details.value]
        if (page) void navigate(localizeHref(page))
      }}
    >
      <Menu.Trigger>
        {#snippet asChild(props)}
          <Button.Root
            {...props({
              'aria-label': m['examples.music-streaming-app.header.account']({
                name: member.name,
              }),
            })}
            variant="ghost"
            tone="neutral"
            iconOnly
          >
            <!-- No picture behind the demo account: its initials. -->
            <Avatar.Root size="sm">
              <Avatar.Fallback>{member.initials}</Avatar.Fallback>
            </Avatar.Root>
          </Button.Root>
        {/snippet}
      </Menu.Trigger>
      <Menu.Positioner>
        <Menu.Content>
          <Menu.ItemGroup>
            <Menu.ItemGroupLabel>
              {member.name} · {member.plan}
            </Menu.ItemGroupLabel>
            <Menu.Item value="settings">
              <SettingsIcon />
              {m['examples.music-streaming-app.header.settings']()}
            </Menu.Item>
          </Menu.ItemGroup>
          <Menu.Separator />
          <Menu.Item value="sign-out">
            <LogOutIcon />
            {m['examples.music-streaming-app.header.sign_out']()}
          </Menu.Item>
        </Menu.Content>
      </Menu.Positioner>
    </Menu.Root>
  {:else}
    <!-- No account behind the demo: both sign the demo member in. -->
    <Button.Root
      variant="ghost"
      tone="neutral"
      onclick={signIn}
    >
      {m['examples.music-streaming-app.header.log_in']()}
    </Button.Root>
    <Button.Root
      tone="neutral"
      onclick={signIn}
    >
      {m['examples.music-streaming-app.header.sign_up']()}
    </Button.Root>
  {/if}
</Stack.Root>
