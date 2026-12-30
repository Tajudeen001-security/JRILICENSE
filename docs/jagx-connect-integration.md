# JRILICENSE × JagX Connect integration architecture

**Status:** JagX Connect draft-workspace backend and single-use PKCE SSO API deployed; the JRILICENSE sign-in/callback UI is deployed to the existing production Vercel project. Static HTTP smoke checks passed on 30 December 2026; interactive browser end-to-end validation remains pending.

## Product decision

JRILICENSE is accessed from within JagX Connect. A person signs in once with their existing JagX Connect identity. Their JagX subject identifier becomes the stable identity reference for JRILICENSE applicant records; JRILICENSE must not create a second password store.

JagX Connect remains the account and session authority. JRILICENSE owns the assurance programme: applications, products, evidence, assessment records, impartial decisions, certificates, public verification entries, complaints, appeals, suspension and withdrawal history.

The JRILICENSE organisation profile/account is a first-party programme identity inside JagX Connect. It must be provisioned and verified through the platform's normal account-governance process. A frontend label or an ordinary user's profile is not a substitute for creating that organisation account.

## Identity and sign-in boundary

### Inside JagX Connect

The /jrilicense centre is a protected route in both the JagX Connect web and Expo native clients. The current JagX Connect session is used to call a JWT-protected Edge Function. The server verifies the caller with Supabase Auth and derives the stable user subject from that verified session; the client cannot choose another user ID or elevate its role.

### Separate JRILICENSE origin — implemented in source and API

The JRILICENSE sign-in page is the relying party. It creates a random state value and PKCE verifier in the JRILICENSE tab's session storage, then sends the browser to the official JagX Connect sign-in route with the fixed JRILICENSE callback URI, audience, state and S256 challenge. New accounts and all credential providers remain on JagX Connect.

After the JagX Auth page verifies the user through the existing Supabase Auth project, it asks the server to issue a one-use handoff. The server derives the subject from the verified JagX JWT; the browser cannot choose a user ID or role.

The exchange is:

1. JRILICENSE creates a 32-byte random state and 32-byte PKCE verifier, retaining them only in the JRILICENSE tab's session storage. It sends the S256 challenge, exact callback URI and fixed audience to JagX Connect.
2. The JagX Auth page stores the pending transaction in its own session storage. After successful email/password, Google or verified sign-up authentication, it calls the JWT-validated API action `create_handoff`.
3. The API generates a 256-bit opaque handoff code. Only its SHA-256 hash is stored in `jrilicense.identity_handoff_codes`; the code expires after 60 seconds and is bound to audience `jrilicense`, the single registered HTTPS callback, a state hash and the PKCE challenge.
4. The browser returns to the JRILICENSE callback with the opaque one-time code and state only. The callback removes the query string from browser history immediately and POSTs the code, state and verifier to the exchange action. No JagX access token, refresh token, password, user ID or long-lived API secret is placed in the URL.
5. The Edge Function verifies the exact JRILICENSE origin, audience and callback, hashes the code and state, recomputes the PKCE challenge, and calls a service-only database RPC. The RPC locks and atomically consumes the code, rejects replay/expiry/mismatch, re-checks the approved JagX business registration, and creates a 15-minute JRILICENSE-only session.
6. The raw opaque portal token is returned once in the exchange response. The browser keeps it in tab-scoped `sessionStorage`; the database stores only its SHA-256 hash. This is not an HttpOnly cookie, so it is intentionally short-lived and scoped only to JRILICENSE API actions. A stricter HttpOnly-cookie portal would require same-origin server hosting/proxying.
7. Each later portal API call validates the portal token against the private session table and checks the action-specific scopes. Sign-out revokes the database session and clears the browser copy. JagX Connect's own Supabase session is not signed out.

The registered callback URI is exactly `https://jrilicense-intelligence.vercel.app/auth/callback/`. Other redirect URIs and audiences are rejected. The private handoff and portal-session tables have RLS enabled and forced; their RPCs are executable only by `service_role`.

The Edge Function gateway has `verify_jwt=false` so the code-exchange action can be reached without a pre-existing session. This does **not** mean protected API actions are anonymous: every normal request is manually re-validated by Supabase Auth `getUser()` or by the server-side portal-session validator before any action runs. The service-role key remains inside the Edge Function.

## Deployed draft API

The JagX Connect Supabase Edge Function `jrilicense-api` is **ACTIVE, version 8**, at:

```text
POST https://fwjxhozxlucaywpavznu.supabase.co/functions/v1/jrilicense-api
```

Supabase gateway JWT verification is disabled only so the one-use SSO code-exchange action can be reached without an existing user JWT. Every other action is manually authenticated inside the Edge Function:

- JagX user access tokens are verified with Supabase Auth `getUser()`.
- JRILICENSE portal tokens are checked against `jrilicense.portal_sessions`, including expiry, revocation, current approved integration status and action scopes.
- The subject user ID is derived only from the verified server-side identity; no client-supplied user ID or role is trusted.

