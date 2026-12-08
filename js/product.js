const SCRIPT_URL = "https://script.google.com/macros/s/AKfycby8ctX9VRc_bhF06Br8FK-Orhl3kgCHjiHDcOKsPF72fp3ijHPC0e1FMF1yeMCWyPHIDg/exec";

function createConsentDialog() {
  if (document.getElementById("lavis-consent-dialog")) return;
  const dialog = document.createElement("div");
  dialog.id = "lavis-consent-dialog";
  dialog.className = "lavis-modal-backdrop";
  dialog.innerHTML = `
    <section class="lavis-consent-modal" role="dialog" aria-modal="true" aria-labelledby="consent-title">
      <button type="button" class="lavis-modal-close" aria-label="Đóng">×</button>
      <span class="eyebrow">Xác nhận trước khi gửi</span>
      <h2 id="consent-title">Vui lòng đọc và xác nhận</h2>
      <p class="lavis-modal-intro">Bạn cần xem cả hai nội dung dưới đây trước khi đồng ý gửi thông tin tư vấn.</p>
      <div class="lavis-legal-choice">
        <div class="lavis-legal-choice-head"><div><b>01. Chính sách bảo mật</b><small>Thông tin thu thập, mục đích sử dụng và lưu trữ dữ liệu.</small></div><a href="/chinh-sach-bao-mat" target="_blank" rel="noopener">Đọc nội dung ↗</a></div>
        <label><input type="checkbox" id="read-privacy"> Tôi đã đọc và hiểu Chính sách bảo mật.</label>
      </div>
      <div class="lavis-legal-choice">
        <div class="lavis-legal-choice-head"><div><b>02. Điều khoản website</b><small>Quy định sử dụng website và gửi yêu cầu tư vấn.</small></div><a href="/dieu-khoan" target="_blank" rel="noopener">Đọc nội dung ↗</a></div>
        <label><input type="checkbox" id="read-terms"> Tôi đã đọc và hiểu Điều khoản website.</label>
      </div>
      <p class="lavis-modal-hint" id="consent-hint">Đánh dấu đã đọc cả hai nội dung để tiếp tục.</p>
      <div class="lavis-modal-actions">
        <button type="button" class="btn btn-secondary" data-consent-cancel>Để sau</button>
        <button type="button" class="btn btn-primary" data-consent-accept disabled>Đồng ý & xác nhận</button>
      </div>
    </section>`;
  document.body.appendChild(dialog);
}

function createSendingOverlay() {
  if (document.getElementById("lavis-submit-overlay")) return;
  const overlay = document.createElement("div");
  overlay.id = "lavis-submit-overlay";
  overlay.className = "lavis-submit-overlay";
  overlay.setAttribute("aria-live", "polite");
  overlay.innerHTML = `
    <section class="lavis-submit-card" role="status">
      <div class="lavis-loader-mark">
        <span class="lavis-orbit lavis-orbit-green"></span>
        <span class="lavis-orbit lavis-orbit-white"></span>
        <img src="/assets/lavis-ai-logo.png" alt="LAVIS AI" class="lavis-submit-logo">
        <span class="lavis-success-mark"><svg viewBox="0 0 48 48" aria-hidden="true"><path d="m10 25 9 9 19-21"/></svg></span>
      </div>
      <h2 class="lavis-submit-title">Đang gửi yêu cầu</h2>
      <p class="lavis-submit-description">LAVIS AI đang chuyển thông tin đăng ký của bạn.</p>
      <div class="lavis-submit-details" hidden></div>
      <button type="button" class="btn btn-primary lavis-submit-done" hidden>Hoàn Tất</button>
    </section>`;
  document.body.appendChild(overlay);
}

