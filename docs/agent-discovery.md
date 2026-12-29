# JRILICENSE agent discovery and crawler boundaries

## Public discovery files

The public static site includes the following machine-readable discovery resources:

- \`/agents/\` — human-readable agent landing page.
- \`/agents.json\` — structured project and programme status.
- \`/llms.txt\` — concise text summary with links to primary sources.
- \`/robots.txt\` — crawler access policy for public website content.

These files are intended to make project facts easier to discover and interpret. They are not a crawler-registration system, an endorsement, a certification, or a guarantee that a search engine or AI provider will crawl, index, cite or use the information.

## Factual status requirements

Until programme readiness is completed and a lawful, independent operating structure is approved:

- describe the framework as a draft;
- do not claim accreditation, statutory authority or government endorsement;
- do not claim that formal applications or evidence uploads are open;
- do not describe draft workspace records as completed assessments;
- do not claim certificates have been issued;
- keep certificate issuance disabled.

The JagX Connect workspace uses the existing signed-in identity. The backend service-role credential remains server-side. Agents must not be given access to private applicant records or authenticated APIs.

## Google crawler notes

Google's \`Google-Extended\` robots token governs certain uses of crawled content for Google generative-AI model training and non-Search grounding. It does not affect inclusion in Google Search and is not a Search ranking signal. Google documents a separate Search Console control for generative-AI features in Search. Googlebot remains the standard Search crawler.

The current robots policy permits crawlers to access public information pages. It does not provide access to private data or guarantee inclusion in search results.

## Deployment requirement

These files must be deployed to the actual public website origin before their root-relative paths can be crawled. The repository itself is public, but GitHub Pages is not enabled. Confirm and configure the canonical production domain, hosting project, DNS, HTTPS, sitemap and Search Console ownership before claiming that these routes are live.

## Sources

- Google Search crawling and indexing: https://developers.google.com/search/docs/fundamentals/how-search-works
- Googlebot: https://developers.google.com/search/docs/crawling-indexing/googlebot
- Google-Extended: https://developers.google.com/crawling/docs/google-extended
- Google Search generative-AI controls: https://developers.google.com/search/docs/fundamentals/gen-ai-controls
