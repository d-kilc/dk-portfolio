import type { ComponentChildren } from 'preact'

/**
 * Text that crosses the seam. It is drawn once per half and each copy is
 * clipped to its side; only the first is read aloud.
 */
const Cut = ({ children }: { children: ComponentChildren }) => (
  <>
    <span class="on-page">{children}</span>
    <span class="on-field" aria-hidden="true">{children}</span>
  </>
)

export default Cut
