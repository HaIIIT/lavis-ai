const SCRIPT_URL =
  "https://script.google.com/macros/s/AKfycby8ctX9VRc_bhF06Br8FK-Orhl3kgCHjiHDcOKsPF72fp3ijHPC0e1FMF1yeMCWyPHIDg/exec";

const BED_DATA = {
  a1: {
    camId: "CAM-A01",
    bedTitle: "Giàn A · Luống 01 · Khay 01–12",
    location: "Vị trí: Giàn A · Luống 01 · Khay 04",
    age: "Tuổi cây: Ngày 21 / 30",
    statusText: "Sinh trưởng ổn định",
    mobileStatus: "Ổn định",
    isWarning: false,
    aiLabel: "Vùng quan sát · Khay 04 · Tán lá đồng đều",
    mobileSummary:
      "Tình trạng lá đồng đều. Chưa ghi nhận dấu hiệu bất thường cần xử lý.",
    img: "https://images.unsplash.com/photo-1530836369250-ef72a3f5cda8?auto=format&fit=crop&w=1100&q=80",
    temp: "24.4°C",
    humidity: "71%",
    ph: "6.0",
    ec: "1.5 mS",
    phecShort: "6.0 / 1.5",
    history: {
      7: {
        pct: "28%",
        stage: "Giai đoạn cây con lên khay",
        time: "Ảnh ghi nhận lúc 08:15",
        note: "Ngày 07: Cây bén rễ đều, 4–5 lá thật phát triển tốt.",
      },
      14: {
        pct: "54%",
        stage: "Giai đoạn vươn lá giữa vụ",
        time: "Ảnh ghi nhận lúc 08:20",
        note: "Ngày 14: Độ phủ tán tăng đều, màu xanh lá sáng tự nhiên.",
      },
      21: {
        pct: "78%",
        stage: "Giai đoạn phát triển tán lá",
        time: "Ảnh ghi nhận lúc 08:30",
        note: "Ngày 21: Tán lá phát triển đều, sẵn sàng theo dõi giai đoạn cuối vụ.",
      },
    },
  },
  a2: {
    camId: "CAM-A02",
    bedTitle: "Giàn A · Luống 02 · Khay 01–12",
    location: "Vị trí: Giàn A · Luống 02 · Khay 08",
    age: "Tuổi cây: Ngày 18 / 30",
    statusText: "Cần kiểm tra lá",
    mobileStatus: "Cần kiểm tra",
    isWarning: true,
    aiLabel: "Chú ý · Khay 08 · Mép lá dưới hơi ngả vàng",
    mobileSummary:
      "Ghi nhận dấu hiệu vàng nhẹ ở mép lá dưới tại Khay 08. Đề xuất kiểm tra trực tiếp.",
    img: "https://images.unsplash.com/photo-1529313780224-1a12b68bed16?auto=format&fit=crop&w=1100&q=80",
    temp: "25.3°C",
    humidity: "75%",
    ph: "6.2",
    ec: "1.4 mS",
    phecShort: "6.2 / 1.4",
    history: {
      7: {
        pct: "25%",
        stage: "Giai đoạn cây con lên khay",
        time: "Ảnh ghi nhận lúc 08:15",
        note: "Ngày 07: Cây ổn định, tốc độ ra lá đồng đều với các luống khác.",
      },
      14: {
        pct: "50%",
        stage: "Giai đoạn vươn lá giữa vụ",
        time: "Ảnh ghi nhận lúc 08:25",
        note: "Ngày 14: Bắt đầu xuất hiện vùng lá hơi nhạt màu ở Khay 08.",
      },
      21: {
        pct: "69%",
        stage: "Đang theo dõi dấu hiệu bất thường",
        time: "Ảnh ghi nhận lúc 14:05",
        note: "Ngày 18: Cần kiểm tra trực quan mép lá và lưu lượng ống cấp tại Khay 08.",
      },
    },
  },
  b1: {
    camId: "CAM-B01",
    bedTitle: "Giàn B · Luống 01 · Khay 01–12",
    location: "Vị trí: Giàn B · Luống 01 · Khay 12",
    age: "Tuổi cây: Ngày 21 / 30",
    statusText: "Sinh trưởng ổn định",
    mobileStatus: "Ổn định",
    isWarning: false,
    aiLabel: "Vùng quan sát · Khay 12 · Phủ tán đồng đều",
    mobileSummary:
      "Hình ảnh cập nhật định kỳ ổn định, chưa ghi nhận điểm bất thường.",
    img: "https://commons.wikimedia.org/wiki/Special:FilePath/Leafy_Greens_Hydroponics.jpg?width=1100",
    temp: "24.1°C",
    humidity: "69%",
    ph: "5.9",
    ec: "1.6 mS",
    phecShort: "5.9 / 1.6",
    history: {
      7: {
        pct: "30%",
        stage: "Giai đoạn cây con lên khay",
        time: "Ảnh ghi nhận lúc 08:10",
        note: "Ngày 07: Cây con khỏe, bộ lá xanh đồng nhất.",
      },
      14: {
        pct: "58%",
        stage: "Giai đoạn vươn lá giữa vụ",
        time: "Ảnh ghi nhận lúc 08:15",
        note: "Ngày 14: Tán lá mở rộng tốt, không có dấu hiệu cháy mép.",
      },
      21: {
        pct: "82%",
        stage: "Giai đoạn phát triển tán lá",
        time: "Ảnh ghi nhận lúc 13:15",
        note: "Ngày 21: Toàn luống phát triển đồng đều theo đúng tiến độ dự kiến.",
      },
    },
  },
  c3: {
    camId: "CAM-C03",
    bedTitle: "Giàn C · Luống 03 · Khay 01–12",
    location: "Vị trí: Giàn C · Luống 03 · Khay 05",
    age: "Tuổi cây: Ngày 14 / 30",
    statusText: "Theo dõi thêm",
    mobileStatus: "Theo dõi",
    isWarning: true,
    aiLabel: "Chú ý · Khay 05 · Tán mở chậm hơn cùng lứa",
    mobileSummary:
      "Tán lá Khay 05 mở chậm hơn trung bình lứa Ngày 14. Đề xuất kiểm tra pH/EC và ánh sáng.",
    img: "https://commons.wikimedia.org/wiki/Special:FilePath/Hydroponic_Farming.jpg?width=1100",
    temp: "25.8°C",
    humidity: "74%",
    ph: "6.4",
    ec: "1.3 mS",
    phecShort: "6.4 / 1.3",
    history: {
      7: {
        pct: "24%",
        stage: "Giai đoạn cây con lên khay",
        time: "Ảnh ghi nhận lúc 08:20",
        note: "Ngày 07: Cây con đồng đều sau khi chuyển lên giàn.",
      },
      14: {
        pct: "44%",
        stage: "Cần đối chiếu dinh dưỡng",
        time: "Ảnh ghi nhận lúc 13:40",
        note: "Ngày 14: Tốc độ mở tán chậm hơn nhẹ, nên kiểm tra lại mức pH/EC tại bồn C.",
      },
      21: {
        pct: "61%",
        stage: "Đang theo dõi phục hồi",
        time: "Ảnh ghi nhận lúc 13:40",
        note: "Đề xuất theo dõi thêm trong 48 giờ sau khi cân bằng lại dung dịch.",
      },
    },
  },
};

