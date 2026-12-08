/**
 * Parts of the HTML document, composed by `src/layouts/Document.astro`:
 *
 * ```astro
 * <Document.Root>
 *   <Document.Head title="Home" description="…" />
 *   <Document.Body><slot /></Document.Body>
 * </Document.Root>
 * ```
 */
export { default as Body } from './Body.astro'
export { default as Head, type Props as HeadProps } from './Head.astro'
export { default as Root } from './Root.astro'
