<script lang="ts">
  import * as Heading from '@first-commit/svelte/components/heading'
  import * as Image from '@first-commit/svelte/components/image'
  import * as Item from '@first-commit/svelte/components/item'
  import * as Link from '@first-commit/svelte/components/link'
  import * as Text from '@first-commit/svelte/components/text'
  import * as Shell from '@first-commit/svelte/layout/shell'
  import * as Stack from '@first-commit/svelte/layout/stack'

  import type { LibraryItem } from '#/lib/catalog/types'
  import { initLibrary, library } from '#/lib/stores/library'
  import { initLiked, liked as likedStore } from '#/lib/stores/liked'
  import { m } from '#/messages/messages'
  import { localizeHref } from '#/messages/runtime'

  /**
   * The library of the member, in the sidebar, under the main menu: a
   * cover, a title and what it is, the liked tracks first. The page open is
   * highlighted. In a
   * sidebar narrowed to icons, only the covers remain.
   *
   * The server renders it from the cookie; once hydrated, it hands it over
   * to the store and follows it, so a save shows at once.
   */
  interface Props {
    /** The library, as the server rendered it. */
    initial: LibraryItem[]
    /** The liked tracks, as the server rendered them. */
    liked: readonly string[]
    /** Path of the page, without the locale. */
    path: string
  }

  const { initial, liked, path }: Props = $props()

  $effect(() => initLibrary(initial))
  $effect(() => initLiked(liked))
  const items = $derived($library ?? initial)
  const likedCount = $derived(($likedStore ?? liked).length)

  const LIKED_HREF = '/library/liked'

  const describe = (item: LibraryItem) => {
    if (item.type === 'artist') return m[`${key}.artist`]()
    if (item.type === 'album')
      return m[`${key}.album`]({ artist: item.description })
    return m[`${key}.playlist`]({ count: item.trackCount ?? 0 })
  }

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
  {#if items.length === 0}
    <Shell.Expanded>
      <Text.Root
        variant="body-sm"
        tone="muted"
      >
        {m[`${key}.empty`]()}
      </Text.Root>
    </Shell.Expanded>
  {/if}
  <Stack.Root
    as="ul"
    gap="2xs"
  >
    <Item.Root
      as="li"
      interactive
      padding="sm"
      current={path === LIKED_HREF}
    >
      <Item.Media>
        <Image.Root
          src="/images/liked.svg"
          alt=""
          size="md"
          ratio="square"
          bordered
        />
      </Item.Media>
      <Item.Content>
        <Item.Title>
          <Link.Root
            href={localizeHref(LIKED_HREF)}
            underline="none"
            overlay
            current={path === LIKED_HREF}
          >
            <Shell.Label>
              {m['examples.music-streaming-app.liked.title']()}
            </Shell.Label>
          </Link.Root>
        </Item.Title>
        <Shell.Expanded>
          <Item.Description>
            {m[`${key}.playlist`]({ count: likedCount })}
          </Item.Description>
        </Shell.Expanded>
      </Item.Content>
    </Item.Root>
    {#each items as item (`${item.type}-${item.id}`)}
      {@const href = `/${item.type}/${item.id}`}
      <Item.Root
        as="li"
        interactive
        padding="sm"
        current={path === href}
      >
        <Item.Media>
          <Image.Root
            src={item.cover}
            alt=""
            size="md"
            ratio="square"
            shape={item.type === 'artist' ? 'circle' : 'square'}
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
              <Shell.Label>{item.title}</Shell.Label>
            </Link.Root>
          </Item.Title>
          <Shell.Expanded>
            <Item.Description>{describe(item)}</Item.Description>
          </Shell.Expanded>
        </Item.Content>
      </Item.Root>
    {/each}
  </Stack.Root>
</Stack.Root>
