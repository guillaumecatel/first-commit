<script lang="ts">
  import * as Button from '@first-commit/svelte/components/button'
  import * as Icon from '@first-commit/svelte/components/icon'
  import SkipBackIcon from '@lucide/svelte/icons/skip-back'

  import { player } from '#/lib/app'
  import { t } from './messages'
</script>

<Button.Root
  variant="ghost"
  tone="neutral"
  size="sm"
  iconOnly
  aria-label={t('previous')}
  onclick={() => player.previous()}
>
  <!-- Points the other way in right-to-left languages. -->
  <Icon.Root mirror><SkipBackIcon /></Icon.Root>
</Button.Root>
