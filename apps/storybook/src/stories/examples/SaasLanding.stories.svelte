<script
  lang="ts"
  module
>
  import { defineMeta } from '@storybook/addon-svelte-csf'
  import { expect, waitFor, within } from 'storybook/test'

  import LandingPage from './landing/LandingPage.svelte'

  const { Story } = defineMeta({
    title: 'Examples/SaaS landing page',
    component: LandingPage,
    parameters: {
      layout: 'fullscreen',
      docs: {
        description: {
          component:
            'Marketing page of a fictional SaaS, composed from the components and the `button` recipe only: `Badge`, `Card`, `SegmentGroup` (billing period), `Accordion` (FAQ), `Field`, `Button`, `Avatar` and a `Drawer` for the mobile menu. It is built for search engines and assistive technologies: one `h1` and an ordered heading outline, landmarks named by their heading, a skip link, a `<dl>` for figures, `<figure>`/`<blockquote>` testimonials, meta and Open Graph tags, and schema.org structured data (`SoftwareApplication`, `Organization`, `FAQPage`). Switch the theme, brand and density in the toolbar.',
        },
        story: { inline: false, iframeHeight: 900 },
      },
    },
    tags: ['autodocs'],
  })
</script>

<Story
  name="Default"
  play={async ({ canvas, canvasElement, userEvent }) => {
    const document = canvasElement.ownerDocument

    // Document outline: one h1, landmarks, skip link.
    await expect(canvas.getAllByRole('heading', { level: 1 })).toHaveLength(1)
    await expect(canvas.getByRole('banner')).toBeInTheDocument()
    await expect(canvas.getByRole('main')).toBeInTheDocument()
    await expect(canvas.getByRole('contentinfo')).toBeInTheDocument()
    await expect(
      canvas.getByRole('link', { name: 'Skip to content' }),
    ).toHaveAttribute('href', '#main')

    // SEO: title, description and structured data in the head.
    await expect(document.title).toContain('Orbitale')
    await expect(
      document.querySelector('meta[name="description"]'),
    ).toHaveAttribute('content', expect.stringContaining('reconciliation'))
    const types = [
      ...document.querySelectorAll('script[type="application/ld+json"]'),
    ].map((script) => JSON.parse(script.textContent ?? '{}')['@type'])
    await expect(types).toEqual(
      expect.arrayContaining([
        'SoftwareApplication',
        'Organization',
        'FAQPage',
      ]),
    )

    // Billing period updates the prices.
    const pricing = within(
      canvas.getByRole('region', {
        name: 'Simple pricing that scales with you',
      }),
    )
    await expect(pricing.getByText('€119')).toBeVisible()
    await userEvent.click(pricing.getByText('Monthly'))
    await waitFor(() => expect(pricing.getByText('€149')).toBeVisible())

    // FAQ answers expand.
    const question = canvas.getByRole('button', {
      name: 'Where is our data hosted?',
    })
    await userEvent.click(question)
    await expect(question).toHaveAttribute('aria-expanded', 'true')

    // Sign-up form validates the email.
    const form = within(
      canvas.getByRole('form', { name: 'Start your faster close today' }),
    )
    const email = form.getByRole('textbox', { name: 'Work email' })
    await userEvent.type(email, 'not-an-email')
    await userEvent.click(
      form.getByRole('button', { name: 'Start free trial' }),
    )
    await expect(email).toHaveAttribute('aria-invalid', 'true')
    await expect(email).toHaveFocus()

    await userEvent.clear(email)
    await userEvent.type(email, 'ines@halden.example')
    await userEvent.click(
      form.getByRole('button', { name: 'Start free trial' }),
    )
    await expect(form.getByRole('status')).toHaveTextContent(
      'ines@halden.example',
    )
  }}
/>

<!-- The test runner has a fixed 1024px viewport: this story is for review in Storybook. -->
<Story
  name="Mobile"
  globals={{ viewport: { value: 'mobile1', isRotated: false } }}
/>
