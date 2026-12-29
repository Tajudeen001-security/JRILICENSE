(() => {
  "use strict";
  const API_URL = "https://fwjxhozxlucaywpavznu.supabase.co/functions/v1/jrilicense-api";
  const API_KEY = "sb_publishable_Ie9YorA78Xkqv5GRK6or6A_22LUAaTz";
  const REDIRECT_URI = "https://jrilicense-intelligence.vercel.app/auth/callback/";
  const AUDIENCE = "jrilicense";
  const PENDING_KEY = "jrilicense_pending_sso";
  const SESSION_KEY = "jrilicense_portal_session";
  const url = new URL(window.location.href);
  const callbackFragment = new URLSearchParams(url.hash.replace(/^#/, ""));
  const code = callbackFragment.get("code") || "";
  const state = callbackFragment.get("state") || "";
  // Remove the one-time code from visible history before any network request.
  // URL fragments are not included in the callback HTTP request or access logs.
  window.history.replaceState({}, "", url.pathname);

  const title = document.getElementById("title");
  const description = document.getElementById("description");
  const status = document.getElementById("state");
  const retry = document.getElementById("retry");

  function fail(message) {
    title.textContent = "Sign-in could not be completed";
    description.textContent = message;
    status.textContent = "The handoff was not accepted. Start again from JagX Connect.";
    status.classList.add("error");
    retry.classList.remove("hidden");
  }

  async function run() {
    if (!/^jrih_[A-Za-z0-9_-]{43}$/.test(code) || !/^[A-Za-z0-9_-]{43}$/.test(state)) {
      fail("The one-time sign-in details are missing or malformed.");
      return;
    }
    let pending;
    try {
      pending = JSON.parse(sessionStorage.getItem(PENDING_KEY) || "null");
    } catch {
      pending = null;
    }
    if (!pending || pending.state !== state || typeof pending.code_verifier !== "string" ||
        !/^[A-Za-z0-9_-]{43}$/.test(pending.code_verifier) ||
        !Number.isFinite(pending.created_at) ||
        Date.now() - pending.created_at > 10 * 60 * 1000) {
      sessionStorage.removeItem(PENDING_KEY);
      fail("The browser-bound sign-in challenge is missing or expired. Start again from the official JRILICENSE sign-in page.");
      return;
    }

    try {
      const response = await fetch(API_URL, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "apikey": API_KEY
        },
        cache: "no-store",
        referrerPolicy: "no-referrer",
        body: JSON.stringify({
          action: "exchange_handoff",
          code,
          state,
          code_verifier: pending.code_verifier,
          audience: AUDIENCE,
          redirect_uri: REDIRECT_URI
        })
      });
      const result = await response.json().catch(() => null);
      if (!response.ok || !result?.ok || !result?.data?.portal_session || !result?.data?.expires_at) {
        throw new Error(result?.error || "The handoff service rejected the code.");
      }
      sessionStorage.setItem(SESSION_KEY, JSON.stringify({
        token: result.data.portal_session,
        expires_at: result.data.expires_at,
        scopes: Array.isArray(result.data.scopes) ? result.data.scopes : []
      }));
      sessionStorage.removeItem(PENDING_KEY);
      title.textContent = "JagX identity confirmed";
      description.textContent = "Your short-lived JRILICENSE portal session is ready. Opening your private workspace.";
      status.innerHTML = '<span class="dot"></span>Secure sign-in complete';
      window.location.replace("/auth/");
    } catch (error) {
      fail(error instanceof Error ? error.message : "The sign-in exchange failed.");
    }
  }
  void run();
})();
