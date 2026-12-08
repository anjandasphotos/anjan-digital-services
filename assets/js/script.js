/* ==========================================================
   Anjan Digital Services — Interactive Frontend JS (v4)
   100% Static / GitHub Pages Compatible (Zero Login Required)
   ========================================================== */

const ADS_CONTACT = {
  whatsapp: "123456789",
  email: "care.anjandigital@hotmail.com"
};

const ADS_SERVICES = [
  { id: "aadhaar", name: "Aadhaar Services", cat: "identity", time: "3–15 working days", pdf: "downloads.html#aadhaar", docs: ["Existing Aadhaar Card", "Valid Address Proof (Electricity/Gas/Bank Passbook)", "Active Mobile Number for OTP", "Passport-size Photo (if required)"] },
  { id: "pan", name: "PAN Card Services", cat: "identity", time: "7–15 working days", pdf: "downloads.html#pan", docs: ["Aadhaar Card", "2 Passport-size Photographs", "Date of Birth Proof", "Existing PAN Copy (for correction/reprint)"] },
  { id: "passport", name: "Passport Assistance", cat: "travel", time: "7–30 days (PSK dependent)", pdf: "downloads.html#passport", docs: ["Aadhaar Card", "PAN Card / Voter ID", "Birth Certificate / 10th Admit Card", "Bank Passbook / Utility Bill (Address Proof)"] },
  { id: "driving-licence", name: "Driving Licence (LL / DL)", cat: "travel", time: "7–21 days (RTO dependent)", pdf: "downloads.html#driving-licence", docs: ["Aadhaar Card", "Age & Address Proof", "Passport-size Photos", "Medical Certificate Form 1A (if age 40+)"] },
  { id: "voter-id", name: "Voter ID (EPIC)", cat: "identity", time: "15–30 days", pdf: "downloads.html#voter-id", docs: ["Aadhaar Card", "Passport-size Photo", "Address Proof", "Family Member EPIC Number (if shifting)"] },
  { id: "ration-card", name: "Digital Ration Card", cat: "certificates", time: "15–30 days", pdf: "downloads.html#ration-card", docs: ["Head of Family Ration Card", "Aadhaar Cards of All Members", "Birth Certificate (for new child addition)", "Active Mobile Number"] },
  { id: "caste-obc", name: "Caste & OBC-NCL Certificates", cat: "certificates", time: "15–45 days (Authority dependent)", pdf: "downloads.html#certificates", docs: ["Aadhaar Card & Voter ID", "Parents'/Blood Relative Caste Certificate", "Annual Family Income Certificate (for OBC-NCL)", "Local Councillor / Gram Panchayat Verification"] },
  { id: "certificates", name: "Income, Residence, Birth & Death Certificates", cat: "certificates", time: "7–30 days", pdf: "downloads.html#certificates", docs: ["Aadhaar Card & Ration Card", "Hospital Discharge / Cremation Slip (Birth/Death)", "Salary Slip or Self-Declaration (Income)", "Local Municipal / KMC Tax Receipt"] },
  { id: "trade-license", name: "KMC Trade Licence", cat: "business", time: "3–10 working days", pdf: "downloads.html#trade-license", docs: ["Aadhaar & PAN of Proprietor", "Property Tax Receipt / Rent Agreement + NOC", "Shop/Office Electricity Bill", "Nature of Business Details"] },
  { id: "business-reg", name: "MSME Udyam & Business Registration", cat: "business", time: "1–5 working days", pdf: "downloads.html#business-registration", docs: ["Aadhaar & PAN Card", "Business Name & Start Date", "Bank Account & IFSC Details", "NIC Business Activity Code"] },
  { id: "gst", name: "GST Registration & Return Support", cat: "business", time: "3–7 working days", pdf: "downloads.html#gst-services", docs: ["PAN & Aadhaar of Proprietor/Partners", "Passport-size Photo", "Electricity Bill + Rent Agreement / Tax Receipt", "Cancelled Cheque / Bank Statement"] },
  { id: "income-tax", name: "Income Tax (ITR) Filing", cat: "finance", time: "1–3 working days", pdf: "downloads.html#income-tax", docs: ["PAN & Aadhaar (Linked)", "Form 16 / Salary Slips", "Bank Statements (All Accounts for FY)", "AIS / 26AS & Investment Proofs"] },
  { id: "epfo", name: "EPFO / PF & UAN Services", cat: "finance", time: "3–15 working days", pdf: "downloads.html#epfo-pf", docs: ["UAN Number & Password", "Aadhaar Linked Mobile for OTP", "Bank Passbook / Cancelled Cheque", "PAN Card (for KYC)"] },
  { id: "loans", name: "Bank Loans Documentation", cat: "finance", time: "3–15 days (Bank dependent)", pdf: "downloads.html#loans", docs: ["PAN, Aadhaar & Photos", "Last 6 Months Bank Statement", "Last 3 Years ITR / Salary Slips", "Property / Admission / Business Documents"] },
  { id: "banking", name: "Banking & KYC Assistance", cat: "finance", time: "Same day – 5 days", pdf: "downloads.html#banking-services", docs: ["Aadhaar & PAN Card", "Passport-size Photos", "Existing Passbook / Account Number", "Active Mobile Number"] },
  { id: "rto", name: "RTO & Vehicle RC Services", cat: "travel", time: "7–21 days", pdf: "downloads.html#rto-services", docs: ["Vehicle RC Copy", "Valid Insurance & PUC Certificate", "Owner Aadhaar & PAN", "Form 29 / 30 (for Ownership Transfer)"] },
  { id: "railway", name: "Railway / IRCTC Ticketing", cat: "travel", time: "Same day", pdf: "downloads.html#railway-booking", docs: ["Passenger Names, Ages & Genders", "Journey Date, Origin & Destination", "Preferred Class & Train", "Active Mobile Number"] },
  { id: "air-ticket", name: "Air Ticket Booking", cat: "travel", time: "Same day", pdf: "downloads.html#air-ticket-booking", docs: ["Passenger Full Name (as on Govt ID/Passport)", "Travel Dates & Sector", "Baggage / Meal Preference", "Email & Mobile Number"] },
  { id: "hotel", name: "Hotel Booking Assistance", cat: "travel", time: "Same day", pdf: "downloads.html#hotel-booking", docs: ["Check-in & Check-out Dates", "City / Area & Room Count", "Guest Names & Govt ID", "Budget & Meal Preference"] },
  { id: "computer", name: "Computer Sales, Upgrade & Repair", cat: "tech", time: "1–3 working days", pdf: "downloads.html#computer-services", docs: ["Device Model / Configuration", "Issue Description or Upgrade Goal", "Data Backup Confirmation", "Charger / Accessories (for laptops)"] }
];

