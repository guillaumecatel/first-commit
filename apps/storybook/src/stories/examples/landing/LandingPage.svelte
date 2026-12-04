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
  import { m } from '../../../translations/messages.js'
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
    [m.landing_match_hosting(), 'INV-2041', '€4,210'],
    [m.landing_match_offsite(), m.landing_match_receipt(), '€1,860'],
    [m.landing_match_lease(), 'INV-1987', '€12,800'],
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
    >{m.landing_skip()}</a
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
              >{m.badge_new()}</Badge.Root
            >
            {m.landing_announcement()}
            <span
              class="text-fg-muted transition-layout group-hover:translate-x-3xs"
              ><Icon.Root size="sm"><ArrowRightIcon /></Icon.Root></span
            >
          </a>
          <h1
            id="hero-title"
            class="max-w-layout-2xl text-heading-2xl text-balance text-fg md:text-display"
          >
            {m.landing_hero_title()}
            <span class="text-accent-fg">{m.landing_hero_title_accent()}</span>
          </h1>
          <p class="max-w-layout-xl text-balance {sectionLead}">
            {m.landing_hero_lead({ product: PRODUCT.name })}
          </p>
          <div class="flex flex-wrap items-center justify-center gap-sm">
            <a
              href="#get-started"
              class={button({ size: 'lg' })}
            >
              {m.landing_start_trial()}
              <ArrowRightIcon />
            </a>
            <a
              href="#demo"
              class={button({
                size: 'lg',
                variant: 'outline',
                tone: 'neutral',
              })}
              >{m.landing_book_demo()}</a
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
              <span>{m.landing_rating()}</span>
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
        {m.landing_customers_title()}
      </h2>
      <Marquee.Root
        pauseOnInteraction
        speed={40}
        aria-label={m.landing_customer_logos()}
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
        {@render eyebrow(m.landing_nav_features())}
        <h2
          id="features-title"
          class={sectionTitle}
        >
          {m.landing_features_title()}
        </h2>
        <p class={sectionLead}>
          {m.landing_features_lead()}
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
              <Card.Title>{featured.title()}</Card.Title>
              <Card.Description>{featured.description()}</Card.Description>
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
                <Card.Title>{feature.title()}</Card.Title>
                <Card.Description>{feature.description()}</Card.Description>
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
        {@render eyebrow(m.landing_steps_eyebrow())}
        <h2
          id="steps-title"
          class={sectionTitle}
        >
          {m.landing_steps_title()}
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
            <h3 class="text-heading-sm text-fg">{step.title()}</h3>
            <p class="text-body-md text-fg-muted">{step.description()}</p>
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
          {m.landing_results_title()}
        </h2>
        <dl class="grid w-full gap-md sm:grid-cols-3">
          {#each STATS as stat (stat.label)}
            <div
              class="flex flex-col-reverse gap-xs rounded-2xl border border-border bg-surface p-xl"
            >
              <dt class="text-body-md text-fg-muted">{stat.label()}</dt>
              <dd class="text-display text-fg">{stat.value()}</dd>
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
        {@render eyebrow(m.landing_nav_customers())}
        <h2
          id="testimonials-title"
          class={sectionTitle}
        >
          {m.landing_testimonials_title()}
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
              <p>{m.landing_quote({ quote: spotlight.quote() })}</p>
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
                <span class="text-body-sm text-fg-muted"
                  >{spotlight.role()}</span
                >
              </span>
            </figcaption>
          </figure>
        </Card.Root>
        <div class="flex flex-col gap-md lg:col-span-2">
          {#each testimonials as testimonial (testimonial.name)}
            <Card.Root class="flex-1">
              <figure class="flex h-full flex-col justify-between gap-lg">
                <blockquote class="text-body-lg text-fg">
                  <p>{m.landing_quote({ quote: testimonial.quote() })}</p>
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
                      >{testimonial.role()}</span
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
            >{m.landing_nav_pricing()}</Badge.Root
          >
          <h2
            id="pricing-title"
            class={sectionTitle}
          >
            {m.landing_pricing_title()}
          </h2>
          <p class={sectionLead}>
            {m.landing_pricing_lead()}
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
        {@render eyebrow(m.landing_nav_faq())}
        <h2
          id="faq-title"
          class={sectionTitle}
        >
          {m.landing_faq_title()}
        </h2>
        <p class={sectionLead}>
          {m.landing_faq_other()}
          <a
            href="#contact-sales"
            class="rounded-sm text-accent-fg underline underline-offset-2 {focusRing}"
            >{m.landing_talk_to_team()}</a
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
              {item.question()}
              <Accordion.ItemIndicator>
                <ChevronDownIcon />
              </Accordion.ItemIndicator>
            </Accordion.ItemTrigger>
            <Accordion.ItemContent>
              <p class="pb-md">{item.answer()}</p>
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
            {m.landing_cta_title()}
          </h2>
          <p class="max-w-layout-xl {sectionLead}">
            {m.landing_cta_lead()}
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
          {m.landing_footer_tagline()}
        </p>
      </div>
      {#each FOOTER as column (column.id)}
        <nav aria-labelledby="footer-{column.id}">
          <h2
            id="footer-{column.id}"
            class="mb-sm text-label-md text-fg"
          >
            {column.title()}
          </h2>
          <ul class="flex flex-col gap-xs">
            {#each column.links as link (link.id)}
              <li>
                <a
                  href="#{link.id}"
                  class={footerLink}
                  >{link.label()}</a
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
        <p>{m.landing_copyright({ product: PRODUCT.name })}</p>
        <ul class="flex gap-md">
          {#each [
            { id: 'privacy', label: m.landing_legal_privacy },
            { id: 'terms', label: m.landing_legal_terms },
            { id: 'cookies', label: m.landing_legal_cookies },
          ] as link (link.id)}
            <li>
              <a
                href="#{link.id}"
                class={footerLink}
                >{link.label()}</a
              >
            </li>
          {/each}
        </ul>
      </div>
    </div>
  </footer>
</div>
