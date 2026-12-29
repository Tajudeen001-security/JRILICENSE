# JagX Connect API integration

**Integration:** `jagx-connect-official`  
**Provider:** JagX Connect  
**Registered legal entity:** JAGX TECHNOLOGIES LIMITED  
**Status:** Active integration principal; not a certification decision authority.  
**Authentication project:** `fwjxhozxlucaywpavznu` (the existing JagX Connect Supabase project).

## Identity model

JagX Connect is the sole user identity provider. JRILICENSE has no separate sign-up, password or credential store. The public JRILICENSE sign-in page redirects users to the official JagX Connect sign-in experience, which handles email/password, Google, new account registration, email confirmation and password recovery.

For the separate web origin, the portal uses a backend-mediated authorization-code handoff with PKCE. JRILICENSE creates a random state and verifier in its tab-scoped session storage, sends the S256 challenge and exact callback URI to JagX Connect, and returns with a one-use code. The code and state are carried in the URL fragment (not the query string), immediately removed from browser history and exchanged by POST from the JRILICENSE origin. The backend validates audience, exact redirect, state, PKCE, expiry and one-time consumption.

The exchanged credential is a short-lived **JRILICENSE-only** opaque portal token. Its SHA-256 hash is stored in the private database; the raw token is kept only in the active browser tab's session storage and revoked server-side on sign-out. It cannot be used as a JagX JWT or to access JagX's general Data API. It lasts 15 minutes and is restricted to JRILICENSE scopes. It is not an HttpOnly cookie; static hosting is the reason for this documented limitation.

The React Native app continues to use the in-app JagX Connect session for the native preparation workspace. Opening the separate website from the native app uses the system browser, which has separate browser storage and may ask the user to authenticate in that browser. The native app does not export its Supabase access or refresh token to the browser.

New accounts are created only through the official JagX Connect sign-up page:

- https://www.jagx-buddy-connect.name.ng/auth

Separate JRILICENSE web sign-in starts here:

- https://jrilicense-intelligence.vercel.app/auth/

## API endpoint

Production Edge Function:

```text
POST https://fwjxhozxlucaywpavznu.supabase.co/functions/v1/jrilicense-api
```

The Edge Function gateway uses `verify_jwt=false` only to permit the one-use SSO code-exchange action, which has no pre-existing user JWT. Every other action is authenticated inside the function: JagX bearer tokens are checked with Supabase Auth `getUser()`, and JRILICENSE portal tokens are validated against the private `jrilicense.portal_sessions` table. The subject always comes from the verified server-side identity; the function never trusts a client-supplied user ID or role.

### Client headers

- `apikey`: the JagX Connect project's public Supabase publishable key.
- For JagX-authenticated requests: `Authorization: Bearer <access_token>` is the current signed-in user's JagX Connect access token.
- For portal-session requests: `Authorization: Bearer <jris_...>` is the 15-minute JRILICENSE-only portal token returned by the code exchange. It is not a Supabase access token and is accepted only for the portal's scoped API actions.
- `Content-Type: application/json`.

The publishable key identifies the Supabase project; it is not a user permission or a replacement for the authenticated access token. The Supabase service-role secret is used only inside the Edge Function and must never be placed in the JRILICENSE website, native app, HTML, JavaScript bundle, Git repository or a public document. No separate long-lived private API key is generated for the browser integration: user access is bound to the verified JagX Connect JWT, while server-only privileged access stays inside the Edge Function.

### Supported actions

| Action | Purpose | Per-user limit |
|---|---|---:|
| `workspace` | Read the signed-in user's private applicant memberships, product drafts and assessment drafts. | 120/min |
| `integration_status` | Read non-secret metadata about the active official JagX Connect integration. | 60/min |
| `create_handoff` | Create a 60-second one-use SSO code from a verified JagX Connect user session. | 3/min |
| `exchange_handoff` | Atomically consume a valid one-use code and create a 15-minute JRILICENSE-only portal session. | Code-bound / short-lived |
| `create_applicant` | Create a private applicant preparation workspace. | 5/min |
| `create_product` | Create a private product draft for a permitted applicant member. | 12/min |
| `create_application` | Create a private assessment draft; the selected track must match the product category. | 8/min |
| `revoke_session` | Revoke the current JRILICENSE portal session. | 10/min |

SSO code exchanges are limited to 20 attempts per minute per server-secret HMAC-SHA-256 network fingerprint. The raw IP/network address is not stored, and the stored fingerprint is not a plain address hash.

### Example request

```javascript
const { data, error } = await supabase.functions.invoke("jrilicense-api", {
  body: { action: "workspace" }
});

if (error) throw error;
if (!data?.ok) throw new Error(data?.error || "JRILICENSE request failed");
const { applicants, products, applications } = data.data;
```

The Supabase client adds the publishable project key and the current user's access token. Do not hardcode a user ID, role, applicant ownership, assessor role or decision authority in the client.



## Cross-origin single-use SSO

The browser portal uses the same JagX Connect identity system but does not share a browser bearer token across origins. The JRILICENSE page starts PKCE at the destination origin, sends only state and the S256 challenge to JagX Connect, and returns with an opaque one-time handoff code. The code is bound to the exact callback URI `https://jrilicense-intelligence.vercel.app/auth/callback/`, audience `jrilicense`, hashed state and PKCE challenge. It expires after 60 seconds and can be consumed once.

The exchange request is made from the JRILICENSE origin without an existing user JWT. The Edge Function validates the exact origin and request fields, recomputes the state/PKCE hashes, and invokes an atomic service-role RPC. A successful exchange creates a 15-minute, JRILICENSE-only portal session. The browser stores the opaque token in tab-scoped `sessionStorage`; only its SHA-256 hash is stored server-side. Session scopes limit it to identity verification, workspace read and draft creation. The `revoke_session` action invalidates it server-side.

Because the exchange endpoint must accept the no-JWT code exchange, the Edge Function gateway setting is `verify_jwt=false`. Every other API request is still authenticated inside the function: normal JagX JWTs are checked with Supabase Auth `getUser()`, while portal-only tokens are checked against the private `jrilicense.portal_sessions` table. No request is allowed to rely on a client-supplied user ID or role. The service-role credential remains server-side.

The 15-minute portal token is not an HttpOnly cookie. It is deliberately short-lived and cannot access the general JagX Data API. A future HttpOnly-cookie design would require a same-origin server endpoint/proxy on the JRILICENSE web host.

## Official JagX Connect integration principal

A private record in `jrilicense.integration_principals` identifies the first-party integration as:

- Provider: JagX Connect
- Registered legal entity: JAGX TECHNOLOGIES LIMITED
- Authentication mode: `shared_supabase_user_jwt`
- Scopes: identity verification, private workspace read, applicant draft create, product draft create and assessment draft create.
- Programme decision authority: **false**.

The integration principal stores a foreign key to the approved JagX business-registration record. The status endpoint joins that exact registration to the verified owner and reports the integration as active only while the business registration remains approved. This registers platform integration ownership only; it does not appoint a certification board, assessor, reviewer or decision authority.

The principal table is in the private `jrilicense` schema with RLS enabled and forced. `anon` and `authenticated` have no schema/table access. A server-only `public.jrilicense_integration_status()` RPC exposes only non-secret integration metadata and can be executed only by `service_role`.

## Current limits

The API supports private preparation records only. It does not accept formal submissions, evidence uploads, test reports, reviewer decisions, certificate issuance, certificate status changes or public QR verification. The programme readiness controls remain false and issuance remains locked.

The integration is not evidence that JRILICENSE is a statutory regulator, accredited certification body or government service.
