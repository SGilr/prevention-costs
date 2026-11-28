// Site-wide settings, agreed 25 September 2026. Change here, not in templates.
export const SITE = {
  title: 'Prevention Returns Ledger',
  url: 'https://returns.howpreventionworks.com',
  publisher: 'Prevention Informatics, a division of Oxon Advisory',
  publisherShort: 'Prevention Informatics, Oxon Advisory',
  author: 'Stan Gilmour KPM FRSA',
  authorCitation: 'Gilmour, S.',
  // Creator record for CITATION.cff and .zenodo.json, which must name the same person.
  authorFamily: 'Gilmour',
  authorGiven: 'Stan',
  authorOrcid: '0000-0002-6755-6842',
  authorAffiliation: 'University of Exeter',
  contact: 'admin@oxonadvisory.com',
  sourcesChecked: '27 September 2026',
  sourcesCheckedISO: '2026-09-27',
  version: '1.3.1',
  year: 2026,
  repo: 'https://github.com/SGilr/prevention-costs',
  parent: 'https://howpreventionworks.com',
  dataLicence: { name: 'CC BY 4.0', url: 'https://creativecommons.org/licenses/by/4.0/' },
  codeLicence: { name: 'MIT', url: 'https://opensource.org/license/mit' },
  // Dataset DOI for this ledger, minted by Zenodo from a GitHub release. Null until it exists;
  // the citation then shows it. Must look like 10.5281/zenodo.<digits>.
  datasetDoi: null as string | null,
  // Cloudflare Web Analytics beacon token (not a secret: it appears in every page's source).
  // Cookieless. Set up manually for returns.howpreventionworks.com on 25 September 2026.
  // Empty string turns the beacon off.
  analyticsToken: '6bd54de6f80247dcaf86251b3a387b30',
  // Launched 25 September 2026. Set false to hide the site from search engines again: every
  // page then carries noindex, a site-wide X-Robots-Tag header is written, and robots.txt
  // disallows crawling.
  indexable: true,
};

// The companion working paper (Oxon Advisory Press). Every page that mentions the paper reads
// this block, so adding a DOI later is a one-line edit. Null means not yet known: the site
// renders a placeholder and never invents a DOI, date or title. DOIs must look like
// 10.5281/zenodo.<digits>; the validator checks them.
export const PAPER = {
  title: 'Neurosubpolitics and the Whole System: Young People, Justice and Security in the United Kingdom',
  titleStatus: 'working' as 'working' | 'final',
  publisher: 'Oxon Advisory Press',
  author: 'Professor Stan Gilmour KPM FRSA',
  authorCitation: 'Gilmour, S.',
  orcid: '0000-0002-6755-6842',
  // Concept DOI (all versions) and the DOI of the current edition, both from Zenodo.
  conceptDoi: null as string | null,
  editionDoi: null as string | null,
  edition: null as string | null,
  // ISO date of publication, for example '2027-01-15'. Null until the paper is published.
  published: null as string | null,
  // Landing page, if different from the DOI link.
  url: null as string | null,
  // The ledger version the paper cites. Null until the paper is final; the sentence is then shown.
  citesLedgerVersion: null as string | null,
  // The paper's own licence, set by the press and separate from the ledger's CC BY 4.0. Null until confirmed.
  licence: null as { name: string; url: string } | null,
};

// Brain injury entries reviewed by Huw Williams. The credit is hidden while `confirmed` is false.
// Launched without it on 25 September 2026; set to true (and the reviewer's styling) once Stan
// confirms the review is complete. It then shows on H15-H18, I22, /method/ and /about/.
export const REVIEW = {
  reviewer: 'Huw Williams',
  entries: ['H15', 'H16', 'H17', 'H18', 'I22'],
  confirmed: false,
};

export const NAV = [
  { href: '/map/', label: 'Map' },
  { href: '/ledger/', label: 'Ledger' },
  { href: '/who-pays/', label: 'Who pays' },
  { href: '/values/', label: 'Values' },
  { href: '/calculator/', label: 'Calculator' },
  { href: '/method/', label: 'Method' },
  { href: '/paper/', label: 'Paper' },
  { href: '/downloads/', label: 'Downloads' },
];
