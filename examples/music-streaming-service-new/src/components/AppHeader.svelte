<script lang="ts">
  import * as Button from '@first-commit/svelte/components/button'
  import * as Icon from '@first-commit/svelte/components/icon'
  import * as Box from '@first-commit/svelte/layout/box'
  import * as Container from '@first-commit/svelte/layout/container'
  import * as Stack from '@first-commit/svelte/layout/stack'
  import * as Headroom from '@first-commit/svelte/utilities/headroom'
  import * as VisuallyHidden from '@first-commit/svelte/utilities/visually-hidden'
  import { ArrowLeftIcon } from '@lucide/svelte'
  import CastIcon from '@lucide/svelte/icons/cast'
  import type { Snippet } from 'svelte'
  import { m } from '#/messages/messages'

  import AppHeaderSearchField from './AppHeaderSearchField.svelte'

  interface Props {
    account: Snippet<[]>
    isHome?: boolean
  }

  const { account, isHome }: Props = $props()
</script>

<!-- Slides away while the page scrolls down, back as soon as it scrolls up. -->
<Headroom.Root>
  <Box.Root
    surface="canvas"
    border="bottom"
    paddingY="md"
  >
    <Container.Root
      as="header"
      width="2xl"
    >
      <Stack.Root
        direction="row"
        gap="xl"
        align="center"
        justify="between"
      >
        {#if isHome}
          <a
            href="/"
            style="  width: 0;
  height: 0;
  border-style: solid;
  border-width: 0 20px 34.64px 20px;
  border-color: transparent transparent #fff transparent;"
            class="size-(--ds-avatar-size-md) rounded-full"
          >
            <VisuallyHidden.Root> Go to Home </VisuallyHidden.Root>
          </a>
        {:else}
          <Button.Root
            onclick={() => history.back()}
            variant="ghost"
            tone="neutral"
            iconOnly
            aria-label={m['examples.music-streaming-app.header.back']()}
          >
            <!-- Points the other way in right-to-left languages. -->
            <Icon.Root mirror>
              <ArrowLeftIcon />
            </Icon.Root>
          </Button.Root>
        {/if}

        <Box.Root grow>
          <AppHeaderSearchField />
        </Box.Root>

        <Stack.Root
          direction="row"
          gap="md"
        >
          <Button.Root
            variant="ghost"
            tone="neutral"
            iconOnly
            aria-label={m['examples.music-streaming-app.header.cast']()}
          >
            <CastIcon />
          </Button.Root>

          {@render account()}
        </Stack.Root>
      </Stack.Root>
    </Container.Root>
  </Box.Root>
</Headroom.Root>
