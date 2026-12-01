<script
  lang="ts"
  module
>
  import * as Button from '@first-commit/components/button'
  import * as ImageCropper from '@first-commit/components/image-cropper'
  import { defineMeta } from '@storybook/addon-svelte-csf'
  import { expect, fn } from 'storybook/test'
  import type { ComponentProps } from 'svelte'

  type Args = ComponentProps<typeof ImageCropper.Root>

  const { Story } = defineMeta({
    title: 'Components/ImageCropper',
    component: ImageCropper.Root,
    parameters: {
      docs: {
        description: {
          component:
            'Accessible image cropper with a resizable selection. Full documentation can be found at https://ark-ui.com/docs/components/image-cropper',
        },
      },
    },
    args: {
      onCropChange: fn(),
      onZoomChange: fn(),
    },
    argTypes: {
      cropShape: {
        control: { type: 'radio' },
        options: ['rectangle', 'circle'],
      },
    },
    render: template,
    tags: ['autodocs'],
  })
</script>
{#snippet template(args: Args)}
  <ImageCropper.Root {...args}>
    <ImageCropper.Viewport>
      <ImageCropper.Image
        src="/images/slide-3.svg"
        alt="Mountain view"
      />
      <ImageCropper.Selection>
        {#each [
          'nw',
          'n',
          'ne',
          'e',
          'se',
          's',
          'sw',
          'w',
        ] as const as position (position)}
          <ImageCropper.Handle {position} />
        {/each}
        <ImageCropper.Grid axis="horizontal" />
        <ImageCropper.Grid axis="vertical" />
      </ImageCropper.Selection>
    </ImageCropper.Viewport>
  </ImageCropper.Root>
{/snippet}

<Story
  name="Default"
  play={async ({ canvasElement }) => {
    // zag renders the image as presentational: the cropper root is labelled.
    const image = canvasElement.querySelector('img')

    await expect(image).toHaveAttribute('src', '/images/slide-3.svg')
    await expect(image).toHaveAttribute('role', 'presentation')
  }}
/>

<Story
  name="Square aspect ratio"
  args={{ aspectRatio: 1 }}
/>

<Story
  name="Circle"
  args={{ cropShape: 'circle' }}
/>

<Story
  name="Controlled zoom"
  play={async ({ canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole('button', { name: 'Zoom in' }))

    await expect(canvas.getByTestId('zoom')).toHaveTextContent('1.5')
  }}
>
  {#snippet template(args)}
    {let zoom = $state(1)}

    <Button.Root
      type="button"
      onclick={() => (zoom += 0.5)}
    >
      Zoom in
    </Button.Root>
    <ImageCropper.Root
      {...args}
      bind:zoom
    >
      <ImageCropper.Viewport>
        <ImageCropper.Image
          src="/images/slide-3.svg"
          alt="Mountain view"
        />
        <ImageCropper.Selection />
      </ImageCropper.Viewport>
    </ImageCropper.Root>
    <output data-testid="zoom">{zoom}</output>
  {/snippet}
</Story>
