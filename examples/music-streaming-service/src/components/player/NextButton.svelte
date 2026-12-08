<script lang="ts">
  import * as Button from '@first-commit/svelte/components/button'
  import * as Icon from '@first-commit/svelte/components/icon'
  import SkipForwardIcon from '@lucide/svelte/icons/skip-forward'

  import { player } from '#/lib/app'
  import { t } from './messages'
</script>

<Button.Root
  variant="ghost"
  tone="neutral"
  size="sm"
  iconOnly
  aria-label={t('next')}
  onclick={() => player.next()}
>
  <!-- Points the other way in right-to-left languages. -->
  <Icon.Root mirror><SkipForwardIcon /></Icon.Root>
</Button.Root>