Supported actions:
- `workspace` — read only the caller's private applicant memberships, products and assessment drafts;
- `integration_status` — read non-secret metadata for the approved JagX Connect business integration;
- `create_applicant` — create an individual or company preparation workspace;
- `create_product` — create a product draft for an applicant where the caller is an owner, admin or submitter;
- `create_application` — create a private draft whose track must match the product category;
- `create_handoff` — create a 60-second, PKCE-bound single-use code from a verified JagX Connect session (3 per user per minute);
- `exchange_handoff` — atomically consume the handoff code and issue a 15-minute JRILICENSE-only portal session (exchange attempts are limited to 20 per minute per HMAC-SHA-256 keyed network fingerprint; the server derives the fingerprint using a secret key and stores no raw IP address);
- `revoke_session` — revoke the current portal session.

The handoff code is bound to the exact callback, audience `jrilicense`, state hash and S256 PKCE challenge. Both the initiation details and one-use return code are carried in URL fragments, not query strings. The callback removes the fragment from browser history before making the exchange request. The raw network address is not stored for rate limiting. The limiter uses a server-keyed HMAC-SHA-256 fingerprint (not a plain SHA-256 hash), preventing offline guessing of low-entropy network identifiers from the stored fingerprint.

The private `jrilicense` schema has RLS enabled and forced on all 22 tables. `anon` and `authenticated` have no direct schema/table grants. Server-only service-role RPCs perform narrowly scoped operations after authentication. The service-role key must never enter a web/native bundle or public repository file.

Formal submission, evidence upload, laboratory onboarding, reviewer decisions, approval and certificate issuance are not exposed through this API. Certificate issuance remains disabled.

## Public agent discovery

The separate JRILICENSE static-site source now includes a human-readable agent page at `/agents/`, machine-readable status at `/agents.json`, a concise `/llms.txt` summary and a root `/robots.txt` policy. The public homepage links to the agent page. The JagX Connect web and native JRILICENSE workspaces also link to the agent-facts source directory in the public JRILICENSE repository.

These public resources describe only the framework's actual draft status and the currently deployed JagX Connect preparation workflow. They must never expose private applicant records, credentials or authenticated API routes. They do not promise indexing or guarantee that an AI provider will crawl, cite or use the material.

The public static site is now deployed on the verified Vercel production alias `https://jrilicense-intelligence.vercel.app/`. The canonical agent page is `https://jrilicense-intelligence.vercel.app/agents/`; the structured facts, llms summary, robots policy and sitemap are served from the same origin. The custom domain `jrilicense.vercel.app` is not assigned to this project. Do not use that unassigned hostname as a canonical URL.

## Data ownership

JRILICENSE maintains its own records in a dedicated, non-public `jrilicense` database schema in the JagX Connect Supabase project, linked to the verified JagX subject rather than duplicating JagX authentication:

- applicants: individual or organisation applicant, verified contact and JagX subject reference.
- applicant members: applicant organisation membership and scoped permissions.
- products: product identity, versions, intended use, markets and assessment track.
- applications: scope, status, assigned reviewers, milestones and declared conflicts.
- evidence items: private file metadata, digest, uploader, retention class, access log and malware-scan state.
- test reports: independent laboratory, accreditation/competence details, methods, results, exceptions and report integrity.
- findings: requirement, severity, evidence references, corrective action and closure decision.
- decisions: authorised decision, decision-makers, rationale, date, scope, conditions and immutable audit reference.
- certificates: unpredictable public ID, product and version, holder, scope, issue/expiry dates, status and signature reference.
- audit events: append-only record of security, evidence, reviewer, decision and registry changes.
- complaints and appeals: case, independent handler, outcome, rationale and dates.

Evidence and reports are private by default. Public verification must never expose private test material, personal contact details, confidential business material or unredacted security findings.

## Roles and separation of duties

| Role | Permitted scope |
|---|---|
| Applicant / company member | Manage only applicant organisations they belong to; submit products and evidence; respond to findings |
| Independent laboratory | Submit signed test evidence for an assigned scope; cannot decide certification |
| Assessor / reviewer | Review assigned evidence, record findings and recommendations; cannot approve their own assessment |
| Decision authority | Issue, refuse, condition, suspend or revoke a decision within delegated authority; cannot silently alter evidence |
| Registry / public visitor | Read the minimum public certificate status and scope; no account required for QR verification |
| Programme administrator | Manage programme configuration and assignments; cannot override technical findings without a logged, reviewable decision |

Roles must be granted server-side. Never accept role, ownership, reviewer assignment, verification status or certificate status from client-controlled metadata or request bodies. Use least privilege, MFA for privileged operators, conflict-of-interest declarations, dual control for issuance/revocation where proportionate, and append-only audit history.

## Assessment and certificate controls