export function init() {
  const form = document.getElementById("consult-form");
  if (!form) return;

  createConsentDialog();
  createSendingOverlay();

  const consent = document.getElementById("lead-consent");
  const dialog = document.getElementById("lavis-consent-dialog");
  const overlay = document.getElementById("lavis-submit-overlay");
  const submitButton = form.querySelector('button[type="submit"]');
  let consentApproved = Boolean(consent?.checked);

  const openConsent = () => {
    dialog.classList.add("is-visible");
    document.body.classList.add("lavis-modal-open");
  };
  const closeConsent = () => {
    dialog.classList.remove("is-visible");
    document.body.classList.remove("lavis-modal-open");
  };

  consent?.addEventListener("click", (event) => {
    if (!consentApproved) {
      event.preventDefault();
      consent.checked = false;
      openConsent();
    } else {
      consentApproved = consent.checked;
    }
  });

  dialog.querySelector(".lavis-modal-close")?.addEventListener("click", closeConsent);
  dialog.querySelector("[data-consent-cancel]")?.addEventListener("click", closeConsent);
  dialog.addEventListener("click", (event) => {
    if (event.target === dialog) closeConsent();
  });

  const readPrivacy = dialog.querySelector("#read-privacy");
  const readTerms = dialog.querySelector("#read-terms");
  const acceptButton = dialog.querySelector("[data-consent-accept]");
  const updateAcceptState = () => {
    acceptButton.disabled = !(readPrivacy.checked && readTerms.checked);
  };
  readPrivacy.addEventListener("change", updateAcceptState);
  readTerms.addEventListener("change", updateAcceptState);
  acceptButton.addEventListener("click", () => {
    if (!readPrivacy.checked || !readTerms.checked) return;
    consentApproved = true;
    consent.checked = true;
    consent.dispatchEvent(new Event("change", { bubbles: true }));
    closeConsent();
  });

  const showSending = () => {
    overlay.hidden = false;
    overlay.classList.remove("is-complete");
    overlay.classList.add("is-visible");
    overlay.querySelector(".lavis-submit-title").textContent = "Đang gửi yêu cầu";
    overlay.querySelector(".lavis-submit-description").textContent = "LAVIS AI đang chuyển thông tin đăng ký của bạn.";
    overlay.querySelector(".lavis-submit-details").hidden = true;
    overlay.querySelector(".lavis-submit-done").hidden = true;
  };

  const showComplete = (details) => {
    overlay.classList.add("is-complete");
    overlay.querySelector(".lavis-submit-title").textContent = "Gửi yêu cầu thành công!";
    overlay.querySelector(".lavis-submit-description").textContent = "Thông tin đăng ký tư vấn của bạn đã được gửi đến LAVIS AI.";
    const detailBox = overlay.querySelector(".lavis-submit-details");
    detailBox.innerHTML = details;
    detailBox.hidden = false;
    overlay.querySelector(".lavis-submit-done").hidden = false;
  };

  overlay.querySelector(".lavis-submit-done").addEventListener("click", () => {
    overlay.classList.remove("is-visible", "is-complete");
    document.body.classList.remove("lavis-modal-open");
    form.reset();
    consentApproved = false;
    readPrivacy.checked = false;
    readTerms.checked = false;
    updateAcceptState();
  });

  form.addEventListener("submit", async (event) => {
    event.preventDefault();
    const consentRequired = consent.required;
    consent.required = false;
    const isValid = form.reportValidity();
    consent.required = consentRequired;
    if (!isValid) return;

    if (!consent?.checked || !consentApproved) {
      openConsent();
      return;
    }

    const data = {
      name: document.getElementById("lead-name")?.value.trim() || "",
      phone: document.getElementById("lead-phone")?.value.trim() || "",
      email: document.getElementById("lead-email")?.value.trim() || "",
      package: document.getElementById("lead-package")?.value || "",
      message: document.getElementById("lead-message")?.value.trim() || "",
    };

    const payload = new URLSearchParams({
      ...data,
      consent: "Đã đọc và đồng ý",
      consent_policy: "Chính sách bảo mật và Điều khoản website",
      submitted_at: new Date().toISOString(),
      source: "LAVIS AI website",
    });

    if (submitButton) submitButton.disabled = true;
    document.body.classList.add("lavis-modal-open");
    showSending();

    try {
      // Apps Script đang nhận POST dạng form-urlencoded; no-cors không đọc được response.
      await fetch(SCRIPT_URL, { method: "POST", mode: "no-cors", body: payload });
      await new Promise((resolve) => setTimeout(resolve, 850));
      const safe = (value) => String(value).replace(/[&<>"']/g, (char) => ({
        "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
      })[char]);
      showComplete(`
        <p><b>Người đăng ký:</b> ${safe(data.name)}</p>
        <p><b>Số điện thoại:</b> ${safe(data.phone)}</p>
        <p><b>Nội dung quan tâm:</b> ${safe(data.package)}</p>
        <p class="lavis-submit-note">Nhóm LAVIS AI sẽ liên hệ với bạn theo thông tin đã cung cấp.</p>`);
    } catch (error) {
      console.error("LAVIS AI consultation submission failed:", error);
      overlay.querySelector(".lavis-submit-title").textContent = "Chưa gửi được yêu cầu";
      overlay.querySelector(".lavis-submit-description").textContent = "Vui lòng kiểm tra kết nối mạng và thử gửi lại.";
      overlay.classList.add("is-complete", "has-error");
      overlay.querySelector(".lavis-submit-done").textContent = "Đóng";
      overlay.querySelector(".lavis-submit-done").hidden = false;
      overlay.querySelector(".lavis-submit-details").hidden = true;
    } finally {
      if (submitButton) submitButton.disabled = false;
    }
  });
}
