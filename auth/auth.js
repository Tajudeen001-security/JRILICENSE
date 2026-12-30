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
  let activeWebsiteScanId = null;
  let websiteIdempotencyKey = null;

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

  async function portalRequest(action, extra = {}) {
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
      body: JSON.stringify({ ...extra, action })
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


  function websiteMessage(message, kind = "info") {
    const target = document.getElementById("website-message");
    if (!target) return;
    target.textContent = message;
    target.className = "message " + kind;
  }
  function showWebsitePanel(id, visible) {
    const node = document.getElementById(id);
    if (node) node.classList.toggle("hidden", !visible);
  }
  function renderWebsiteChecks(checks) {
    const target = document.getElementById("website-results");
    if (!target) return;
    target.replaceChildren();
    const heading = document.createElement("h3");
    heading.textContent = "Baseline scan results";
    heading.style.margin = "0 0 8px";
    target.appendChild(heading);
    (Array.isArray(checks) ? checks : []).forEach((check) => {
      const row = document.createElement("div");
      row.className = "website-check";
      const copy = document.createElement("div");
      const name = document.createElement("strong");
      name.textContent = String(check.title || check.id || "Check");
      const detail = document.createElement("small");
      detail.textContent = String(check.detail || "");
      copy.append(name, detail);
      const result = document.createElement("strong");
      result.textContent = String(check.status || "unknown").toUpperCase();
      result.style.color = check.status === "pass" ? "#9be3cf" : check.status === "warning" ? "#f2cf8d" : "#aebbc3";
      row.append(copy, result);
      target.appendChild(row);
    });
    target.classList.remove("hidden");
  }
  async function loadWebsiteHistory() {
    const target = document.getElementById("website-history");
    if (!target || !readSession()) return;
    try {
      const data = await portalRequest("list_website_data");
      target.replaceChildren();
      const heading = document.createElement("strong");
      heading.textContent = "Your website assessment history";
      target.appendChild(heading);
      const requests = Array.isArray(data.requests) ? data.requests : [];
      if (!requests.length) {
        const empty = document.createElement("p");
        empty.textContent = "No paid website assessment requests yet.";
        target.appendChild(empty);
        return;
      }
      requests.slice(0, 8).forEach((item) => {
        const row = document.createElement("div");
        row.className = "website-history-item";
        const info = document.createElement("span");
        info.textContent = item.domain + " · " + item.request_number + " · " + item.request_status;
        row.appendChild(info);
        if (item.report_url) {
          const link = document.createElement("a");
          link.href = item.report_url;
          link.target = "_blank";
          link.rel = "noopener noreferrer";
          link.textContent = "PDF ↗";
          row.appendChild(link);
        }
        target.appendChild(row);
      });
    } catch (error) {
      target.textContent = error instanceof Error ? error.message : "Could not load website history.";
    }
  }
  document.getElementById("website-start-button")?.addEventListener("click", async () => {
    const button = document.getElementById("website-start-button");
    const domain = document.getElementById("website-domain").value.trim();
    if (!domain) { websiteMessage("Enter a website domain first.", "error"); return; }
    button.disabled = true;
    websiteMessage("Creating your one-time DNS ownership challenge…");
    try {
      const data = await portalRequest("create_website_scan", { domain });
      activeWebsiteScanId = data.scan_id;
      websiteIdempotencyKey = null;
      document.getElementById("website-dns-name").textContent = data.verification.name;
      document.getElementById("website-dns-value").textContent = data.verification.value;
      showWebsitePanel("website-dns-panel", true);
      showWebsitePanel("website-scan-panel", false);
      showWebsitePanel("website-results", false);
      showWebsitePanel("website-submit-panel", false);
      showWebsitePanel("website-report-panel", false);
      websiteMessage("DNS challenge created for " + data.domain + ". Add the TXT record, wait for propagation, then verify it.", "success");
    } catch (error) {
      websiteMessage(error instanceof Error ? error.message : "Could not create a website scan.", "error");
    } finally {
      button.disabled = false;
    }
  });
  document.getElementById("website-verify-button")?.addEventListener("click", async () => {
    if (!activeWebsiteScanId) return;
    const button = document.getElementById("website-verify-button");
    button.disabled = true;
    websiteMessage("Checking the public DNS TXT record…");
    try {
      const data = await portalRequest("verify_website_domain", { scan_id: activeWebsiteScanId });
      showWebsitePanel("website-scan-panel", true);
      websiteMessage("Domain ownership verified for " + data.domain + ".", "success");
    } catch (error) {
      websiteMessage(error instanceof Error ? error.message : "DNS verification failed.", "error");
    } finally {
      button.disabled = false;
    }
  });
  document.getElementById("website-scan-button")?.addEventListener("click", async () => {
    if (!activeWebsiteScanId) return;
    const button = document.getElementById("website-scan-button");
    button.disabled = true;
    websiteMessage("Checking public HTTPS and security response headers…");
    try {
      const data = await portalRequest("run_website_scan", { scan_id: activeWebsiteScanId });
      renderWebsiteChecks(data.checks);
      showWebsitePanel("website-submit-panel", true);
      websiteMessage(data.result_summary + " Score: " + data.risk_score + "/100. This is not a certificate.", "success");
      await loadWebsiteHistory();
    } catch (error) {
      websiteMessage(error instanceof Error ? error.message : "The website scan could not be completed.", "error");
    } finally {
      button.disabled = false;
    }
  });
  document.getElementById("website-submit-button")?.addEventListener("click", async () => {
    if (!activeWebsiteScanId) return;
    const ownerName = document.getElementById("website-owner-name").value.trim();
    const ownerType = document.getElementById("website-owner-type").value;
    const country = document.getElementById("website-country").value.trim().toUpperCase();
    if (ownerName.length < 2) { websiteMessage("Enter the legal owner name before submitting.", "error"); return; }
    if (!window.confirm("Submit this website assessment and deduct 3,000 JagX Coins? This payment is for assessment submission only. It does not guarantee approval or issue a certificate.")) return;
    const button = document.getElementById("website-submit-button");
    button.disabled = true;
    websiteMessage("Submitting the assessment request and recording the JagX Coin payment…");
    try {
      websiteIdempotencyKey = websiteIdempotencyKey || random43();
      const data = await portalRequest("submit_website_license", {
        scan_id: activeWebsiteScanId, owner_type: ownerType, legal_owner_name: ownerName,
        registration_country: country || null, idempotency_key: websiteIdempotencyKey
      });
      const reportLink = document.getElementById("website-report-link");
      const verifyLink = document.getElementById("website-verify-link");
      reportLink.href = data.report_url;
      verifyLink.href = data.verify_url;
      document.getElementById("website-report-message").textContent =
        data.request_number + " · " + data.domain + " · 3,000 JagX Coins recorded. No certificate was issued.";
      showWebsitePanel("website-report-panel", true);
      websiteMessage(data.notice || "Assessment request submitted.", "success");
      await loadWebsiteHistory();
    } catch (error) {
      websiteMessage(error instanceof Error ? error.message : "Assessment submission failed.", "error");
    } finally {
      button.disabled = false;
    }
  });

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
