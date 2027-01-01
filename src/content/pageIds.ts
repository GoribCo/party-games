/** The pages in contents/pages/, in the order of the footer. Their names there are in contents/ui/ under the same keys. */
export const PAGE_IDS = ['about', 'help', 'faq', 'contact', 'privacy', 'terms'] as const;
export type PageId = (typeof PAGE_IDS)[number];