function initScrollReveals() {
  const targets = document.querySelectorAll("[data-reveal]");
  if (!targets.length) return () => {};

  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (reduceMotion || !("IntersectionObserver" in window)) {
    targets.forEach((el) => el.classList.add("is-revealed"));
    return () => {};
  }

  const observer = new IntersectionObserver(
    (entries, obs) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-revealed");
          obs.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12, rootMargin: "0px 0px -40px 0px" },
  );

  targets.forEach((el) => observer.observe(el));
  return () => observer.disconnect();
}

function initParallax() {
  const panels = document.querySelectorAll("[data-parallax]");
  if (!panels.length) return () => {};
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return () => {};

  let ticking = false;
  const update = () => {
    ticking = false;
    if (window.innerWidth <= 860) {
      panels.forEach((el) => {
        el.style.transform = "";
      });
      return;
    }
    const offset = window.scrollY;
    panels.forEach((el) => {
      const speed = parseFloat(el.dataset.parallax || "0");
      const delta = Math.max(-22, Math.min(22, offset * speed));
      el.style.transform = `translate3d(0, ${delta}px, 0)`;
    });
  };

  const onScroll = () => {
    if (!ticking) {
      ticking = true;
      requestAnimationFrame(update);
    }
  };
  window.addEventListener("scroll", onScroll, { passive: true });
  return () => window.removeEventListener("scroll", onScroll);
}

