# Changelog

All notable changes to this project will be documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.1.0/),
and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [Unreleased]

### Added

- Initial Storybook setup with Vite, Svelte and Tailwind CSS
- Stories for every `@first-commit/components` component and the `portal`
  utility, with autodocs, variants and controlled (`bind:`) examples
- Play functions testing the behavior of each component, run by Vitest in
  Chromium through `@storybook/addon-vitest`
- Accessibility checks failing the tests on violations (`a11y.test: 'error'`)
- Local images in `public/images`, so stories and tests do not depend on the
  network
- Example components (`src/stories/components/examples`) for stories relying
  on hooks that must run during component initialization
- README documenting scripts and story conventions
