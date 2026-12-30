(() => {
  "use strict";
  const API_URL = "https://fwjxhozxlucaywpavznu.supabase.co/functions/v1/jrilicense-api";
  const API_KEY = "sb_publishable_Ie9YorA78Xkqv5GRK6or6A_22LUAaTz";
  const statusNode = document.getElementById("verify-status");
  const fieldsNode = document.getElementById("verify-fields");
  const noteNode = document.getElementById("verify-note");

  function showStatus(message, kind = "") {
    statusNode.textContent = message;
    statusNode.className = "verify-status" + (kind ? " " + kind : "");
  }
  function addField(label, value) {
    const wrap = document.createElement("div");
    wrap.className = "verify-field";
    const small = document.createElement("small");
    small.textContent = label;
    const strong = document.createElement("strong");
    strong.textContent = value === null || value === undefined || value === "" ? "Not supplied" : String(value);
    wrap.append(small, strong);
    fieldsNode.appendChild(wrap);
  }
  async function run() {
    const id = new URLSearchParams(window.location.search).get("id");
    if (!id || !/^[0-9a-f-]{36}$/i.test(id)) {
      showStatus("No valid public record ID was supplied.", "warn");
      noteNode.textContent = "Open the exact verification link or scan the QR code from the JRILICENSE report.";
      return;
    }
    try {
      const response = await fetch(API_URL, {
        method: "POST",
        headers: { "Content-Type": "application/json", "apikey": API_KEY },
        cache: "no-store",
        referrerPolicy: "no-referrer",
        body: JSON.stringify({ action: "public_website_verify", public_id: id })
      });
      const payload = await response.json().catch(() => null);
      if (!response.ok || !payload?.ok || !payload.data) {
        throw new Error(payload?.error || "The registry could not verify this record.");
      }
      const record = payload.data;
      if (record.record_type === "not_found") {
        showStatus("Record not found.", "warn");
        noteNode.textContent = "This ID does not match a public JRILICENSE assessment request or certificate.";
        return;
      }
      if (record.record_type === "certificate" && record.is_certificate === true) {
        showStatus(record.valid ? "Active JRILICENSE certificate record" : "Certificate is not currently active", record.valid ? "good" : "warn");
        addField("Certificate number", record.certificate_number);
        addField("Holder", record.holder);
        addField("Product", record.product_name);
        addField("Version", record.product_version);
        addField("Scope", record.scope);
        addField("Issuer", record.issuer);
        addField("Issued", record.issued_at ? new Date(record.issued_at).toLocaleString() : "");
        addField("Expires", record.expires_at ? new Date(record.expires_at).toLocaleString() : "");
        addField("Status", record.status);
        noteNode.textContent = "Verify the certificate's scope, validity period and current status before relying on it.";
        return;
      }
      showStatus("Website assessment request — NOT A CERTIFICATE", "warn");
      addField("Request number", record.request_number);
      addField("Website domain", record.domain);
      addField("Request status", record.status);
      addField("Submitted", record.submitted_at ? new Date(record.submitted_at).toLocaleString() : "");
      addField("Assessment fee", String(record.fee_coins || 3000) + " JagX Coins");
      addField("Record type", "Paid assessment request");
      noteNode.textContent = record.message || "This is an assessment request only. It does not confirm compliance, accreditation or permission to use a JRILICENSE certification mark.";
    } catch (error) {
      showStatus(error instanceof Error ? error.message : "Registry lookup failed.", "warn");
    }
  }
  void run();
})();