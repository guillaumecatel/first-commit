<script lang="ts">
  import * as Accordion from '@first-commit/components/accordion'
  import * as Avatar from '@first-commit/components/avatar'
  import * as Badge from '@first-commit/components/badge'
  import * as Card from '@first-commit/components/card'
  import * as Marquee from '@first-commit/components/marquee'
  import { button, focusRing } from '@first-commit/components/recipes'
  import CustomerLogo from './CustomerLogo.svelte'
  import {
    CUSTOMERS,
    FAQ,
    FEATURES,
    FOOTER,
    PRODUCT,
    STATS,
    TESTIMONIALS,
  } from './data'
  import Glyph from './Glyph.svelte'
  import Pricing from './Pricing.svelte'
  import ProductPreview from './ProductPreview.svelte'
  import Seo from './Seo.svelte'
  import SignupForm from './SignupForm.svelte'
  import SiteHeader from './SiteHeader.svelte'

  /** Page width and gutters shared by every section. */
  const container = 'mx-auto w-full max-w-(--breakpoint-xl) px-md md:px-xl'
  const section = 'scroll-mt-5xl py-4xl md:py-5xl'
  const eyebrow = 'text-label-md text-accent-fg'
  const sectionTitle = 'text-heading-lg md:text-heading-xl text-fg'
  const sectionLead = 'text-body-lg text-fg-muted'
  const footerLink = `rounded-sm text-body-sm text-fg-muted transition-control hover:text-fg ${focusRing}`
</script>

<Seo />

