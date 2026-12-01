<script
  lang="ts"
  module
>
  import * as FileUpload from '@first-commit/components/file-upload'
  import { defineMeta } from '@storybook/addon-svelte-csf'
  import { expect, fn } from 'storybook/test'
  import type { ComponentProps } from 'svelte'

  type Args = ComponentProps<typeof FileUpload.Root>

  const { Story } = defineMeta({
    title: 'Components/FileUpload',
    component: FileUpload.Root,
    parameters: {
      docs: {
        description: {
          component:
            'Accessible file upload with a dropzone and a file list. Full documentation can be found at https://ark-ui.com/docs/components/file-upload',
        },
      },
    },
    args: {
      onFileAccept: fn(),
      onFileReject: fn(),
      onFileChange: fn(),
    },
    argTypes: {
      disabled: {
        control: { type: 'boolean' },
      },
    },
    render: template,
    tags: ['autodocs'],
  })
</script>
{#snippet template(args: Args)}
  <FileUpload.Root
    translations={{ dropzone: 'Drag and drop files here' }}
    {...args}
  >
    <FileUpload.Label>Attachments</FileUpload.Label>
    <FileUpload.Dropzone>Drag and drop files here</FileUpload.Dropzone>
    <FileUpload.Trigger>Choose files</FileUpload.Trigger>
    <FileUpload.ItemGroup>
      <FileUpload.Context>
        {#snippet render(fileUpload)}
          {#each fileUpload().acceptedFiles as file (file.name)}
            <FileUpload.Item {file}>
              <FileUpload.ItemPreview type="image/*">
                <FileUpload.ItemPreviewImage />
              </FileUpload.ItemPreview>
              <FileUpload.ItemName />
              <FileUpload.ItemSizeText />
              <FileUpload.ItemDeleteTrigger
                >&#10005;</FileUpload.ItemDeleteTrigger
              >
            </FileUpload.Item>
          {/each}
        {/snippet}
      </FileUpload.Context>
    </FileUpload.ItemGroup>
    <FileUpload.ClearTrigger>Clear</FileUpload.ClearTrigger>
    <FileUpload.HiddenInput />
  </FileUpload.Root>
{/snippet}

<Story
  name="Default"
  args={{ maxFiles: 3 }}
  play={async ({ args, canvasElement, canvas, userEvent }) => {
    const input =
      canvasElement.querySelector<HTMLInputElement>('input[type="file"]')
    const file = new File(['hello'], 'notes.txt', { type: 'text/plain' })

    await userEvent.upload(input as HTMLInputElement, file)

    await expect(await canvas.findByText('notes.txt')).toBeVisible()
    await expect(args.onFileAccept).toHaveBeenCalledWith(
      expect.objectContaining({ files: [file] }),
    )
  }}
/>

<Story
  name="Images only"
  args={{ maxFiles: 3, accept: 'image/*' }}
/>

<Story
  name="Disabled"
  args={{ disabled: true }}
/>