document.addEventListener("DOMContentLoaded", () => {
  /* 1. Sticky Header */
  const header = document.querySelector(".site-header");
  if (header) {
    const onScroll = () => header.classList.toggle("scrolled", window.scrollY > 24);
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
  }

  /* 2. Mobile Navigation Drawer */
  const menuToggle = document.getElementById("menuToggle");
  const navWrap = document.getElementById("navWrap");
  if (menuToggle && navWrap) {
    const closeNav = () => {
      navWrap.classList.remove("active");
      menuToggle.setAttribute("aria-expanded", "false");
    };
    menuToggle.addEventListener("click", () => {
      const open = navWrap.classList.toggle("active");
      menuToggle.setAttribute("aria-expanded", String(open));
    });
    navWrap.querySelectorAll("a").forEach(a => a.addEventListener("click", closeNav));
    document.addEventListener("keydown", e => {
      if (e.key === "Escape") closeNav();
    });
  }

  /* 3. FAQ Accordion */
  document.querySelectorAll(".faq-question").forEach(btn => {
    btn.addEventListener("click", () => {
      const item = btn.closest(".faq-item");
      const isOpen = item.classList.contains("open");
      document.querySelectorAll(".faq-item").forEach(el => {
        el.classList.remove("open");
        const q = el.querySelector(".faq-question");
        if (q) q.setAttribute("aria-expanded", "false");
      });
      if (!isOpen) {
        item.classList.add("open");
        btn.setAttribute("aria-expanded", "true");
      }
    });
  });

  /* 4. Homepage Quick Service Finder */
  const quickInput = document.getElementById("quickServiceSearch");
  const quickResults = document.getElementById("quickServiceResults");
  if (quickInput && quickResults) {
    const renderQuick = (q) => {
      const term = q.trim().toLowerCase();
      const matches = (term
        ? ADS_SERVICES.filter(s => s.name.toLowerCase().includes(term) || s.cat.includes(term))
        : ADS_SERVICES.slice(0, 4)
      ).slice(0, 4);
      if (!matches.length) {
        quickResults.innerHTML = `<a class="quick-result-item" href="contact.html"><span>No exact match — Ask us directly</span><small>Enquire →</small></a>`;
        return;
      }
      quickResults.innerHTML = matches.map(s =>
        `<a class="quick-result-item" href="service-desk.html?service=${encodeURIComponent(s.id)}"><span>${s.name}</span><small>Checklist →</small></a>`
      ).join("");
    };
    quickInput.addEventListener("input", e => renderQuick(e.target.value));
    renderQuick("");
  }

  /* 5. Services & Downloads Live Search + Category Filter */
  const filterSearch = document.getElementById("filterSearch");
  const filterChips = document.querySelectorAll(".chip[data-filter]");
  const filterItems = document.querySelectorAll("[data-category]");
  const emptyState = document.getElementById("filterEmpty");

  if (filterItems.length && (filterSearch || filterChips.length)) {
    let activeCat = "all";
    const applyFilter = () => {
      const q = (filterSearch ? filterSearch.value : "").trim().toLowerCase();
      let visible = 0;
      filterItems.forEach(el => {
        const cat = el.getAttribute("data-category") || "";
        const hrefs = Array.from(el.querySelectorAll("a")).map(a => a.getAttribute("href") || "").join(" ");
        const text = (el.textContent + " " + hrefs).toLowerCase();
        const catOk = activeCat === "all" || cat === activeCat;
        const textOk = !q || text.includes(q);
        const show = catOk && textOk;
        el.style.display = show ? "" : "none";
        if (show) visible++;
      });
      if (emptyState) emptyState.style.display = visible === 0 ? "block" : "none";
    };

    if (filterSearch) filterSearch.addEventListener("input", applyFilter);
    filterChips.forEach(chip => {
      chip.addEventListener("click", () => {
        filterChips.forEach(c => c.classList.remove("active"));
        chip.classList.add("active");
        activeCat = chip.getAttribute("data-filter");
        applyFilter();
      });
    });
  }

  /* 6. Service Request & Document Checklist Builder (service-desk.html) */
  const builderSelect = document.getElementById("builderService");
  const builderDocs = document.getElementById("builderChecklist");
  const builderTime = document.getElementById("builderTurnaround");
  const builderPdf = document.getElementById("builderPdfLink");
  const builderPreview = document.getElementById("builderMessagePreview");
  const builderWaBtn = document.getElementById("builderWaBtn");
  const builderMailBtn = document.getElementById("builderMailBtn");
  const builderCopyBtn = document.getElementById("builderCopyBtn");
  const builderName = document.getElementById("builderName");
  const builderPhone = document.getElementById("builderPhone");
  const builderArea = document.getElementById("builderArea");
  const builderNotes = document.getElementById("builderNotes");

  if (builderSelect && builderDocs) {
    ADS_SERVICES.forEach(s => {
      const opt = document.createElement("option");
      opt.value = s.id;
      opt.textContent = s.name;
      builderSelect.appendChild(opt);
    });

    const params = new URLSearchParams(window.location.search);
    const initialId = params.get("service");
    if (initialId && ADS_SERVICES.some(s => s.id === initialId)) {
      builderSelect.value = initialId;
    }

    const storageKey = (id) => `ads_chk_${id}`;

    const updateMessage = () => {
      const svc = ADS_SERVICES.find(s => s.id === builderSelect.value) || ADS_SERVICES[0];
      const checks = Array.from(builderDocs.querySelectorAll("input[type='checkbox']"));
      const ready = checks.filter(c => c.checked).map(c => c.value);
      const missing = checks.filter(c => !c.checked).map(c => c.value);

      const lines = [
        `Hello Anjan Digital Services,`,
        `I would like assistance with: ${svc.name}`,
        builderName && builderName.value.trim() ? `Name: ${builderName.value.trim()}` : null,
        builderPhone && builderPhone.value.trim() ? `Contact: ${builderPhone.value.trim()}` : null,
        builderArea && builderArea.value.trim() ? `Area: ${builderArea.value.trim()}` : null,
        `Documents Ready (${ready.length}/${checks.length}): ${ready.length ? ready.join(", ") : "None yet"}`,
        missing.length ? `Need Guidance On: ${missing.join(", ")}` : null,
        builderNotes && builderNotes.value.trim() ? `Notes: ${builderNotes.value.trim()}` : null
      ].filter(Boolean);

      const msg = lines.join("\n");
      if (builderPreview) builderPreview.value = msg;
      if (builderWaBtn) {
        builderWaBtn.href = `https://wa.me/${ADS_CONTACT.whatsapp}?text=${encodeURIComponent(msg)}`;
      }
      if (builderMailBtn) {
        builderMailBtn.href = `mailto:${ADS_CONTACT.email}?subject=${encodeURIComponent("Service Enquiry: " + svc.name)}&body=${encodeURIComponent(msg)}`;
      }
    };

    const renderService = () => {
      const svc = ADS_SERVICES.find(s => s.id === builderSelect.value) || ADS_SERVICES[0];
      if (builderTime) builderTime.textContent = svc.time;
      if (builderPdf) builderPdf.href = svc.pdf;

      let saved = [];
      try { saved = JSON.parse(localStorage.getItem(storageKey(svc.id)) || "[]"); } catch (_) {}

      builderDocs.innerHTML = svc.docs.map((doc, idx) => {
        const checked = saved.includes(doc) ? "checked" : "";
        return `<label class="check-row"><input type="checkbox" value="${doc.replace(/"/g, "&quot;")}" id="chk_${idx}" ${checked}><span>${doc}</span></label>`;
      }).join("");

      builderDocs.querySelectorAll("input[type='checkbox']").forEach(cb => {
        cb.addEventListener("change", () => {
          const nowChecked = Array.from(builderDocs.querySelectorAll("input:checked")).map(x => x.value);
          try { localStorage.setItem(storageKey(svc.id), JSON.stringify(nowChecked)); } catch (_) {}
          updateMessage();
        });
      });
      updateMessage();
    };

    builderSelect.addEventListener("change", renderService);
    [builderName, builderPhone, builderArea, builderNotes].forEach(el => {
      if (el) el.addEventListener("input", updateMessage);
    });

    if (builderCopyBtn && builderPreview) {
      builderCopyBtn.addEventListener("click", async () => {
        try {
          await navigator.clipboard.writeText(builderPreview.value);
          builderCopyBtn.textContent = "Copied!";
          setTimeout(() => { builderCopyBtn.textContent = "Copy Summary"; }, 1800);
        } catch (_) {
          builderPreview.select();
        }
      });
    }
    renderService();
  }

  /* 7. Contact Page Enquiry Composer (contact.html) */
  const contactForm = document.getElementById("contactEnquiryForm");
  if (contactForm) {
    const cName = document.getElementById("cName");
    const cPhone = document.getElementById("cPhone");
    const cService = document.getElementById("cService");
    const cMsg = document.getElementById("cMessage");
    const cMail = document.getElementById("cEmailBtn");

    const buildContactText = () => [
      "Hello Anjan Digital Services,",
      `Name: ${cName.value.trim() || "Customer"}`,
      cPhone.value.trim() ? `Phone/WhatsApp: ${cPhone.value.trim()}` : null,
      `Service Needed: ${cService.value}`,
      cMsg.value.trim() ? `Details: ${cMsg.value.trim()}` : null
    ].filter(Boolean).join("\n");

    contactForm.addEventListener("submit", e => {
      e.preventDefault();
      const text = buildContactText();
      window.open(`https://wa.me/${ADS_CONTACT.whatsapp}?text=${encodeURIComponent(text)}`, "_blank", "noopener,noreferrer");
    });

    const syncEmailHref = () => {
      if (!cMail) return;
      const text = buildContactText();
      cMail.href = `mailto:${ADS_CONTACT.email}?subject=${encodeURIComponent("Enquiry: " + cService.value)}&body=${encodeURIComponent(text)}`;
    };
    [cName, cPhone, cService, cMsg].forEach(el => {
      if (el) el.addEventListener("input", syncEmailHref);
      if (el) el.addEventListener("change", syncEmailHref);
    });
    syncEmailHref();
  }
});