function initShowcase() {
  const stage = document.getElementById("product-showcase-stage");
  if (!stage) return;

  let activeBed = "a1";
  let activeDay = "21";
  const checkedBeds = new Set();

  const deviceTabs = document.querySelectorAll("[data-device-view]");
  deviceTabs.forEach((tab) => {
    tab.addEventListener("click", () => {
      const view = tab.dataset.deviceView;
      deviceTabs.forEach((t) => {
        const isCurrent = t === tab;
        t.classList.toggle("active", isCurrent);
        t.setAttribute("aria-selected", String(isCurrent));
      });
      stage.classList.remove("view-both", "view-desktop", "view-mobile");
      stage.classList.add(`view-${view}`);
    });
  });

  const renderShowcase = () => {
    const bed = BED_DATA[activeBed];
    if (!bed) return;
    const hist = bed.history[activeDay] || bed.history["21"];

    // Desktop elements
    const camIdEl = document.getElementById("dash-cam-id");
    const bedTitleEl = document.getElementById("dash-bed-title");
    const statusPillEl = document.getElementById("dash-status-pill");
    const camImgEl = document.getElementById("dash-cam-img");
    const aiBoxEl = document.getElementById("dash-ai-box");
    const aiLabelEl = document.getElementById("dash-ai-label");
    const locTagEl = document.getElementById("dash-location-tag");
    const ageTagEl = document.getElementById("dash-age-tag");

    if (camIdEl) camIdEl.textContent = bed.camId;
    if (bedTitleEl) bedTitleEl.textContent = bed.bedTitle;
    if (statusPillEl) {
      statusPillEl.textContent = bed.statusText;
      statusPillEl.className = `status-pill ${bed.isWarning ? "warn" : "ok"}`;
    }
    if (camImgEl) camImgEl.src = bed.img;
    if (aiBoxEl) aiBoxEl.classList.toggle("is-warning", bed.isWarning);
    if (aiLabelEl) aiLabelEl.textContent = bed.aiLabel;
    if (locTagEl) locTagEl.textContent = bed.location;
    if (ageTagEl) ageTagEl.textContent = bed.age;

    // History elements
    const histNoteEl = document.getElementById("dash-history-note");
    const histFillEl = document.getElementById("dash-timeline-fill");
    const histStageEl = document.getElementById("dash-history-stage");
    const histTimeEl = document.getElementById("dash-history-time");

    if (histNoteEl) histNoteEl.textContent = hist.note;
    if (histFillEl) histFillEl.style.width = hist.pct;
    if (histStageEl) histStageEl.textContent = hist.stage;
    if (histTimeEl) histTimeEl.textContent = hist.time;

    // IoT readings
    const iotTemp = document.getElementById("iot-temp");
    const iotHumidity = document.getElementById("iot-humidity");
    const iotPh = document.getElementById("iot-ph");
    const iotEc = document.getElementById("iot-ec");
    if (iotTemp) iotTemp.textContent = bed.temp;
    if (iotHumidity) iotHumidity.textContent = bed.humidity;
    if (iotPh) iotPh.textContent = bed.ph;
    if (iotEc) iotEc.textContent = bed.ec;

    // Sync Mobile elements
    const mobStatus = document.getElementById("mob-status-badge");
    const mobBed = document.getElementById("mob-bed-id");
    const mobCam = document.getElementById("mob-cam-id");
    const mobImg = document.getElementById("mob-cam-img");
    const mobSummary = document.getElementById("mob-summary-text");
    const mobTemp = document.getElementById("mob-temp");
    const mobHumidity = document.getElementById("mob-humidity");
    const mobPhec = document.getElementById("mob-phec");
    const mobAckBtn = document.getElementById("mob-ack-btn");

    if (mobStatus) {
      mobStatus.textContent = bed.mobileStatus;
      mobStatus.className = `phone-status-chip ${bed.isWarning ? "warn" : ""}`;
    }
    if (mobBed) mobBed.textContent = bed.bedTitle.split(" · Khay")[0];
    if (mobCam) mobCam.textContent = bed.camId;
    if (mobImg) mobImg.src = bed.img;
    if (mobSummary) mobSummary.textContent = bed.mobileSummary;
    if (mobTemp) mobTemp.textContent = bed.temp;
    if (mobHumidity) mobHumidity.textContent = bed.humidity;
    if (mobPhec) mobPhec.textContent = bed.phecShort;

    if (mobAckBtn) {
      const isChecked = checkedBeds.has(activeBed);
      mobAckBtn.classList.toggle("is-checked", isChecked);
      mobAckBtn.querySelector("span").textContent = isChecked
        ? "Đã ghi nhận kiểm tra tại giàn"
        : "Đánh dấu đã kiểm tra thực tế";
    }

    // Active button states
    document.querySelectorAll(".bed-btn").forEach((btn) => {
      btn.classList.toggle("active", btn.dataset.bed === activeBed);
    });
    document.querySelectorAll("[data-jump-bed]").forEach((btn) => {
      btn.classList.toggle("is-active", btn.dataset.jumpBed === activeBed);
    });
    document.querySelectorAll(".hist-btn").forEach((btn) => {
      btn.classList.toggle("active", btn.dataset.day === activeDay);
    });
  };

  document.querySelectorAll(".bed-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      activeBed = btn.dataset.bed;
      renderShowcase();
    });
  });

  document.querySelectorAll("[data-jump-bed]").forEach((btn) => {
    btn.addEventListener("click", () => {
      activeBed = btn.dataset.jumpBed;
      renderShowcase();
    });
  });

  document.querySelectorAll(".hist-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      activeDay = btn.dataset.day;
      renderShowcase();
    });
  });

  const mobAckBtn = document.getElementById("mob-ack-btn");
  mobAckBtn?.addEventListener("click", () => {
    if (checkedBeds.has(activeBed)) {
      checkedBeds.delete(activeBed);
    } else {
      checkedBeds.add(activeBed);
    }
    renderShowcase();
  });

  renderShowcase();
}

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
        <div class="lavis-legal-choice-head">
          <div><b>01. Chính sách bảo mật</b><small>Thông tin thu thập, mục đích sử dụng và lưu trữ dữ liệu.</small></div>
          <a href="/chinh-sach-bao-mat" target="_blank" rel="noopener">Đọc nội dung ↗</a>
        </div>
        <label><input type="checkbox" id="read-privacy"> Tôi đã đọc và hiểu Chính sách bảo mật.</label>
      </div>
      <div class="lavis-legal-choice">
        <div class="lavis-legal-choice-head">
          <div><b>02. Điều khoản website</b><small>Quy định sử dụng website và gửi yêu cầu tư vấn.</small></div>
          <a href="/dieu-khoan" target="_blank" rel="noopener">Đọc nội dung ↗</a>
        </div>
        <label><input type="checkbox" id="read-terms"> Tôi đã đọc và hiểu Điều khoản website.</label>
      </div>
      <p class="lavis-modal-hint" id="consent-hint">Đánh dấu đã đọc cả hai nội dung để tiếp tục.</p>
      <div class="lavis-modal-actions">
        <button type="button" class="btn btn-secondary" data-consent-cancel>Để sau</button>
        <button type="button" class="btn btn-primary" data-consent-accept disabled>Đồng ý &amp; xác nhận</button>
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

