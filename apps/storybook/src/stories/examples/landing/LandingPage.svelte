<script lang="ts">
  import * as Accordion from '@first-commit/components/accordion'
  import * as Avatar from '@first-commit/components/avatar'
  import * as Badge from '@first-commit/components/badge'
  import * as Card from '@first-commit/components/card'
  import * as Icon from '@first-commit/components/icon'
  import * as Marquee from '@first-commit/components/marquee'
  import { button, focusRing } from '@first-commit/components/recipes'
  import ArrowRightIcon from '@lucide/svelte/icons/arrow-right'
  import CheckIcon from '@lucide/svelte/icons/check'
  import ChevronDownIcon from '@lucide/svelte/icons/chevron-down'
  import OrbitIcon from '@lucide/svelte/icons/orbit'
  import StarIcon from '@lucide/svelte/icons/star'

  import CustomerLogo from './CustomerLogo.svelte'
  import {
    CUSTOMERS,
    FAQ,
    FEATURES,
    FOOTER,
    PRODUCT,
    STATS,
    STEPS,
    TESTIMONIALS,
  } from './data'
  import Pricing from './Pricing.svelte'
  import ProductPreview from './ProductPreview.svelte'
  import Seo from './Seo.svelte'
  import SignupForm from './SignupForm.svelte'
  import SiteHeader from './SiteHeader.svelte'

  /** Page width and gutters shared by every section. */
  const container = 'mx-auto w-full max-w-(--breakpoint-xl) px-md md:px-xl'
  const section = 'scroll-mt-5xl py-4xl md:py-5xl'
  const sectionTitle = 'text-heading-xl md:text-heading-2xl text-fg'
  const sectionLead = 'text-body-lg text-fg-muted'
  const footerLink = `rounded-sm text-body-sm text-fg-muted transition-control hover:text-fg ${focusRing}`

  /** Decorative grid drawn with the border color, faded out from the top. */
  const grid =
    'pointer-events-none absolute inset-0 bg-[linear-gradient(to_right,var(--ds-color-border)_var(--ds-border-width-sm),transparent_var(--ds-border-width-sm)),linear-gradient(to_bottom,var(--ds-color-border)_var(--ds-border-width-sm),transparent_var(--ds-border-width-sm))] bg-size-[var(--ds-space-4xl)_var(--ds-space-4xl)] [mask-image:radial-gradient(ellipse_at_top,black,transparent_70%)]'
  /** Decorative accent glow. */
  const glow =
    'pointer-events-none absolute inset-x-0 top-0 h-full bg-radial-[ellipse_at_top] from-accent-subtle to-transparent to-60%'

  const [featured, ...features] = FEATURES
  const [spotlight, ...testimonials] = TESTIMONIALS

  const MATCHES = [
    ['Bank · Cloud hosting', 'INV-2041', '€4,210'],
    ['Card · Team offsite', 'Receipt · Hôtel du Lac', '€1,860'],
    ['Bank · Office lease', 'INV-1987', '€12,800'],
  ] as const
</script>

<Seo />

