<script lang="ts">
  import * as Toggle from '@first-commit/svelte/components/toggle'
  import ShuffleIcon from '@lucide/svelte/icons/shuffle'

  import { player } from '#/lib/app'
  import { t } from './messages'
</script>

<Toggle.Root
  size="sm"
  bind:pressed={() => player.shuffle, (on) => (player.shuffle = on ?? false)}
  aria-label={t('shuffle')}
>
  <ShuffleIcon />
</Toggle.Root>
