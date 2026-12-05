<script lang="ts">
  import * as Image from '@first-commit/components/image'

  import { type Collection, coverSrc } from '../data/catalog'

  /** Cover of an album or a playlist. */
  interface Props {
    collection: Collection
    /** `full` fills its container; the other sizes are thumbnails. */
    size?: 'full' | 'sm' | 'md' | 'lg'
    /** Names the cover; it is decorative next to its title otherwise. */
    labelled?: boolean
    loading?: 'lazy' | 'eager'
  }

  let {
    collection,
    size = 'full',
    labelled = false,
    loading = 'lazy',
  }: Props = $props()
</script>

<Image.Root
  src={coverSrc(collection.id)}
  alt={labelled ? `Cover of ${collection.title}` : ''}
  ratio="square"
  {size}
  {loading}
  bordered
/>