/* ==========================================================
   8. Multi-Language Support (English / Bengali / Hindi)
      Powered by Google Translate with persistent cookie
   ========================================================== */
(function initLanguageBar() {
  function getCookie(name) {
    const m = document.cookie.match(new RegExp("(?:^|; )" + name + "=([^;]*)"));
    return m ? decodeURIComponent(m[1]) : "";
  }

  function getActiveLang() {
    const ck = getCookie("googtrans");
    if (ck.endsWith("/bn")) return "bn";
    if (ck.endsWith("/hi")) return "hi";
    try {
      const saved = localStorage.getItem("ads_lang");
      if (saved === "bn" || saved === "hi") return saved;
    } catch (_) {}
    return "en";
  }

  function setTranslateCookie(lang) {
    const val = lang === "en" ? "/en/en" : `/en/${lang}`;
    const host = window.location.hostname;
    document.cookie = `googtrans=${val}; path=/`;
    if (host && host.includes(".")) {
      document.cookie = `googtrans=${val}; path=/; domain=.${host}`;
    }
    try { localStorage.setItem("ads_lang", lang); } catch (_) {}
  }

  function applyLanguage(lang) {
    setTranslateCookie(lang);
    document.querySelectorAll(".lang-btn").forEach(btn => {
      btn.classList.toggle("active", btn.getAttribute("data-lang") === lang);
    });
    const combo = document.querySelector(".goog-te-combo");
    if (combo) {
      combo.value = lang;
      combo.dispatchEvent(new Event("change"));
      if (lang === "en") {
        setTimeout(() => window.location.reload(), 120);
      }
    } else {
      window.location.reload();
    }
  }

  window.googleTranslateElementInit = function () {
    if (window.google && google.translate && google.translate.TranslateElement) {
      new google.translate.TranslateElement({
        pageLanguage: "en",
        includedLanguages: "en,bn,hi",
        autoDisplay: false
      }, "google_translate_element");
    }
  };

  document.addEventListener("DOMContentLoaded", () => {
    const header = document.querySelector(".site-header");
    if (header && !document.querySelector(".top-lang-bar")) {
      const current = getActiveLang();
      const bar = document.createElement("div");
      bar.className = "top-lang-bar";
      bar.innerHTML = `
        <div class="container top-lang-inner">
          <div class="top-lang-note">
            <i class="fa-solid fa-compass" aria-hidden="true"></i>
            <span>Looking for your application status? <a href="track-status.html">Open Status Hub &rarr;</a></span>
          </div>
          <div class="lang-controls notranslate" translate="no" role="group" aria-label="Language Switcher">
            <span class="lang-label"><i class="fa-solid fa-language" aria-hidden="true"></i></span>
            <button type="button" class="lang-btn ${current === "en" ? "active" : ""}" data-lang="en">English</button>
            <button type="button" class="lang-btn ${current === "bn" ? "active" : ""}" data-lang="bn">বাংলা</button>
            <button type="button" class="lang-btn ${current === "hi" ? "active" : ""}" data-lang="hi">हिन्दी</button>
          </div>
        </div>
      `;
      header.parentNode.insertBefore(bar, header);

      bar.querySelectorAll(".lang-btn").forEach(btn => {
        btn.addEventListener("click", () => {
          const lang = btn.getAttribute("data-lang");
          applyLanguage(lang);
        });
      });
    }

    if (!document.getElementById("google_translate_element")) {
      const gtDiv = document.createElement("div");
      gtDiv.id = "google_translate_element";
      document.body.appendChild(gtDiv);
    }

    const active = getActiveLang();
    if (active !== "en") {
      setTranslateCookie(active);
    }

    if (!document.getElementById("google-translate-script")) {
      const s = document.createElement("script");
      s.id = "google-translate-script";
      s.src = "https://translate.google.com/translate_a/element.js?cb=googleTranslateElementInit";
      s.async = true;
      document.body.appendChild(s);
    }
  });
})();
/* ==========================================================
   9. Google Analytics 4 (GA4)
   ========================================================== */
(function initGoogleAnalytics() {
  const GA_MEASUREMENT_ID = "G-9QBNNDKC1L"; // Replace with your G- Measurement ID
  if (!GA_MEASUREMENT_ID || GA_MEASUREMENT_ID === "G-9QBNNDKC1L") return;

  const s = document.createElement("script");
  s.async = true;
  s.src = `https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(GA_MEASUREMENT_ID)}`;
  document.head.appendChild(s);

  window.dataLayer = window.dataLayer || [];
  function gtag() { window.dataLayer.push(arguments); }
  window.gtag = gtag;
  gtag("js", new Date());
  gtag("config", G-9QBNNDKC1L);
})();