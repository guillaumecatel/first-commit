<script lang="ts">
  import * as Toast from '@first-commit/svelte/components/toast'
  import XIcon from '@lucide/svelte/icons/x'

  import { toaster } from '#/lib/toaster'
  import { m } from '#/messages/messages'

  /** The toasts of the app (`#/lib/toaster`), with their action. */
</script>

<Toast.Toaster {toaster}>
  {#snippet children(toast)}
    <Toast.Root>
      <Toast.Title>{toast().title}</Toast.Title>
      {#if toast().description}
        <Toast.Description>{toast().description}</Toast.Description>
      {/if}
      {#if toast().action}
        <Toast.ActionTrigger>{toast().action?.label}</Toast.ActionTrigger>
      {/if}
      <Toast.CloseTrigger
        aria-label={m['examples.music-streaming-app.library.close_toast']()}
      >
        <XIcon />
      </Toast.CloseTrigger>
    </Toast.Root>
  {/snippet}
</Toast.Toaster>
