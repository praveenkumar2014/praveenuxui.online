# SEO, accessibility, and security

## SEO

**Current:** `index.html` contains a document title and description, a
canonical URL, `robots` and theme-color metadata, Open Graph and Twitter card
fields (including an image), JSON-LD `ProfilePage` data, and a favicon
reference. The Node test suite checks selected metadata and the JSON-LD profile
shape.

**TODO:** Validate metadata, social previews, structured data, and crawl
behavior against an intended deployment. This repository inspection did not
validate the live site or search-engine indexing.

## Accessibility

**Current:** Some controls have accessible names, including the mobile-menu
button and modal close buttons. The page is interactive and relies on inline
JavaScript and browser storage.

**TODO:** Perform keyboard-only and screen-reader testing, verify focus handling
for drawers/modals, labels and state for interactive controls, contrast, zoom,
and reduced-motion behavior. No accessibility conformance audit is represented
by the existing Node test suite.

## Security

**Current:** The server allows selected public root files and non-hidden files
under `assets/`, resolves paths under the project root, and the test suite
checks a traversal-style request. It sets `Access-Control-Allow-Origin: *` on
successful responses. The Dockerfile runs as the unprivileged `node` user. No
authentication or application API is present.

**TODO / limits:** This is not a security certification. Review served-file
exposure, CORS scope, transport/security headers, external script/resource
policy, and deployment configuration before production use. The inspected
server does not configure TLS or security headers; no deployment configuration
was found. Do not place secrets in this static project or treat client-side
state as trusted authorization.
