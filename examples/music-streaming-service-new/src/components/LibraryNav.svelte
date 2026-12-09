<script lang="ts">
  import * as Heading from '@first-commit/svelte/components/heading'
  import * as Image from '@first-commit/svelte/components/image'
  import * as Item from '@first-commit/svelte/components/item'
  import * as Link from '@first-commit/svelte/components/link'
  import * as Shell from '@first-commit/svelte/layout/shell'
  import * as Stack from '@first-commit/svelte/layout/stack'

  import type { Collection } from '#/lib/catalog/types'
  import { m } from '#/messages/messages'
  import { localizeHref } from '#/messages/runtime'

  /**
   * The albums and playlists of the member, in the sidebar, under the main
   * menu: a cover, a title and what it is. The page open is highlighted. In
   * a sidebar narrowed to icons, only the covers remain. Server-rendered:
   * the layout renders it again on each page.
   */
  interface Props {
    /** The albums and playlists of the member. */
    library: Collection[]
    /** Path of the page, without the locale. */
    path: string
  }

  const { library, path }: Props = $props()

  const key = 'examples.music-streaming-app.library'
  const headingId = $props.id()
</script>

<Stack.Root
  as="section"
  gap="xs"
  aria-labelledby={headingId}
>
  <Shell.Label>
    <Heading.Root
      id={headingId}
      level={2}
      size="sm"
    >
      {m[`${key}.title`]()}
    </Heading.Root>
  </Shell.Label>
  <Stack.Root
    as="ul"
    gap="2xs"
  >
    {#each library as collection (`${collection.type}-${collection.id}`)}
      {@const href = `/${collection.type}/${collection.id}`}
      <Item.Root
        as="li"
        interactive
        padding="sm"
        current={path === href}
      >
        <Item.Media>
          <Image.Root
            src={collection.cover}
            alt=""
            size="md"
            ratio="square"
            bordered
          />
        </Item.Media>
        <Item.Content>
          <Item.Title>
            <Link.Root
              href={localizeHref(href)}
              underline="none"
              overlay
              current={path === href}
            >
              <Shell.Label>{collection.title}</Shell.Label>
            </Link.Root>
          </Item.Title>
          <Shell.Expanded>
            <Item.Description>
              {collection.type === 'album'
                ? m[`${key}.album`]({ artist: collection.artist })
                : m[`${key}.playlist`]({ count: collection.trackCount })}
            </Item.Description>
          </Shell.Expanded>
        </Item.Content>
      </Item.Root>
    {/each}
  </Stack.Root>
</Stack.Root>
