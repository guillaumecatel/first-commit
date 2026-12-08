<script lang="ts">
  import * as Image from '@first-commit/svelte/components/image'

  import { type Collection, coverSrc } from '../data/catalog'
  import { coverTransition } from '../lib/transitions'

  /** Cover of an album or a playlist. */
  interface Props {
    collection: Collection
    /** `full` fills its container; the other sizes are thumbnails. */
    size?: 'full' | 'sm' | 'md' | 'lg'
    /** Names the cover; it is decorative next to its title otherwise. */
    labelled?: boolean
    loading?: 'lazy' | 'eager'
    /** Morphs into the cover of the next page (one per page). */
    transition?: boolean
  }

  let {
    collection,
    size = 'full',
    labelled = false,
    loading = 'lazy',
    transition = false,
  }: Props = $props()
</script>

<Image.Root
  src={coverSrc(collection.id)}
  alt={labelled ? `Cover of ${collection.title}` : ''}
  ratio="square"
  {size}
  {loading}
  style={transition ? coverTransition(collection.id) : undefined}
  bordered
/>
