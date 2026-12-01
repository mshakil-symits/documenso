/** Letter's width in points. The certificate and audit log are laid out for a page at least this size. */
const REPORT_LAYOUT_SIZE = 612;

/**
 * How much to enlarge the certificate / audit log pages. They take the document's last page size, but their text
 * is in fixed points, so on an oversized page (a 300dpi scan, say) they came out a fraction of the page. Laid out
 * on the page divided by this, then drawn scaled up, they fill it the way they fill Letter. The shorter side sets
 * it, so a wide, short page still leaves room for the rows.
 */
export const reportPageScale = (pageWidth: number, pageHeight: number): number =>
  Math.max(1, Math.min(pageWidth, pageHeight) / REPORT_LAYOUT_SIZE);
