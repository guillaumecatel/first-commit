<script lang="ts">
  import * as Button from '@first-commit/components/button'
  import * as Input from '@first-commit/components/input'
  import * as Portal from '@first-commit/components/portal'
  import * as Tour from '@first-commit/components/tour'
  import XIcon from '@lucide/svelte/icons/x'

  // useTour must run during component initialization, hence this example
  // component instead of an inline story snippet.
  const tour = Tour.useTour({
    steps: [
      {
        id: 'welcome',
        type: 'dialog',
        title: 'Welcome',
        description: 'Let us show you around.',
        actions: [{ label: 'Next', action: 'next' }],
      },
      {
        id: 'search',
        type: 'tooltip',
        title: 'Search',
        description: 'Find anything from here.',
        target: () => document.querySelector<HTMLElement>('#tour-search'),
        actions: [
          { label: 'Back', action: 'prev' },
          { label: 'Finish', action: 'dismiss' },
        ],
      },
    ],
  })
</script>

<Button.Root
  type="button"
  onclick={() => tour().start()}
>
  Start tour
</Button.Root>
<Input.Root
  id="tour-search"
  type="search"
  aria-label="Search"
  class="mt-sm max-w-layout-xs"
/>

<Tour.Root {tour}>
  <Portal.Root>
    <Tour.Backdrop />
    <Tour.Spotlight />
    <Tour.Positioner>
      <Tour.Content>
        <Tour.Arrow>
          <Tour.ArrowTip />
        </Tour.Arrow>
        <Tour.Title />
        <Tour.Description />
        <Tour.ProgressText />
        <Tour.CloseTrigger aria-label="Close tour"><XIcon /></Tour.CloseTrigger>
        <Tour.Control>
          <Tour.Actions>
            {#snippet children(actions)}
              {#each actions() as action (action.label)}
                <Tour.ActionTrigger {action}>{action.label}</Tour.ActionTrigger>
              {/each}
            {/snippet}
          </Tour.Actions>
        </Tour.Control>
      </Tour.Content>
    </Tour.Positioner>
  </Portal.Root>
</Tour.Root>
