<script lang="ts">
  import { navigate } from 'astro:transitions/client'
  import * as Avatar from '@first-commit/svelte/components/avatar'
  import * as Button from '@first-commit/svelte/components/button'
  import * as Menu from '@first-commit/svelte/components/menu'
  import * as Portal from '@first-commit/svelte/utilities/portal'
  import LibraryIcon from '@lucide/svelte/icons/library'
  import LogOutIcon from '@lucide/svelte/icons/log-out'

  import { MEMBER } from '../data/catalog'
  import { ui } from '../lib/app'

  /** Under the avatar, aligned on its end (one object, not one per render). */
  const positioning = { placement: 'bottom-end' } as const

  /** The member space: the avatar of the member, opening their menu. */
  function act(value: string) {
    if (value === 'library') navigate('/library')
    // There is no account behind the demo.
    if (value === 'sign-out')
      ui.announce('Tonal is a demo: there is no account to sign out of')
  }
</script>

<Menu.Root
  {positioning}
  onSelect={(details) => act(details.value)}
>
  <Menu.Trigger>
    {#snippet asChild(props)}
      <Button.Root
        {...props({ 'aria-label': `Account of ${MEMBER.name}` })}
        variant="ghost"
        tone="neutral"
        size="md"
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
          <Menu.Item value="library"><LibraryIcon />Your library</Menu.Item>
        </Menu.ItemGroup>
        <Menu.Separator />
        <Menu.Item value="sign-out"><LogOutIcon />Sign out</Menu.Item>
      </Menu.Content>
    </Menu.Positioner>
  </Portal.Root>
</Menu.Root>
