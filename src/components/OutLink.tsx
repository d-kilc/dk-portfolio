import type { ComponentChildren } from 'preact'

type Props = { href: string; children: ComponentChildren; 'aria-label'?: string }

/** A link to another site. It opens in a new tab, so the portfolio stays open. */
const OutLink = (props: Props) => <a {...props} target="_blank" rel="noopener" />

export default OutLink
