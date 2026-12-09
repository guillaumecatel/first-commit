<script lang="ts">
  import * as Button from '@first-commit/svelte/components/button'
  import * as Image from '@first-commit/svelte/components/image'
  import * as Link from '@first-commit/svelte/components/link'
  import * as MediaCard from '@first-commit/svelte/components/media-card'
  import { PlayIcon } from '@lucide/svelte'

  import { play } from '#/lib/stores/player'
  import { m } from '#/messages/messages'

  interface Props {
    id: string
    title: string
    description: string
    type: 'album' | 'playlist' | 'track'
  }

  const { id, title, description, type }: Props = $props()

  /** The catalog has no audio yet: every card plays the same sample. */
  const DEMO_AUDIO = '/media/sample-audio.webm'

  const cover = $derived(`https://picsum.photos/400?${id}-${title}`)
</script>

<MediaCard.Root interactive>
  <MediaCard.Media>
    <Image.Root
      src={cover}
      alt=""
      ratio="square"
      loading="eager"
      bordered
    />
    <MediaCard.Action>
      <Button.Root
        iconOnly
        aria-label={m['examples.music-streaming-app.home.play']({ title })}
        onclick={() => play({ id, title, description, cover, src: DEMO_AUDIO })}
      >
        <PlayIcon fill="currentColor" />
      </Button.Root>
    </MediaCard.Action>
  </MediaCard.Media>
  <MediaCard.Content>
    <MediaCard.Title>
      <Link.Root
        href={`/${type}/${id}`}
        underline="hover"
        overlay
      >
        {title}
      </Link.Root>
    </MediaCard.Title>
    <MediaCard.Description>
      {description}
    </MediaCard.Description>
  </MediaCard.Content>
</MediaCard.Root>