function initConsultForm() {
  const form = document.getElementById("consult-form");
  if (!form) return () => {};

  createConsentDialog();
  createSendingOverlay();

  const consent = document.getElementById("lead-consent");
  const feedback = document.getElementById("form-feedback");
  const dialog = document.getElementById("lavis-consent-dialog");
  const overlay = document.getElementById("lavis-submit-overlay");
  const submitButton = form.querySelector('button[type="submit"]');
  let consentApproved = Boolean(consent?.checked);
  let isSubmitting = false;

  const setFeedback = (msg = "", isError = false) => {
    if (!feedback) return;
    feedback.textContent = msg;
    feedback.classList.toggle("is-error", isError);
  };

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
  const onDocumentKeydown = (event) => {
    if (event.key === "Escape" && dialog.classList.contains("is-visible")) {
      closeConsent();
    }
  };
  document.addEventListener("keydown", onDocumentKeydown);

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
    setFeedback("");
    closeConsent();
  });

  const showSending = () => {
    overlay.hidden = false;
    overlay.classList.remove("is-complete", "has-error");
    overlay.classList.add("is-visible");
    overlay.querySelector(".lavis-submit-title").textContent = "Đang gửi yêu cầu";
    overlay.querySelector(".lavis-submit-description").textContent =
      "LAVIS AI đang chuyển thông tin đăng ký của bạn.";
    overlay.querySelector(".lavis-submit-details").hidden = true;
    const doneBtn = overlay.querySelector(".lavis-submit-done");
    doneBtn.textContent = "Hoàn Tất";
    doneBtn.hidden = true;
  };

  const showComplete = (details) => {
    overlay.classList.add("is-complete");
    overlay.querySelector(".lavis-submit-title").textContent = "Đã chuyển yêu cầu";
    overlay.querySelector(".lavis-submit-description").textContent =
      "Website đã chuyển yêu cầu đến hệ thống tiếp nhận. Nhóm LAVIS AI sẽ liên hệ theo thông tin bạn cung cấp.";
    const detailBox = overlay.querySelector(".lavis-submit-details");
    detailBox.innerHTML = details;
    detailBox.hidden = false;
    const doneBtn = overlay.querySelector(".lavis-submit-done");
    doneBtn.textContent = "Hoàn Tất";
    doneBtn.hidden = false;
  };

  overlay.querySelector(".lavis-submit-done").addEventListener("click", () => {
    const wasError = overlay.classList.contains("has-error");
    overlay.classList.remove("is-visible", "is-complete", "has-error");
    document.body.classList.remove("lavis-modal-open");
    if (!wasError) {
      form.reset();
      consentApproved = false;
      readPrivacy.checked = false;
      readTerms.checked = false;
      updateAcceptState();
      setFeedback("Yêu cầu đã được chuyển từ website. Cảm ơn bạn đã liên hệ LAVIS AI.");
    }
  });

  form.addEventListener("submit", async (event) => {
    event.preventDefault();
    if (isSubmitting) return;
    setFeedback("");

    const consentRequired = consent.required;
    consent.required = false;
    const isValid = form.reportValidity();
    consent.required = consentRequired;

    if (!isValid) {
      setFeedback("Vui lòng điền đầy đủ họ tên và thông tin liên hệ hợp lệ.", true);
      return;
    }

    if (!consent?.checked || !consentApproved) {
      setFeedback("Vui lòng xác nhận Chính sách bảo mật và Điều khoản website trước khi gửi.", true);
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

    const phoneDigits = data.phone.replace(/\\D/g, "");
    if (phoneDigits.length < 9 || phoneDigits.length > 15) {
      setFeedback("Vui lòng nhập số điện thoại hợp lệ (từ 9 đến 15 chữ số).", true);
      document.getElementById("lead-phone")?.focus();
      return;
    }

    const payload = new URLSearchParams({
      ...data,
      consent: "Đã đọc và đồng ý",
      consent_policy: "Chính sách bảo mật và Điều khoản website",
      submitted_at: new Date().toISOString(),
      source: "LAVIS AI website",
    });

    isSubmitting = true;
    if (submitButton) submitButton.disabled = true;
    document.body.classList.add("lavis-modal-open");
    showSending();

    try {
      // Apps Script nhận POST form-urlencoded. no-cors không cho trình duyệt đọc phản hồi máy chủ.
      // Vì vậy giao diện chỉ xác nhận đã chuyển yêu cầu, không khẳng định Sheet/email đã xử lý xong.
      const controller = new AbortController();
      const timeoutId = window.setTimeout(() => controller.abort(), 15000);
      try {
        await fetch(SCRIPT_URL, {
          method: "POST",
          mode: "no-cors",
          body: payload,
          signal: controller.signal,
        });
      } finally {
        window.clearTimeout(timeoutId);
      }
      await new Promise((resolve) => setTimeout(resolve, 650));
      const safe = (value) =>
        String(value).replace(/[&<>"']/g, (char) =>
          ({
            "&": "&amp;",
            "<": "&lt;",
            ">": "&gt;",
            '"': "&quot;",
            "'": "&#39;",
          })[char],
        );
      showComplete(`
        <p><b>Người đăng ký:</b> ${safe(data.name)}</p>
        <p><b>Số điện thoại:</b> ${safe(data.phone)}</p>
        <p><b>Nội dung quan tâm:</b> ${safe(data.package)}</p>
        <p class="lavis-submit-note">Nhóm LAVIS AI sẽ liên hệ với bạn theo thông tin đã cung cấp.</p>`);
    } catch (error) {
      console.error("LAVIS AI consultation submission failed:", error);
      overlay.querySelector(".lavis-submit-title").textContent = "Chưa gửi được yêu cầu";
      overlay.querySelector(".lavis-submit-description").textContent =
        "Vui lòng kiểm tra kết nối mạng và thử gửi lại.";
      overlay.classList.add("is-complete", "has-error");
      overlay.querySelector(".lavis-submit-done").textContent = "Đóng";
      overlay.querySelector(".lavis-submit-done").hidden = false;
      overlay.querySelector(".lavis-submit-details").hidden = true;
      setFeedback("Không thể gửi yêu cầu do lỗi kết nối. Vui lòng thử lại.", true);
    } finally {
      isSubmitting = false;
      if (submitButton) submitButton.disabled = false;
    }
  });

  return () => {
    document.removeEventListener("keydown", onDocumentKeydown);
    document.body.classList.remove("lavis-modal-open");
    dialog.remove();
    overlay.remove();
  };
}

export function init() {
  const cleanups = [
    initScrollReveals(),
    initParallax(),
    (initShowcase(), () => {}),
    initConsultForm(),
  ];
  return () => cleanups.forEach((cleanup) => {
    if (typeof cleanup === "function") cleanup();
  });
}
