// Public Cloudflare R2 bucket base URL. No secrets required — the bucket's R2.dev
// subdomain is public-read only, matching the previous Sanity CDN behavior.
export const R2_PUBLIC_BASE_URL = 'https://r2bucket.dekolis.com';

export interface DocumentEntry {
  /** URL slug served at /document/<slug> */
  slug: string;
  /** Object key within the R2 bucket */
  r2Key: string;
}

/**
 * Static slug -> R2 object key mapping for the /document/[slug] proxy route.
 * To add a new document: upload it to the R2 bucket, then add an entry here.
 */
export const documents: DocumentEntry[] = [
  { slug: 'meta-mesa-poster.pdf', r2Key: 'D%26D%20Table/meta-mesa-poster.pdf' },
  { slug: 'arcadia-final-report.pdf', r2Key: 'arcadia-welder/The_Engimanearing_Final_Report.pdf' },
  { slug: 'arcadia-presentation.pdf', r2Key: 'arcadia-welder/Final%20Presentation.pdf' },
  {
    slug: 'engs26-inverted-pendulum-report.pdf',
    r2Key: 'Inverted%20Pendulum/ENGS_26_Final_Project_Report.pdf',
  },
];
