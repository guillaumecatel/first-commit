<script lang="ts">
  import { navigate } from 'astro:transitions/client'
  import * as Avatar from '@first-commit/svelte/components/avatar'
  import * as Button from '@first-commit/svelte/components/button'
  import * as Menu from '@first-commit/svelte/components/menu'
  import * as Stack from '@first-commit/svelte/layout/stack'
  import BellIcon from '@lucide/svelte/icons/bell'
  import CheckCheckIcon from '@lucide/svelte/icons/check-check'
  import DiscIcon from '@lucide/svelte/icons/disc-3'
  import ListMusicIcon from '@lucide/svelte/icons/list-music'
  import LogOutIcon from '@lucide/svelte/icons/log-out'
  import SettingsIcon from '@lucide/svelte/icons/settings'
  import UserIcon from '@lucide/svelte/icons/user'
  import UserPlusIcon from '@lucide/svelte/icons/user-plus'

  import { m } from '#/messages/messages'
  import { localizeHref } from '#/messages/runtime'

  interface Props {
    /** Shows the menus; otherwise, the log in and sign up buttons. */
    loggedIn: boolean
  }

  const { loggedIn }: Props = $props()

  // Demo data: there is no account behind the app yet.
  const member = { name: 'Jade Carter', initials: 'JC', plan: 'Premium' }

  /** Under their trigger, aligned on its end (one object, not one per render). */
  // No portal: the menus render in the header, so they persist with it
  // across pages (a portal's content leaves with the old page's body).
  const positioning = { placement: 'bottom-end' } as const

  /** The account's items that lead to a page. */
  const pages: Record<string, string> = { settings: '/settings' }
</script>

<!-- Menu's and Avatar's parts read their root's context: composed here, not in Astro. -->
<Stack.Root
  direction="row"
  gap="md"
  align="center"
>
  {#if loggedIn}
    <Menu.Root {positioning}>
      <Menu.Trigger>
        {#snippet asChild(props)}
          <Button.Root
            {...props({
              'aria-label':
                m['examples.music-streaming-app.header.notifications'](),
            })}
            variant="ghost"
            tone="neutral"
            iconOnly
          >
            <BellIcon />
          </Button.Root>
        {/snippet}
      </Menu.Trigger>
      <Menu.Positioner>
        <Menu.Content>
          <Menu.ItemGroup>
            <Menu.ItemGroupLabel>
              {m['examples.music-streaming-app.header.notifications']()}
            </Menu.ItemGroupLabel>
            <Menu.Item value="new-release">
              <DiscIcon />
              {m[
                'examples.music-streaming-app.header.notifications_new_release'
              ]({
                artist: 'Nova Lights',
              })}
            </Menu.Item>
            <Menu.Item value="playlist-updated">
              <ListMusicIcon />
              {m[
                'examples.music-streaming-app.header.notifications_playlist_updated'
              ]({
                playlist: 'Night Drive',
              })}
            </Menu.Item>
            <Menu.Item value="new-follower">
              <UserPlusIcon />
              {m[
                'examples.music-streaming-app.header.notifications_new_follower'
              ]({
                name: 'Sam Rivera',
              })}
            </Menu.Item>
          </Menu.ItemGroup>
          <Menu.Separator />
          <Menu.Item value="mark-all-read">
            <CheckCheckIcon />
            {m[
              'examples.music-streaming-app.header.notifications_mark_all_read'
            ]()}
          </Menu.Item>
        </Menu.Content>
      </Menu.Positioner>
    </Menu.Root>

    <Menu.Root
      {positioning}
      onSelect={(details) => {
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
            <Avatar.Root size="sm">
              <Avatar.Image
                src="/images/avatar.svg"
                alt=""
              />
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
            <Menu.Item value="profile">
              <UserIcon />
              {m['examples.music-streaming-app.header.profile']()}
            </Menu.Item>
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
    <Button.Root
      variant="ghost"
      tone="neutral"
    >
      {m['examples.music-streaming-app.header.log_in']()}
    </Button.Root>
    <Button.Root tone="neutral">
      {m['examples.music-streaming-app.header.sign_up']()}
    </Button.Root>
  {/if}
</Stack.Root>