{#snippet eyebrow(label: string)}
  <Badge.Root
    tone="accent"
    variant="outline"
    class="self-start"
    >{label}</Badge.Root
  >
{/snippet}

{#snippet stars()}
  <span
    class="flex gap-3xs text-warning-fg"
    aria-hidden="true"
  >
    {#each [0, 1, 2, 3, 4] as star (star)}
      <Icon.Root size="sm"><StarIcon fill="currentColor" /></Icon.Root>
    {/each}
  </span>
{/snippet}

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
      class="relative overflow-hidden"
    >
      <div
        class={grid}
        aria-hidden="true"
      ></div>
      <div
        class={glow}
        aria-hidden="true"
      ></div>

      <div
        class="{container} relative flex flex-col items-center gap-3xl pt-4xl pb-3xl text-center md:pt-5xl"
      >
        <div class="flex flex-col items-center gap-lg">
          <a
            href="#features"
            class="group flex items-center gap-xs rounded-full border border-border bg-surface py-3xs ps-3xs pe-sm text-label-sm text-fg shadow-xs transition-control hover:border-border-strong {focusRing}"
          >
            <Badge.Root
              tone="accent"
              variant="solid"
              size="sm"
              >New</Badge.Root
            >
            Multi-entity consolidation is here
            <span
              class="text-fg-muted transition-layout group-hover:translate-x-3xs"
              ><Icon.Root size="sm"><ArrowRightIcon /></Icon.Root></span
            >
          </a>
          <h1
            id="hero-title"
            class="max-w-layout-2xl text-heading-2xl text-balance text-fg md:text-display"
          >
            Close your books in days,
            <span class="text-accent-fg">not weeks</span>
          </h1>
          <p class="max-w-layout-xl text-balance {sectionLead}">
            {PRODUCT.name} automates reconciliation, approvals and reporting, so
            your finance team spends its time on decisions instead of
            spreadsheets.
          </p>
          <div class="flex flex-wrap items-center justify-center gap-sm">
            <a
              href="#get-started"
              class={button({ size: 'lg' })}
            >
              Start free trial
              <ArrowRightIcon />
            </a>
            <a
              href="#demo"
              class={button({
                size: 'lg',
                variant: 'outline',
                tone: 'neutral',
              })}
              >Book a demo</a
            >
          </div>
          <div
            class="flex flex-wrap items-center justify-center gap-sm text-body-sm text-fg-muted"
          >
            <span class="flex -space-x-xs">
              {#each TESTIMONIALS as person (person.name)}
                <Avatar.Root
                  size="sm"
                  aria-hidden="true"
                  class="ring-2 ring-bg-canvas"
                >
                  <Avatar.Fallback>{person.initials}</Avatar.Fallback>
                </Avatar.Root>
              {/each}
            </span>
            <span class="flex items-center gap-xs">
              {@render stars()}
              <span>Rated 4.9 out of 5 by 2,400+ finance teams</span>
            </span>
          </div>
        </div>

        <div class="w-full max-w-(--breakpoint-lg) text-start">
          <ProductPreview />
        </div>
      </div>
    </section>

    <!-- Customers -->
    <section
      aria-labelledby="customers-title"
      class="{container} flex flex-col items-center gap-lg py-2xl"
    >
      <h2
        id="customers-title"
        class="text-label-md text-fg-muted"
      >
        Trusted by fast-growing finance teams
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
    </section>

    <!-- Features -->
    <section
      id="features"
      aria-labelledby="features-title"
      class="{container} {section} flex flex-col gap-2xl"
    >
      <div class="flex max-w-layout-2xl flex-col gap-sm">
        {@render eyebrow('Features')}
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

      <ul class="grid gap-md md:grid-cols-2 lg:grid-cols-3">
        <!-- Featured: spans two columns and rows, with an illustration -->
        <li class="flex md:col-span-2 lg:row-span-2">
          <Card.Root
            variant="elevated"
            size="lg"
            class="w-full justify-between overflow-hidden"
          >
            <Card.Header>
              <span
                class="mb-sm inline-flex size-avatar-md items-center justify-center rounded-xl bg-accent-solid text-accent-on-solid"
              >
                <Icon.Root><featured.icon /></Icon.Root>
              </span>
              <Card.Title>{featured.title}</Card.Title>
              <Card.Description>{featured.description}</Card.Description>
            </Card.Header>
            <div
              class="flex flex-col gap-xs rounded-xl bg-surface-sunken p-md"
              aria-hidden="true"
            >
              {#each MATCHES as [source, document, amount] (source)}
                <div
                  class="grid grid-cols-[1fr_auto_1fr] items-center gap-sm text-body-sm"
                >
                  <span
                    class="truncate rounded-lg border border-border bg-surface px-sm py-xs text-fg"
                    >{source}</span
                  >
                  <span
                    class="inline-flex size-avatar-xs items-center justify-center rounded-full bg-success-subtle text-success-fg"
                    ><Icon.Root size="xs"><CheckIcon /></Icon.Root></span
                  >
                  <span
                    class="flex justify-between gap-xs truncate rounded-lg border border-border bg-surface px-sm py-xs text-fg"
                    >{document}<span class="text-fg-muted">{amount}</span></span
                  >
                </div>
              {/each}
            </div>
          </Card.Root>
        </li>
        {#each features as feature (feature.title)}
          <li class="flex">
            <Card.Root
              class="w-full transition-control hover:border-border-strong hover:shadow-md"
            >
              <span
                class="inline-flex size-avatar-md items-center justify-center rounded-xl bg-accent-subtle text-accent-fg"
              >
                <Icon.Root><feature.icon /></Icon.Root>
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

    <!-- How it works -->
    <section
      aria-labelledby="steps-title"
      class="{container} flex flex-col gap-2xl pb-4xl md:pb-5xl"
    >
      <div class="flex max-w-layout-2xl flex-col gap-sm">
        {@render eyebrow('How it works')}
        <h2
          id="steps-title"
          class={sectionTitle}
        >
          Up and running in an afternoon
        </h2>
      </div>
      <ol class="grid gap-xl md:grid-cols-3">
        {#each STEPS as step, index (step.title)}
          <li class="flex flex-col gap-sm border-t-2 border-border pt-lg">
            <span class="flex items-center gap-sm">
              <span
                class="inline-flex size-avatar-sm items-center justify-center rounded-full bg-accent-solid text-label-md text-accent-on-solid"
                >{index + 1}</span
              >
              <span class="text-accent-fg"
                ><Icon.Root><step.icon /></Icon.Root></span
              >
            </span>
            <h3 class="text-heading-sm text-fg">{step.title}</h3>
            <p class="text-body-md text-fg-muted">{step.description}</p>
          </li>
        {/each}
      </ol>
    </section>

    <!-- Results: a nested dark theme root -->
    <section
      aria-labelledby="results-title"
      data-theme="dark"
      class="relative overflow-hidden bg-bg-canvas text-fg"
    >
      <div
        class={glow}
        aria-hidden="true"
      ></div>
      <div
        class="{container} {section} relative flex flex-col items-center gap-2xl text-center"
      >
        <h2
          id="results-title"
          class="{sectionTitle} max-w-layout-2xl text-balance"
        >
          Results our customers measure, not promises
        </h2>
        <dl class="grid w-full gap-md sm:grid-cols-3">
          {#each STATS as stat (stat.label)}
            <div
              class="flex flex-col-reverse gap-xs rounded-2xl border border-border bg-surface p-xl"
            >
              <dt class="text-body-md text-fg-muted">{stat.label}</dt>
              <dd class="text-display text-fg">{stat.value}</dd>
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
        {@render eyebrow('Customers')}
        <h2
          id="testimonials-title"
          class={sectionTitle}
        >
          Finance teams love the close they get back
        </h2>
      </div>
      <div class="grid gap-md lg:grid-cols-5">
        <Card.Root
          variant="elevated"
          size="lg"
          class="lg:col-span-3"
        >
          <figure class="flex h-full flex-col justify-between gap-xl">
            {@render stars()}
            <blockquote class="text-heading-md text-balance text-fg">
              <p>“{spotlight.quote}”</p>
            </blockquote>
            <figcaption class="flex items-center gap-sm">
              <Avatar.Root
                size="lg"
                aria-hidden="true"
              >
                <Avatar.Fallback>{spotlight.initials}</Avatar.Fallback>
              </Avatar.Root>
              <span class="flex flex-col">
                <span class="text-label-lg text-fg">{spotlight.name}</span>
                <span class="text-body-sm text-fg-muted">{spotlight.role}</span>
              </span>
            </figcaption>
          </figure>
        </Card.Root>
        <div class="flex flex-col gap-md lg:col-span-2">
          {#each testimonials as testimonial (testimonial.name)}
            <Card.Root class="flex-1">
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
          {/each}
        </div>
      </div>
    </section>

    <!-- Pricing -->
    <section
      id="pricing"
      aria-labelledby="pricing-title"
      class="relative overflow-hidden border-t border-border"
    >
      <div
        class={grid}
        aria-hidden="true"
      ></div>
      <div
        class="{container} {section} relative flex flex-col items-center gap-2xl"
      >
        <div
          class="flex max-w-layout-2xl flex-col items-center gap-sm text-center"
        >
          <Badge.Root
            tone="accent"
            variant="outline"
            >Pricing</Badge.Root
          >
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
        {@render eyebrow('FAQ')}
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
                <ChevronDownIcon />
              </Accordion.ItemIndicator>
            </Accordion.ItemTrigger>
            <Accordion.ItemContent>
              <p class="pb-md">{item.answer}</p>
            </Accordion.ItemContent>
          </Accordion.Item>
        {/each}
      </Accordion.Root>
    </section>

    <!-- Call to action: a nested dark theme root -->
    <section
      id="get-started"
      aria-labelledby="cta-title"
      class="{container} pb-4xl md:pb-5xl"
    >
      <div
        data-theme="dark"
        class="relative overflow-hidden rounded-2xl bg-bg-canvas text-fg shadow-xl"
      >
        <div
          class={grid}
          aria-hidden="true"
        ></div>
        <div
          class={glow}
          aria-hidden="true"
        ></div>
        <div
          class="relative flex flex-col items-center gap-lg px-md py-4xl text-center md:px-3xl"
        >
          <span
            class="inline-flex size-avatar-lg items-center justify-center rounded-2xl bg-accent-solid text-accent-on-solid shadow-lg"
          >
            <Icon.Root size="lg"><OrbitIcon /></Icon.Root>
          </span>
          <h2
            id="cta-title"
            class="{sectionTitle} max-w-layout-2xl text-balance"
          >
            Start your faster close today
          </h2>
          <p class="max-w-layout-xl {sectionLead}">
            Set up in an afternoon. Our team migrates your data for free.
          </p>
          <SignupForm labelledby="cta-title" />
        </div>
      </div>
    </section>
  </main>

  <footer class="border-t border-border bg-surface">
    <div class="{container} grid gap-2xl py-3xl md:grid-cols-5">
      <div class="flex flex-col gap-sm md:col-span-2">
        <p class="flex items-center gap-xs text-heading-sm text-fg">
          <span class="text-accent-fg"
            ><Icon.Root><OrbitIcon /></Icon.Root></span
          >
          {PRODUCT.name}
        </p>
        <p class="max-w-layout-sm text-body-sm text-fg-muted">
          The finance operations platform for modern finance teams. Built in
          Europe, hosted in the EU.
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
