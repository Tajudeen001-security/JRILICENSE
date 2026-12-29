(() => {
  "use strict";
  const API_URL = "https://fwjxhozxlucaywpavznu.supabase.co/functions/v1/jrilicense-api";
  const API_KEY = "sb_publishable_Ie9YorA78Xkqv5GRK6or6A_22LUAaTz";
  const JAGX_AUTH_URL = "https://www.jagx-buddy-connect.name.ng/auth";
  const HANDOFF_REDIRECT = "https://jrilicense-intelligence.vercel.app/auth/callback/";
  const HANDOFF_AUDIENCE = "jrilicense";
  const PENDING_KEY = "jrilicense_pending_sso";
  const SESSION_KEY = "jrilicense_portal_session";

  const signinPanel = document.getElementById("signin-panel");
  const connectedPanel = document.getElementById("connected-panel");
  const connectButton = document.getElementById("connect-button");
  const signinMessage = document.getElementById("signin-message");
  const workspaceMessage = document.getElementById("workspace-message");

  function showMessage(target, message, kind = "info") {
    target.textContent = message;
    target.className = "message " + kind;
  }
  function clearMessage(target) {
    target.textContent = "";
    target.className = "message";
  }
  function readSession() {
    try {
      const value = JSON.parse(sessionStorage.getItem(SESSION_KEY) || "null");
      if (!value || typeof value.token !== "string" || !value.token.startsWith("jris_") ||
          !value.expires_at || Date.parse(value.expires_at) <= Date.now()) return null;
      return value;
    } catch {
      return null;
    }
  }
  function removeSession() {
    sessionStorage.removeItem(SESSION_KEY);
  }
  function showSignedIn(label) {
    signinPanel.classList.add("hidden");
    connectedPanel.classList.remove("hidden");
    document.getElementById("signed-in-as").textContent = label || "JagX Connect verified account";
  }
  function showSignedOut() {
    connectedPanel.classList.add("hidden");
    signinPanel.classList.remove("hidden");
  }
  function random43() {
    const bytes = crypto.getRandomValues(new Uint8Array(32));
    let binary = "";
    for (const value of bytes) binary += String.fromCharCode(value);
    return btoa(binary).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/g, "");
  }
  async function makeChallenge(verifier) {
    const digest = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(verifier));
    let binary = "";
    for (const value of new Uint8Array(digest)) binary += String.fromCharCode(value);
    return btoa(binary).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/g, "");
  }

  async function beginJagXSignIn() {
    connectButton.disabled = true;
    connectButton.textContent = "Preparing secure sign-in…";
    clearMessage(signinMessage);
    try {
      const state = random43();
      const verifier = random43();
      const challenge = await makeChallenge(verifier);
      sessionStorage.setItem(PENDING_KEY, JSON.stringify({
        state,
        code_verifier: verifier,
        created_at: Date.now()
      }));
      const target = new URL(JAGX_AUTH_URL);
      // A URL fragment is not sent to the JagX HTTP server or its access logs.
      target.hash = new URLSearchParams({
        jrilicense_return: HANDOFF_REDIRECT,
        jrilicense_audience: HANDOFF_AUDIENCE,
        jrilicense_state: state,
        jrilicense_challenge: challenge
      }).toString();
      window.location.assign(target.toString());
    } catch (error) {
      connectButton.disabled = false;
      connectButton.textContent = "Continue securely with JagX Connect ↗";
      showMessage(signinMessage, error instanceof Error ? error.message : "Could not start JagX Connect sign-in.", "error");
    }
  }

  async function portalRequest(action) {
    const session = readSession();
    if (!session) throw new Error("Your JRILICENSE session has expired. Sign in again with JagX Connect.");
    const response = await fetch(API_URL, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "apikey": API_KEY,
        "Authorization": "Bearer " + session.token
      },
      cache: "no-store",
      referrerPolicy: "no-referrer",
      body: JSON.stringify({ action })
    });
    const payload = await response.json().catch(() => null);
    if (response.status === 401) {
      removeSession();
      throw new Error("Your JRILICENSE session expired or was revoked. Sign in again with JagX Connect.");
    }
    if (!response.ok || !payload?.ok || !("data" in payload)) {
      throw new Error(payload?.error || "The JRILICENSE service could not complete the request.");
    }
    return payload.data;
  }

  async function loadWorkspace() {
    document.getElementById("refresh-button").disabled = true;
    showMessage(workspaceMessage, "Checking your private JRILICENSE workspace…", "info");
    try {
      const [integration, workspace] = await Promise.all([
        portalRequest("integration_status"),
        portalRequest("workspace")
      ]);
      if (!integration || integration.status !== "active" ||
          integration.auth_mode !== "shared_supabase_user_jwt" ||
          integration.business_registration_status !== "approved" ||
          integration.programme_authority !== false) {
        throw new Error("The official JagX Connect business integration did not pass its verification check.");
      }
      if (!workspace || !Array.isArray(workspace.applicants) ||
          !Array.isArray(workspace.products) || !Array.isArray(workspace.applications)) {
        throw new Error("The JRILICENSE API returned an incomplete workspace.");
      }
      document.getElementById("provider-name").textContent = integration.provider_name;
      document.getElementById("provider-entity").textContent = integration.legal_entity_name + " · approved business registration";
      document.getElementById("applicant-count").textContent = String(workspace.applicants.length);
      document.getElementById("product-count").textContent = String(workspace.products.length);
      document.getElementById("application-count").textContent = String(workspace.applications.length);
      const session = readSession();
      if (session) {
        const expiry = new Date(session.expires_at);
        showMessage(workspaceMessage, "Authenticated by JagX Connect. Your private JRILICENSE session expires at " + expiry.toLocaleTimeString() + ".", "success");
      }
    } catch (error) {
      showMessage(workspaceMessage, error instanceof Error ? error.message : "Could not load the JRILICENSE workspace.", "error");
      if (!readSession()) {
        removeSession();
        showSignedOut();
      }
    } finally {
      document.getElementById("refresh-button").disabled = false;
    }
  }

  connectButton.addEventListener("click", () => void beginJagXSignIn());
  document.getElementById("refresh-button").addEventListener("click", () => void loadWorkspace());
  document.getElementById("signout-button").addEventListener("click", async () => {
    try {
      await portalRequest("revoke_session");
    } catch {
      // Clear the browser copy even when the network is unavailable.
    }
    removeSession();
    showSignedOut();
    clearMessage(signinMessage);
    showMessage(signinMessage, "You have signed out of this JRILICENSE portal session.", "success");
  });

  const session = readSession();
  if (session) {
    showSignedIn("JagX Connect verified account");
    void loadWorkspace();
  } else {
    removeSession();
    showSignedOut();
  }
})();
