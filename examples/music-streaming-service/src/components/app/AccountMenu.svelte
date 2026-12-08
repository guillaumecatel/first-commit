<script lang="ts">
  import * as Avatar from '@first-commit/svelte/components/avatar'
  import * as Button from '@first-commit/svelte/components/button'
  import * as Menu from '@first-commit/svelte/components/menu'
  import * as Portal from '@first-commit/svelte/utilities/portal'
  import LogOutIcon from '@lucide/svelte/icons/log-out'
  import SettingsIcon from '@lucide/svelte/icons/settings'
  import UserIcon from '@lucide/svelte/icons/user'

  import { MEMBER } from '#/data/catalog'
  import { m } from '#/messages/messages'

  /**
   * The member's avatar, opening their menu on click. The items do nothing
   * yet: there is no account behind the demo.
   */
  interface Props {
    /** Called with the value of the chosen item. */
    onSelect?: (value: 'profile' | 'settings' | 'sign-out') => void
  }

  let { onSelect }: Props = $props()

  /** Under the avatar, aligned on its end (one object, not one per render). */
  const positioning = { placement: 'bottom-end' } as const
</script>

<Menu.Root
  {positioning}
  onSelect={(details) =>
    onSelect?.(details.value as 'profile' | 'settings' | 'sign-out')}
>
  <Menu.Trigger>
    {#snippet asChild(props)}
      <Button.Root
        {...props({
          'aria-label': m['examples.music-streaming-app.header.account']({
            name: MEMBER.name,
          }),
        })}
        variant="ghost"
        tone="neutral"
        iconOnly
      >
        <Avatar.Root size="sm">
          <Avatar.Fallback>{MEMBER.initials}</Avatar.Fallback>
        </Avatar.Root>
      </Button.Root>
    {/snippet}
  </Menu.Trigger>
  <Portal.Root>
    <Menu.Positioner>
      <Menu.Content>
        <Menu.ItemGroup>
          <Menu.ItemGroupLabel
            >{MEMBER.name} · {MEMBER.plan}</Menu.ItemGroupLabel
          >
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
  </Portal.Root>
</Menu.Root>
