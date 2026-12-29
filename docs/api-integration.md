# JagX Connect API integration

**Integration:** `jagx-connect-official`  
**Provider:** JagX Connect  
**Registered legal entity:** JAGX TECHNOLOGIES LIMITED  
**Status:** Active integration principal; not a certification decision authority.  
**Authentication project:** `fwjxhozxlucaywpavznu` (the existing JagX Connect Supabase project).

## Identity model

JRILICENSE does not create a second identity database or a separate password system. The JRILICENSE sign-in page uses the existing JagX Connect Supabase Auth project. A user's JagX Connect Auth user ID is the stable identity reference for JRILICENSE private records.

New accounts are created only through the official JagX Connect sign-up experience:

- https://www.jagx-buddy-connect.name.ng/auth

Existing JagX Connect users may sign in at:

- https://jrilicense-intelligence.vercel.app/auth/

The browser signs in against the same JagX Connect Auth project using the user's JagX Connect credentials. Password recovery is sent through the shared Auth project and returns to the official JagX Connect authentication page.

**Important origin boundary:** the two websites are different origins, so their browser sessions are stored separately. The same account and user ID are used, but a user may need to sign in separately on each website. This is not yet a cross-origin OAuth/SSO handoff. No JagX access token or refresh token is placed in a URL.

## API endpoint

Production Edge Function:

```text
POST https://fwjxhozxlucaywpavznu.supabase.co/functions/v1/jrilicense-api
```

The function requires a valid Supabase Auth JWT (`verify_jwt=true`) and verifies the user again through Supabase Auth. It derives the subject from the verified token; it never trusts a client-supplied user ID or role.

### Client headers

- `apikey`: the JagX Connect project's public Supabase publishable key.
- `Authorization: Bearer <access_token>`: the current signed-in user's JagX Connect access token.
- `Content-Type: application/json`.

The publishable key identifies the Supabase project; it is not a user permission or a replacement for the authenticated access token. The Supabase service-role secret is used only inside the Edge Function and must never be placed in the JRILICENSE website, native app, HTML, JavaScript bundle, Git repository or a public document. No separate long-lived private API key is generated for the browser integration: user access is bound to the verified JagX Connect JWT, while server-only privileged access stays inside the Edge Function.

### Supported actions

| Action | Purpose | Per-user limit |
|---|---|---:|
| `workspace` | Read the signed-in user's private applicant memberships, product drafts and assessment drafts. | 120/min |
| `integration_status` | Read non-secret metadata about the active official JagX Connect integration. | 60/min |
| `create_handoff` | Create a 60-second one-use SSO code from a verified JagX Connect user session. | 3/min |
| `create_applicant` | Create a private applicant preparation workspace. | 5/min |
| `create_product` | Create a private product draft for a permitted applicant member. | 12/min |
| `create_application` | Create a private assessment draft; the selected track must match the product category. | 8/min |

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