A payment may cover an openly published administrative or assessment fee, but it must never affect technical findings, reviewer selection, pass/fail thresholds or decision outcomes. No pay-to-pass workflow is permitted.

A certificate is created only after:
1. the applicable legal and scheme requirements are established;
2. competent independent testing and evidence review are completed;
3. findings are resolved or formally accepted under published decision rules;
4. an authorised, conflict-free decision-maker records the decision; and
5. the server signs and registers the certificate.

The public QR destination should be a stable HTTPS URL with an unpredictable certificate identifier. Public status should be one of active, suspended, expired or revoked, and include only the holder, product/version, assessment scope, issuing programme, issue/expiry date and current status. A QR image or client-generated number alone is not proof of validity.

## Current implementation boundary

The JagX Connect web and Expo clients now expose a JRILICENSE centre with an authenticated draft workspace. The deployed `jrilicense-api` Edge Function requires a valid JagX Supabase JWT, verifies the user server-side, applies per-user rate limits, and supports workspace reads plus applicant, product and assessment-draft creation. No evidence files can be uploaded and no formal application can be submitted yet.

The database schema contains applicant, product, application, evidence metadata, laboratory, test report, assessor assignment, finding, decision, certificate, complaints, appeals, handoff and audit records. Every table has RLS enabled and forced. `anon` and `authenticated` have no schema usage or direct table access; only server-side service-role workflows can operate the records. Existing JagX users, profiles and previous certificate systems were not migrated or rewritten.

The certificate issuance control defaults to disabled. A certificate insert requires formal programme readiness, an authorised active decision authority, a separate conflict-cleared active reviewer, verified independent laboratory evidence and no unresolved blocking findings. The readiness gate has not been enabled and no certificate is being issued by this foundation.

The JRILICENSE repository remains a public framework draft. The separate-origin SSO exchange, secure evidence upload and malware scanning, lab onboarding, reviewer console, cryptographic issuer, public verification registry and operational complaints/appeals workflow remain unimplemented. The connected database records deployed migrations `20261228195201`, `20261228195241` and `20261228195659`; the certificate-issuance readiness control is currently false.

## Implementation status update — 29 December 2026

The deployed JagX Connect Edge Function `jrilicense-api` is now **ACTIVE, version 3**, with JWT verification enabled. The API action allowlist is hardened, and the web and native client request helpers now validate response envelopes and workspace collections. Those client changes are committed to JagX Connect `main`, but they are not yet proven in a production UI release or signed-in end-to-end test.

A fresh database audit confirms all 19 `jrilicense` tables have RLS enabled and forced; `anon` and `authenticated` have no schema usage or direct execution rights on the JRILICENSE server RPCs. Programme readiness flags remain false, issuance remains disabled and no certificates exist. The product remains a private preparation-draft workspace, not a formal application or certification service.

## Current implementation update — 29 December 2026

### Shared JagX Connect identity

The JRILICENSE `/auth/` page contains no password field or separate sign-up form. It starts authentication at the official JagX Connect `/auth` route. Email/password, Google sign-in, sign-up, email confirmation and password recovery remain under JagX Connect.

### PKCE handoff and portal session

The SSO API and database functions are deployed in the existing JagX Connect Supabase project. The production callback is fixed to `https://jrilicense-intelligence.vercel.app/auth/callback/`, with audience `jrilicense`. Codes are hashed at rest, valid for 60 seconds, bound to state and an S256 PKCE challenge, and consumed atomically once.

The exchange creates a 15-minute JRILICENSE-only portal session. Its token hash is stored in the private schema; the raw opaque token is kept in tab-scoped `sessionStorage`. The token is not an HttpOnly cookie and cannot access general JagX Data API operations. API requests are scope-checked and the session can be revoked. The static hosting constraint and session-storage limitation are documented in [the API integration guide](api-integration.md).

The deployed Edge Function is **ACTIVE, version 7**. Gateway JWT verification is disabled for the one-use code-exchange route, but protected actions are verified inside the function: JagX JWTs with Supabase Auth `getUser()`, portal tokens against the private session table. The service-role key remains server-side. The database tests confirmed successful issue/exchange/validation/revocation; rejected an unregistered redirect, invalid PKCE proof and replay; and enforced the exchange rate limit. All test records were rolled back.

### Official business integration principal

The `jagx-connect-official` integration principal is linked to the approved JAGX TECHNOLOGIES LIMITED business-registration record and its verified JagX owner. Its `programme_authority` remains `false`. It is the platform/API owner, not an assessor or certification decision authority.

### Release state

The backend SSO API and private database layer are deployed and tested at the database-function level. The JRILICENSE sign-in and callback UI, JagX Auth handoff logic, and web/native portal entry links are committed to GitHub `main`; the static website has not yet been redeployed and the browser-to-browser flow has not yet passed a real-user end-to-end test.

Programme readiness controls remain false. Formal application submission, evidence intake, independent assessor workflows, certificate issuance and public QR verification remain unavailable.
