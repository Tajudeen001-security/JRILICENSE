# JRILICENSE SSO release verification checklist

**Target:** JagX Connect identity provider → JRILICENSE web portal  
**API:** `jrilicense-api` version 8  
**Callback:** `https://jrilicense-intelligence.vercel.app/auth/callback/`  
**Current release state:** API/database and JRILICENSE website sign-in/callback UI deployed; production static HTTP smoke checks passed on 30 December 2026; interactive browser flow is not yet verified.

**Production deployment:** `dpl_BghBcC4FnQEfkwG3rQkGk7q2dFXL`  
**Production commit:** `115c4ec778559817fc86513915b844e5ff090919`  
**Canonical origin:** `https://jrilicense-intelligence.vercel.app/`

**JagX redirect-guard fix:** JagX Connect production deployment `dpl_GYXX76mcWRg4j9dKUtgmT4SwZGEZ`  \
**JagX commit:** `2d8b424278b41ce7982a228166fb3bf7604f23c3`  \
**Fix:** The AuthContext now preserves a valid JRILICENSE handoff (from the incoming fragment or tab session storage) rather than redirecting an already-authenticated user to the feed. The deployed production bundle was fetched and checked for the new handoff guard.

This checklist is an acceptance plan. A checked item must have a real test result recorded by a maintainer; source review or a successful SQL transaction is not a browser end-to-end test.

## Before browser testing

- [x] Deploy the current JRILICENSE `main` commit to the existing Vercel production project without changing the canonical domain.
- [x] Confirm `/auth/`, `/auth/auth.js`, `/auth/callback/` and `/auth/callback/callback.js` return HTTP 200 over HTTPS.
- [x] Confirm the authentication routes send `Cache-Control: no-store`, `Referrer-Policy: no-referrer`, `X-Frame-Options: DENY` and the restrictive Content Security Policy from `vercel.json`.
- [x] Confirm the sign-in page has no password field or independent sign-up form and links to the official JagX Connect authentication page.
- [x] Confirm the Supabase function is ACTIVE, version 8, with manual server-side auth checks in place and the correct production origins.

## Production static smoke-test record — 30 December 2026

- Existing Vercel project only; canonical production domain unchanged.
- Deployment state: `READY`; Vercel build completed successfully from GitHub `main`.
- `GET /`, `/auth/`, `/auth/auth.js`, `/auth/callback/`, `/auth/callback/callback.js`, `/robots.txt` and `/sitemap.xml`: HTTP 200.
- Both auth HTML routes: `Cache-Control: no-store`, `Referrer-Policy: no-referrer`, `X-Frame-Options: DENY`, configured Content Security Policy and `noindex,nofollow` meta directive.
- Sign-in HTML contains no JRILICENSE password field or separate JRILICENSE sign-up form; the identity action sends the user to JagX Connect.
- The production JagX Connect web bundle includes the SSO handoff helper, auth-page handoff transaction, and contact-phone completion resume code. The currently deployed app commit is two commits behind `main`, but the intervening commits affect only backend documentation and a migration file; no additional web UI changes are pending in those commits.

These are static deployment and asset checks only. They do not establish that a person can complete sign-in with email/password, Google, email confirmation or a new account, and they do not replace the browser tests below.

## Positive end-to-end tests

Use dedicated test accounts, not customer accounts.

- [ ] Already-signed-in JagX Connect account: start at JRILICENSE; the normal authenticated-user feed redirect must not interrupt the pending handoff; return through the callback and see only that account's private drafts.
- [ ] Existing JagX Connect email/password account: start at JRILICENSE, authenticate at JagX Connect, return through the callback and see only that account's private drafts.
- [ ] Existing JagX Connect Google account: complete Google sign-in on JagX Connect and return to the same JRILICENSE account.
- [ ] New JagX Connect account: start sign-up from the handoff, complete email confirmation, then reach the JRILICENSE workspace without creating a separate JRILICENSE password.
- [ ] A Google account that needs its JagX contact phone completed: save the phone through JagX Connect, resume the pending handoff and return to JRILICENSE.
- [ ] Refresh the JRILICENSE portal in the same tab: the unexpired portal-only session remains usable.
- [ ] Sign out from JRILICENSE: the server session is revoked; replaying the same portal token returns 401.
- [ ] Create a preparation draft from the web portal and confirm it belongs only to the verified JagX user who signed in.

## Negative and abuse tests

- [ ] A malformed or missing code/state is rejected.
- [ ] An unregistered callback URI is rejected.
- [ ] A mismatched audience is rejected.
- [ ] A mismatched state hash is rejected.
- [ ] A wrong PKCE verifier is rejected.
- [ ] An expired 60-second handoff code is rejected.
- [ ] Reusing an already consumed code is rejected.
- [ ] A request from an unapproved origin is rejected.
- [ ] A portal token cannot call actions outside its assigned scope.
- [ ] A portal token cannot access the general JagX Supabase Data API.
- [ ] The 21st exchange attempt from the same network fingerprint inside one 60-second window is rate-limited.
- [ ] No JagX access token, refresh token, password, user ID, or portal token appears in a URL, referrer, application log or analytics event.

## Native app boundary

The native JRILICENSE workspace uses the authenticated JagX Connect session inside the app. Opening the separate web portal launches the system browser, which has separate browser storage and may require the user to authenticate there. The native app must never export its JagX Supabase access or refresh token to that browser.

- [ ] Verify that native in-app applicant/product/assessment draft actions still use the current JagX Connect session.
- [ ] Verify that the portal link opens the canonical HTTPS JRILICENSE sign-in route and does not place native tokens in the URL.

## Database and programme safeguards

- [ ] All JRILICENSE private tables retain RLS enabled and forced.
- [ ] `anon` and `authenticated` cannot read `portal_sessions`, `handoff_exchange_limits` or execute the server-only SSO RPCs.
- [ ] Only the server-side service role can execute the SSO issue/exchange/validate/revoke/rate-limit RPCs.
- [ ] The official integration remains linked to the approved JAGX TECHNOLOGIES LIMITED business-registration row and verified owner.
- [ ] Programme decision authority remains false for the platform integration.
- [ ] Certificate issuance remains disabled; the SSO release must not alter programme readiness controls or create certificate records.

## Sign-off record

Record the production deployment ID, commit SHA, test date, browser/device, tester account type (never the account credentials), pass/fail outcome and any defect reference. Do not mark the SSO flow production-verified until the positive and negative browser tests have actually passed.