<div class="flex min-h-dvh flex-col bg-bg-canvas text-fg">
  <a
    href="#main"
    class="sr-only z-(--ds-z-toast) rounded-md bg-surface px-md py-xs text-label-md text-fg focus:not-sr-only focus:fixed focus:start-md focus:top-md {focusRing}"
    >Skip to content</a
  >

  <SiteHeader />

  <main
    id="main"
    tabindex="-1"
    class="flex-1 outline-none"
  >
    <!-- Hero -->
    <section
      aria-labelledby="hero-title"
      class="{container} grid items-center gap-3xl py-4xl md:py-5xl lg:grid-cols-2"
    >
      <div class="flex flex-col items-start gap-lg">
        <Badge.Root
          tone="accent"
          variant="subtle"
          >New · Multi-entity consolidation</Badge.Root
        >
        <h1
          id="hero-title"
          class="text-heading-2xl text-fg md:text-display"
        >
          Close your books in days, not weeks
        </h1>
        <p class="max-w-layout-xl {sectionLead}">
          {PRODUCT.name} automates reconciliation, approvals and reporting, so
          your finance team spends its time on decisions instead of
          spreadsheets.
        </p>
        <div class="flex flex-wrap items-center gap-sm">
          <a
            href="#get-started"
            class={button({ size: 'lg' })}
          >
            Start free trial
            <Glyph name="arrow" />
          </a>
          <a
            href="#demo"
            class={button({ size: 'lg', variant: 'outline', tone: 'neutral' })}
            >Book a demo</a
          >
        </div>
        <p class="text-body-sm text-fg-muted">
          14-day free trial · No credit card required
        </p>
      </div>

      <ProductPreview />
    </section>

    <!-- Customers -->
    <section
      aria-labelledby="customers-title"
      class="border-y border-border"
    >
      <div class="{container} flex flex-col items-center gap-md py-xl">
        <h2
          id="customers-title"
          class="text-label-md text-fg-muted"
        >
          Trusted by 2,400+ finance teams
        </h2>
        <Marquee.Root
          pauseOnInteraction
          speed={40}
          aria-label="Customer logos"
        >
          <Marquee.Edge side="start" />
          <Marquee.Viewport>
            <Marquee.Content>
              {#each CUSTOMERS as customer (customer.name)}
                <Marquee.Item>
                  <CustomerLogo {customer} />
                </Marquee.Item>
              {/each}
            </Marquee.Content>
          </Marquee.Viewport>
          <Marquee.Edge side="end" />
        </Marquee.Root>
      </div>
    </section>

    <!-- Features -->
    <section
      id="features"
      aria-labelledby="features-title"
      class="{container} {section} flex flex-col gap-2xl"
    >
      <div class="flex max-w-layout-2xl flex-col gap-sm">
        <p class={eyebrow}>Features</p>
        <h2
          id="features-title"
          class={sectionTitle}
        >
          Everything your close needs, in one place
        </h2>
        <p class={sectionLead}>
          Replace the patchwork of spreadsheets, email threads and exports with
          one system your whole team trusts.
        </p>
      </div>
      <ul class="grid gap-md sm:grid-cols-2 lg:grid-cols-3">
        {#each FEATURES as feature (feature.title)}
          <li class="flex">
            <Card.Root class="w-full">
              <span
                class="inline-flex size-avatar-md items-center justify-center rounded-lg bg-accent-subtle text-accent-fg"
              >
                <Glyph name={feature.icon} />
              </span>
              <Card.Header>
                <Card.Title>{feature.title}</Card.Title>
                <Card.Description>{feature.description}</Card.Description>
              </Card.Header>
            </Card.Root>
          </li>
        {/each}
      </ul>
    </section>

    <!-- Results -->
    <section
      aria-labelledby="results-title"
      class="bg-surface-sunken"
    >
      <div class="{container} {section} flex flex-col gap-2xl">
        <h2
          id="results-title"
          class="{sectionTitle} max-w-layout-2xl"
        >
          Results our customers measure
        </h2>
        <dl class="grid gap-xl sm:grid-cols-3">
          {#each STATS as stat (stat.label)}
            <div
              class="flex flex-col-reverse gap-2xs border-s border-border-strong ps-md"
            >
              <dt class="text-body-md text-fg-muted">{stat.label}</dt>
              <dd class="text-heading-2xl text-fg">{stat.value}</dd>
            </div>
          {/each}
        </dl>
      </div>
    </section>

    <!-- Testimonials -->
    <section
      id="customers"
      aria-labelledby="testimonials-title"
      class="{container} {section} flex flex-col gap-2xl"
    >
      <div class="flex max-w-layout-2xl flex-col gap-sm">
        <p class={eyebrow}>Customers</p>
        <h2
          id="testimonials-title"
          class={sectionTitle}
        >
          Finance teams love the close they get back
        </h2>
      </div>
      <ul class="grid gap-md lg:grid-cols-3">
        {#each TESTIMONIALS as testimonial (testimonial.name)}
          <li class="flex">
            <Card.Root class="w-full">
              <figure class="flex h-full flex-col justify-between gap-lg">
                <blockquote class="text-body-lg text-fg">
                  <p>“{testimonial.quote}”</p>
                </blockquote>
                <figcaption class="flex items-center gap-sm">
                  <Avatar.Root
                    size="md"
                    aria-hidden="true"
                  >
                    <Avatar.Fallback>{testimonial.initials}</Avatar.Fallback>
                  </Avatar.Root>
                  <span class="flex flex-col">
                    <span class="text-label-md text-fg"
                      >{testimonial.name}</span
                    >
                    <span class="text-body-sm text-fg-muted"
                      >{testimonial.role}</span
                    >
                  </span>
                </figcaption>
              </figure>
            </Card.Root>
          </li>
        {/each}
      </ul>
    </section>

    <!-- Pricing -->
    <section
      id="pricing"
      aria-labelledby="pricing-title"
      class="border-t border-border bg-surface"
    >
      <div class="{container} {section} flex flex-col items-center gap-2xl">
        <div
          class="flex max-w-layout-2xl flex-col items-center gap-sm text-center"
        >
          <p class={eyebrow}>Pricing</p>
          <h2
            id="pricing-title"
            class={sectionTitle}
          >
            Simple pricing that scales with you
          </h2>
          <p class={sectionLead}>
            Every plan includes unlimited transactions, bank feeds and support.
          </p>
        </div>
        <Pricing />
      </div>
    </section>

    <!-- FAQ -->
    <section
      id="faq"
      aria-labelledby="faq-title"
      class="{container} {section} grid gap-2xl lg:grid-cols-3"
    >
      <div class="flex flex-col gap-sm">
        <p class={eyebrow}>FAQ</p>
        <h2
          id="faq-title"
          class={sectionTitle}
        >
          Questions, answered
        </h2>
        <p class={sectionLead}>
          Something else?
          <a
            href="#contact-sales"
            class="rounded-sm text-accent-fg underline underline-offset-2 {focusRing}"
            >Talk to our team</a
          >.
        </p>
      </div>
      <Accordion.Root
        collapsible
        class="lg:col-span-2"
      >
        {#each FAQ as item (item.value)}
          <Accordion.Item value={item.value}>
            <Accordion.ItemTrigger>
              {item.question}
              <Accordion.ItemIndicator>
                <Glyph name="chevron" />
              </Accordion.ItemIndicator>
            </Accordion.ItemTrigger>
            <Accordion.ItemContent>
              <p class="pb-md">{item.answer}</p>
            </Accordion.ItemContent>
          </Accordion.Item>
        {/each}
      </Accordion.Root>
    </section>

    <!-- Call to action -->
    <section
      id="get-started"
      aria-labelledby="cta-title"
      class="{container} pb-4xl md:pb-5xl"
    >
      <div
        class="flex flex-col items-center gap-lg rounded-2xl bg-surface-raised px-md py-3xl text-center shadow-md md:px-3xl"
      >
        <h2
          id="cta-title"
          class={sectionTitle}
        >
          Start your faster close today
        </h2>
        <p class="max-w-layout-xl {sectionLead}">
          Set up in an afternoon. Our team migrates your data for free.
        </p>
        <SignupForm labelledby="cta-title" />
      </div>
    </section>
  </main>

  <footer class="border-t border-border bg-surface">
    <div class="{container} grid gap-2xl py-3xl md:grid-cols-4">
      <div class="flex flex-col gap-sm">
        <p class="flex items-center gap-xs text-heading-sm text-fg">
          <span class="text-accent-fg"><Glyph name="logo" /></span>
          {PRODUCT.name}
        </p>
        <p class="text-body-sm text-fg-muted">
          The finance operations platform for modern finance teams.
        </p>
      </div>
      {#each FOOTER as column (column.title)}
        <nav aria-labelledby="footer-{column.title.toLowerCase()}">
          <h2
            id="footer-{column.title.toLowerCase()}"
            class="mb-sm text-label-md text-fg"
          >
            {column.title}
          </h2>
          <ul class="flex flex-col gap-xs">
            {#each column.links as link (link)}
              <li>
                <a
                  href="#{link.toLowerCase()}"
                  class={footerLink}
                  >{link}</a
                >
              </li>
            {/each}
          </ul>
        </nav>
      {/each}
    </div>
    <div class="border-t border-border">
      <div
        class="{container} flex flex-col gap-sm py-md text-body-sm text-fg-muted sm:flex-row sm:items-center sm:justify-between"
      >
        <p>© 2026 {PRODUCT.name} SAS. All rights reserved.</p>
        <ul class="flex gap-md">
          {#each ['Privacy', 'Terms', 'Cookies'] as link (link)}
            <li>
              <a
                href="#{link.toLowerCase()}"
                class={footerLink}
                >{link}</a
              >
            </li>
          {/each}
        </ul>
      </div>
    </div>
  </footer>
</div>
