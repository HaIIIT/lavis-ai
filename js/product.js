const SCRIPT_URL = "https://script.google.com/macros/s/AKfycby8ctX9VRc_bhF06Br8FK-Orhl3kgCHjiHDcOKsPF72fp3ijHPC0e1FMF1yeMCWyPHIDg/exec";

export function init() {
  const form = document.getElementById("consult-form");
  const feedback = document.getElementById("form-feedback");
  if (!form || !feedback) return;

  form.addEventListener("submit", async (event) => {
    event.preventDefault();
    if (!form.reportValidity()) return;

    const consent = document.getElementById("lead-consent");
    if (!consent?.checked) {
      consent?.focus();
      feedback.textContent = "Vui lòng xác nhận đã đọc Chính sách bảo mật và Điều khoản website.";
      return;
    }

    const submitButton = form.querySelector('button[type="submit"]');
    const originalButton = submitButton?.innerHTML;
    const payload = new URLSearchParams({
      name: document.getElementById("lead-name")?.value.trim() || "",
      phone: document.getElementById("lead-phone")?.value.trim() || "",
      email: document.getElementById("lead-email")?.value.trim() || "",
      package: document.getElementById("lead-package")?.value || "",
      message: document.getElementById("lead-message")?.value.trim() || "",
      consent: "Đã đồng ý",
      consent_policy: "Chính sách bảo mật và Điều khoản website",
      submitted_at: new Date().toISOString(),
      source: "LAVIS AI website"
    });

    if (submitButton) {
      submitButton.disabled = true;
      submitButton.textContent = "Đang gửi...";
    }
    feedback.textContent = "Đang gửi yêu cầu tư vấn...";

    try {
      // Apps Script nhận POST dạng form-urlencoded. no-cors không cho phép đọc phản hồi,
      // vì vậy chỉ thông báo đã gửi yêu cầu, không khẳng định đã ghi vào Sheet.
      await fetch(SCRIPT_URL, { method: "POST", mode: "no-cors", body: payload });
      feedback.textContent = "Yêu cầu đã được gửi đến hệ thống tiếp nhận. LAVIS AI sẽ liên hệ theo thông tin bạn cung cấp.";
      form.reset();
    } catch (error) {
      console.error("LAVIS AI consultation submission failed:", error);
      feedback.textContent = "Chưa gửi được yêu cầu. Vui lòng kiểm tra kết nối mạng và thử lại.";
    } finally {
      if (submitButton) {
        submitButton.disabled = false;
        submitButton.innerHTML = originalButton || 'Gửi yêu cầu <i data-lucide="send"></i>';
        if (window.lucide) window.lucide.createIcons();
      }
    }
  });
}
