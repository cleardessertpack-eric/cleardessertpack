// Vercel Web Analytics and Speed Insights (included plan).
(function initVercelObservability() {
  if (window.__vercelObservabilityLoaded) return;
  window.__vercelObservabilityLoaded = true;
  window.va = window.va || function () { (window.vaq = window.vaq || []).push(arguments); };
  window.si = window.si || function () { (window.siq = window.siq || []).push(arguments); };
  [
    ['vercel-web-analytics', '/_vercel/insights/script.js'],
    ['vercel-speed-insights', '/_vercel/speed-insights/script.js']
  ].forEach(function (entry) {
    if (document.getElementById(entry[0])) return;
    var script = document.createElement('script');
    script.id = entry[0];
    script.defer = true;
    script.src = entry[1];
    document.head.appendChild(script);
  });
})();

document.addEventListener("DOMContentLoaded", function () {
  const PUBLIC_EMAIL = "cleardessertpack@gmail.com";
  const INQUIRY_CC_EMAIL = "jinkuanglucy@163.com";
  const OBSOLETE_EMAIL = /\b(?:sales|enquiries)@cleardessertpack\.com/ig;
  const FORM_ENDPOINT = "/api/inquiry";
  // Session attribution contains no form values and does not identify visitors.
  const attribution = (() => {
    const key = "cdp-rfq-source-v1";
    const params = new URLSearchParams(window.location.search);
    let previous;
    try { previous = JSON.parse(sessionStorage.getItem(key)); } catch (_) {}
    if (previous && Date.now() - previous.captured_at < 86400000) return previous;
    let referrer = "";
    try { referrer = new URL(document.referrer).origin; } catch (_) {}
    const value = { captured_at: Date.now(), landing_page: window.location.pathname, referrer };
    ["utm_source", "utm_medium", "utm_campaign"].forEach(key => {
      value[key] = (params.get(key) || "").slice(0, 120);
    });
    try { sessionStorage.setItem(key, JSON.stringify(value)); } catch (_) {}
    return value;
  })();

  function withInquiryCc(href) {
    const mailto = new URL(href);
    if (mailto.pathname.toLowerCase() !== PUBLIC_EMAIL) return href;
    const cc = (mailto.searchParams.get("cc") || "").split(",").map(value => value.trim()).filter(Boolean);
    if (!cc.some(value => value.toLowerCase() === INQUIRY_CC_EMAIL)) cc.push(INQUIRY_CC_EMAIL);
    mailto.searchParams.set("cc", cc.join(","));
    return mailto.href;
  }

  // Keep the public enquiry mailbox and required CC across legacy and current pages.
  document.querySelectorAll('a[href^="mailto:"]').forEach((link) => {
    const href = link.getAttribute("href") || "";
    link.setAttribute("href", withInquiryCc(href.replace(OBSOLETE_EMAIL, PUBLIC_EMAIL)));
    link.textContent = (link.textContent || "").replace(OBSOLETE_EMAIL, PUBLIC_EMAIL);
  });

  const emailWalker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
  const emailTextNodes = [];
  while (emailWalker.nextNode()) emailTextNodes.push(emailWalker.currentNode);
  emailTextNodes.forEach((node) => {
    if (!node.nodeValue || /^(SCRIPT|STYLE|TEXTAREA)$/.test(node.parentElement?.tagName)) return;
    node.nodeValue = node.nodeValue.replace(OBSOLETE_EMAIL, PUBLIC_EMAIL);
  });

  // Reuse the same WhatsApp contact and message in both navigation layouts.
  const floatingLinks = Array.from(document.querySelectorAll("a.wa-floating"));
  const floatingWhatsApp = floatingLinks.shift() || document.createElement("a");
  floatingLinks.forEach((link) => link.remove());

  // Limit direct enquiry links to known catalogue selections. No buyer input is copied.
  const quoteParams = new URLSearchParams(window.location.search);
  const detailQuote = document.querySelector("main.metal-detail a[data-metal-quote]");
  const metalSelection = detailQuote ? new URL(detailQuote.href).searchParams.get("product") :
    document.querySelector("main.metal-range") ? "Metal tiramisu boxes" :
    document.getElementById("contact-inquiry-form") && !quoteParams.has("sku") && !quoteParams.has("guide")
      ? quoteParams.get("product") : "";
  const foilName = "N214(166) - 200 ml mini aluminum loaf pan with clear lid";
  const foilColor = ["Gold", "White", "Blue", "Red", "Pink"].find(color => metalSelection === foilName + " - " + color);
  const foilEnquiry = metalSelection === foilName || !!foilColor;
  const eventBowl = ["NX-309", "NX-310"].some(model =>
    metalSelection === model + " stainless steel pedestal bowl for event service"
  );
  const metalEnquiry = eventBowl || foilEnquiry || [
    "Metal tiramisu boxes",
    "Metal tiramisu tin with clasp lid and fitted insert",
    "Metal tiramisu gift tin with custom printed sleeve",
    "Rectangular aluminum foil tiramisu tray with clear lid"
  ].includes(metalSelection) || [
    "150 x 60 x 65", "145 x 110 x 55", "185 x 105 x 65", "120 x 120 x 95"
  ].some(size => metalSelection === "Metal tiramisu clasp tin - " + size + " mm - reference size");
  const contactSelection = metalEnquiry && document.getElementById("contact-inquiry-form");
  const genericMessage = "Hi, I'm interested in your clear dessert packaging products. Please send me more information.";
  const catalogueMessage = eventBowl
    ? "Hi, I'd like a quotation per " + metalSelection + ". Please confirm capacity, minimum quantity, carton packing and sample options."
    : foilEnquiry
    ? "Hi, I'd like a wholesale quote for " + metalSelection + ". Please quote per pan and clear PET lid set, starting at 1 carton of 2,500 sets. Include packed dimensions, gross weight and sample options."
    : metalEnquiry
    ? "Hi, I'd like a wholesale quote for " + metalSelection + ". Could you confirm the pack contents, minimum quantity and sample options?"
    : genericMessage;
  const whatsappMessage = encodeURIComponent(contactSelection ? genericMessage : catalogueMessage);
  floatingWhatsApp.id = "global-whatsapp-float";
  floatingWhatsApp.className = "wa-floating global-wa-floating";
  floatingWhatsApp.href = "https://wa.me/8619032003411?text=" + whatsappMessage;
  if (metalEnquiry && !contactSelection) {
    document.querySelectorAll('a[href^="https://wa.me/8619032003411"]').forEach(link => {
      if (new URL(link.href).pathname === "/8619032003411") link.href = floatingWhatsApp.href;
    });
  }
  floatingWhatsApp.target = "_blank";
  floatingWhatsApp.rel = "noopener noreferrer";
  floatingWhatsApp.title = "WhatsApp Us";
  floatingWhatsApp.setAttribute("aria-label", "Contact Clear Dessert Pack on WhatsApp");
  floatingWhatsApp.innerHTML =
    '<svg aria-hidden="true" focusable="false" viewBox="0 0 448 512" xmlns="http://www.w3.org/2000/svg">' +
    '<path d="M380.9 97.1C339 55.1 283.2 32 223.9 32 101.5 32 1.9 131.6 1.9 254c0 39.1 10.2 77.3 29.6 111L0 480l117.7-30.9c32.4 17.7 68.9 27 106.1 27h.1C346.2 476.1 448 376.5 448 254c0-59.3-25.2-115-67.1-156.9zM223.9 438.7c-33.2 0-65.7-8.9-93.8-25.7l-6.7-4-69.8 18.3 18.7-68.1-4.4-7C49.4 322.8 39.7 288.9 39.7 254c0-101.7 82.8-184.5 184.6-184.5 49.3 0 95.6 19.2 130.4 54.1 34.8 34.9 56.2 81.2 56.1 130.5 0 101.8-84.9 184.6-186.9 184.6zm101.2-138.2c-5.5-2.8-32.8-16.2-37.9-18-5.1-1.9-8.8-2.8-12.5 2.8-3.7 5.6-14.3 18-17.6 21.8-3.2 3.7-6.5 4.2-12 1.4-32.6-16.3-54-29.1-75.5-66-5.7-9.8 5.7-9.1 16.3-30.3 1.8-3.7.9-6.9-.5-9.7-1.4-2.8-12.5-30.1-17.1-41.2-4.5-10.8-9.1-9.3-12.5-9.5-3.2-.2-6.9-.2-10.6-.2-3.7 0-9.7 1.4-14.8 6.9-5.1 5.6-19.4 19-19.4 46.3 0 27.3 19.9 53.7 22.6 57.4 2.8 3.7 39.1 59.7 94.8 83.8 35.2 15.2 49 16.5 66.6 13.9 10.7-1.6 32.8-13.4 37.4-26.4 4.6-13 4.6-24.1 3.2-26.4-1.3-2.5-5-3.9-10.5-6.6z"/></svg>';
  const headerQuote = document.querySelector('link[href="/assets/css/inner-pages.css"]')
    && document.querySelector(".cdp-actions .cdp-primary");
  if (headerQuote) {
    floatingWhatsApp.id = "contact-wa";
    floatingWhatsApp.removeAttribute("class");
    headerQuote.before(floatingWhatsApp);
  } else {
    document.body.appendChild(floatingWhatsApp);
  }

  if (!headerQuote && !document.getElementById("global-whatsapp-float-style")) {
    const whatsappStyle = document.createElement("style");
    whatsappStyle.id = "global-whatsapp-float-style";
    whatsappStyle.textContent = `
      #global-whatsapp-float {
        position: fixed !important;
        right: 20px !important;
        top: auto !important;
        bottom: 20px !important;
        transform: none !important;
        width: 54px !important;
        height: 54px !important;
        min-width: 54px !important;
        min-height: 54px !important;
        padding: 0 !important;
        margin: 0 !important;
        border: 2px solid #ffffff !important;
        border-radius: 50% !important;
        background: #25d366 !important;
        color: #ffffff !important;
        display: flex !important;
        align-items: center !important;
        justify-content: center !important;
        box-shadow: 0 6px 20px rgba(0, 0, 0, 0.18) !important;
        z-index: 9999 !important;
        line-height: 1 !important;
        text-decoration: none !important;
        transition: transform 0.2s ease, box-shadow 0.2s ease !important;
      }
      #global-whatsapp-float:hover {
        transform: scale(1.05) !important;
        box-shadow: 0 8px 24px rgba(37, 211, 102, 0.28) !important;
      }
      #global-whatsapp-float:focus-visible {
        outline: 4px solid rgba(37, 211, 102, 0.32) !important;
        outline-offset: 4px !important;
      }
      #global-whatsapp-float svg {
        width: 28px !important;
        height: 28px !important;
        display: block !important;
        fill: currentColor !important;
        position: relative !important;
        z-index: 1 !important;
      }
      @media (max-width: 640px) {
        #global-whatsapp-float {
          right: 14px !important;
          bottom: 14px !important;
          width: 48px !important;
          height: 48px !important;
          min-width: 48px !important;
          min-height: 48px !important;
        }
        #global-whatsapp-float svg { width: 25px !important; height: 25px !important; }
      }
      @media (prefers-reduced-motion: reduce) {
        #global-whatsapp-float { transition: none !important; }
      }
    `;
    document.head.appendChild(whatsappStyle);
  }

  const toggle = document.querySelector(".menu-toggle");
  const nav = document.querySelector(".nav");
  if (toggle && nav) {
    toggle.addEventListener("click", () => nav.classList.toggle("open"));
  }

  document.querySelectorAll(".faq-q").forEach((btn) => {
    btn.addEventListener("click", () => btn.closest(".faq-item").classList.toggle("open"));
  });

  function showFormMessage(form, type, message) {
    let status = form.querySelector(".form-status-message");
    if (!status) {
      status = document.createElement("div");
      status.className = "form-status-message";
      status.setAttribute("role", "status");
      status.setAttribute("aria-live", "polite");
      status.style.marginTop = "14px";
      status.style.padding = "12px 14px";
      status.style.borderRadius = "10px";
      status.style.fontWeight = "700";
      status.style.fontSize = ".9rem";
      form.appendChild(status);
    }
    status.textContent = message;
    status.style.background = type === "success" ? "#e9f6f1" : "#fdecec";
    status.style.color = type === "success" ? "#246853" : "#a3262b";
  }

  function cleanChoice(value, placeholderPattern) {
    const text = String(value || "").trim();
    return placeholderPattern.test(text) ? "" : text;
  }

  function buildPayload(form, startedAt, submissionId) {
    const data = new FormData(form);
    const checks = Array.from(form.querySelectorAll('input[type="checkbox"]:checked'))
      .map((input) => input.value)
      .join(", ");
    return {
      name: data.get("name") || "",
      company: data.get("company") || "",
      country: data.get("country") || "",
      contact: data.get("contact") || "",
      product: cleanChoice(data.get("product"), /^Product interested in$/i),
      item_no: data.get("item_no") || "",
      custom_options: checks,
      application: cleanChoice(data.get("application"), /^Application scene$/i),
      logo_files: cleanChoice(data.get("logo_files"), /^Do you have logo files\?$/i),
      quantity: data.get("quantity") || "",
      message: data.get("message") || "",
      website: data.get("website") || "",
      started_at: startedAt,
      submission_id: submissionId,
      source: window.location.origin + window.location.pathname,
      landing_page: attribution.landing_page,
      referrer: attribution.referrer,
      utm_source: attribution.utm_source,
      utm_medium: attribution.utm_medium,
      utm_campaign: attribution.utm_campaign
    };
  }

  function buildMobileMailto(payload) {
    const pageTitle = ((document.querySelector("h1") || {}).textContent || document.title || "Clear Dessert Pack")
      .replace(/\s+/g, " ").trim();
    const subject = (`Custom Packaging RFQ - ${payload.product || pageTitle}`).slice(0, 180);
    const body = [
      "Hello Clear Dessert Pack,",
      "",
      `Product / project: ${payload.product || ""}`,
      `Item No.: ${payload.item_no || ""}`,
      `Name: ${payload.name || ""}`,
      `Custom options: ${payload.custom_options || ""}`,
      `Application: ${payload.application || ""}`,
      `Estimated quantity: ${payload.quantity || ""}`,
      `Country / market: ${payload.country || ""}`,
      `Logo files: ${payload.logo_files || ""}`,
      `Company: ${payload.company || ""}`,
      `Contact: ${payload.contact || ""}`,
      "",
      "Project details:",
      payload.message || "",
      "",
      `Source page: ${payload.source}`,
      "",
      "Thank you."
    ].join("\n");
    return withInquiryCc(`mailto:${PUBLIC_EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`);
  }

  function trackEvent(name, params) {
    // Only controlled metadata. Never send names, contact details, messages or URL query strings.
    const data = Object.assign({ source_page: window.location.pathname }, params || {});
    delete data.link_url;
    window.dataLayer = window.dataLayer || [];
    window.dataLayer.push(Object.assign({ event: name }, data));
    try { if (typeof window.va === "function") window.va("event", { name, data }); } catch (_) {}
    try { if (typeof window.gtag === "function") window.gtag("event", name, data); } catch (_) {}
  }

  function prefillSku(form, rawSku) {
    const sku = String(rawSku || "").toUpperCase().replace(/[^A-Z0-9-]/g, "").slice(0, 40);
    if (!sku) return;
    const item = form.querySelector('[name="item_no"]');
    const select = form.querySelector('[name="product"]');
    const message = form.querySelector('[name="message"]');
    const squares = ["SSM-004", "SSM-205", "SSM-024", "SSM-018"];
    const rectangles = ["HK-28188", "HK-21157", "E1300", "SM-040", "SSM-045", "SSM-002", "SSM-012", "SSM-028", "HK-37106"];
    const product = ["HK-2380", "HK-2680"].includes(sku) ? "Round PET box with handle" :
      sku === "SSM-016" ? "Round dessert container" : squares.includes(sku) ? "Square dessert cup" :
      /^OGBD-/.test(sku) ? "Oval glass dish" : ["HK-034", "HK-30117", "HK-40117"].includes(sku) ? "Family / catering tray" :
      rectangles.includes(sku) ? "Rectangular tiramisu box" : "";
    if (item) item.value = sku;
    // Only Contact has a free-text product field. Keep the existing select option values elsewhere.
    const catalogEnquiry = form.id === "contact-inquiry-form" && select?.tagName === "INPUT" && !!product;
    const label = catalogEnquiry && squares.includes(sku) ? "Clear square box" : product;
    if (select) select.value = select.tagName === "INPUT" ? `${label || "Product"} · ${sku}` : product;
    if (message && (!message.value.trim() || message.dataset.prefilled === message.value)) {
      const quoteRequest = !catalogEnquiry ? "" : /^OGBD-/.test(sku)
        ? "Please quote per dish and confirm the number of dishes per carton."
        : "Please quote per set (one box and one matching lid) and confirm the number of sets per carton.";
      message.value = quoteRequest
        ? `Hi, I am interested in ${sku}. ${quoteRequest} Please confirm dimensions, capacity, MOQ and sample details.`
        : `Hi, I am interested in SKU: ${sku}. Please confirm dimensions, capacity, MOQ, carton packing and sample details.`;
      message.dataset.prefilled = message.value;
    }
  }

  function createSubmissionId() {
    if (window.crypto && typeof window.crypto.randomUUID === "function") {
      return window.crypto.randomUUID();
    }
    return `${Date.now()}-${Math.random().toString(36).slice(2)}`;
  }

  const forms = document.querySelectorAll("[data-inquiry-form]");
  document.querySelectorAll('[data-quote-sku]').forEach((link) => {
    link.addEventListener('click', () => {
      const form = document.getElementById('quoteForm');
      if (!form) return;
      prefillSku(form, link.dataset.quoteSku);
    });
  });
  forms.forEach((form) => {
    const trap = document.createElement("input");
    trap.type = "text";
    trap.name = "website";
    trap.tabIndex = -1;
    trap.autocomplete = "off";
    trap.setAttribute("aria-hidden", "true");
    trap.style.position = "absolute";
    trap.style.left = "-9999px";
    form.appendChild(trap);

    const startedAt = Date.now();
    let submissionId = createSubmissionId();
    const submitBtn = form.querySelector('button[type="submit"]');

    const params = new URLSearchParams(window.location.search);
    prefillSku(form, params.get("sku"));
    const prefillProduct = () => {
      if (params.get("sku")) return;
      const field = form.querySelector('[name="product"]');
      const product = (params.get("product") || "").trim().slice(0, 120);
      const kit = (params.get("kit") || "").trim().slice(0, 80);
      if (field?.tagName === "INPUT") field.value = product || (kit ? `Packaging kit: ${kit.replace(/-/g, " ")}` : "");
      else if (field && product) {
        const match = Array.from(field.options).find(option => option.value && option.value.toLowerCase().includes(product.toLowerCase()));
        if (match) field.value = match.value;
      }
    };
    prefillProduct();
    // Show guidance only for the selected catalogue item. Leave the buyer's message editable and untouched.
    if (form === contactSelection) {
      const field = form.elements.namedItem("product");
      const message = form.elements.namedItem("message");
      const tip = document.createElement("small");
      tip.id = "metal-quote-tip";
      tip.textContent = eventBowl
        ? "Please include the number of bowls, event date and delivery postcode. List any cups or accessories separately."
        : foilEnquiry
        ? (foilColor ? foilColor + " pan. " : "") + "Minimum order of 1 carton (2,500 sets). Each set includes one 200 ml foil pan and one clear PET lid. Include your carton quantity and delivery postcode."
        : metalSelection === "Metal tiramisu gift tin with custom printed sleeve"
          ? "We quote plain tins and printed paper sleeves separately. Direct printing on the tin is currently unavailable. Include your size, quantities by design, insert needs and delivery country."
          : metalSelection === "Rectangular aluminum foil tiramisu tray with clear lid"
            ? "Include the tray size, number of pan and lid sets and delivery country."
            : "Include your portion size, topping height, insert needs, set quantity and delivery country. For clasp tins, ask for a separate paper sleeve quote. Direct printing on the tin is currently unavailable.";
      message.before(tip);
      // Store original destinations after the site's standard CC is applied.
      // A change to the product restores the same links as an ordinary Contact visit.
      const links = [];
      for (const link of document.querySelectorAll('a[href^="mailto:"],a[href^="https://wa.me/8619032003411"]')) {
        const target = new URL(link.href);
        if (target.protocol === "mailto:" && target.pathname.toLowerCase() === PUBLIC_EMAIL) {
          if (target.searchParams.has("subject") || target.searchParams.has("body")) continue;
          target.searchParams.set("subject", "Quote request - " + metalSelection);
          target.searchParams.set("body", catalogueMessage);
          // Mail clients need percent-encoded spaces in subject and body.
          target.search = target.searchParams.toString().replaceAll("+", "%20");
        } else if (target.origin === "https://wa.me" && target.pathname === "/8619032003411") {
          target.searchParams.set("text", catalogueMessage);
        } else continue;
        links.push({ link, original: link.href, selected: target.href });
      }
      const refreshContact = () => {
        tip.hidden = field.value.trim() !== metalSelection;
        for (const { link, original, selected } of links) {
          link.href = tip.hidden ? original : selected;
        }
        if (tip.hidden) message.removeAttribute("aria-describedby");
        else message.setAttribute("aria-describedby", tip.id);
      };
      field.addEventListener("input", refreshContact);
      field.addEventListener("change", refreshContact);
      form.addEventListener("reset", () => queueMicrotask(refreshContact));
      window.addEventListener("pageshow", refreshContact);
      refreshContact();
    }
    let formStarted = false;
    form.addEventListener("input", () => {
      if (formStarted) return;
      formStarted = true;
      trackEvent("form_start", { form_id: form.id });
    });
    let validationReported = false;
    form.addEventListener("invalid", () => {
      if (validationReported) return;
      validationReported = true;
      trackEvent("form_error", { form_id: form.id, error_type: "validation" });
      setTimeout(() => { validationReported = false; }, 0);
    }, true);
    // Direct submission works on mobile without requiring a configured mail app.
    const emailButton = document.createElement("button");
    emailButton.type = "button";
    emailButton.className = "btn mobile-email-inquiry";
    emailButton.textContent = "Or use your email app";
    emailButton.style.cssText = "display:flex;width:100%;margin-top:12px;justify-content:center;white-space:normal";
    emailButton.addEventListener("click", () => {
      trackEvent("email_quote_open", { form_id: form.id });
      window.location.href = buildMobileMailto(buildPayload(form, startedAt, submissionId));
    });
    if (!form.hasAttribute("data-compact-inquiry")) form.appendChild(emailButton);

    form.addEventListener("submit", async function (e) {
      e.preventDefault();
      if (form.dataset.sending === 'true') return;
      const payload = buildPayload(form, startedAt, submissionId);

      if (!form.reportValidity()) return;
      form.dataset.sending = 'true';
      const activeButton = e.submitter || submitBtn;
      const submitButtons = Array.from(form.querySelectorAll('button[type="submit"]'));
      const originalLabel = activeButton ? activeButton.textContent : "";
      const previousMessage = form.querySelector(".form-status-message");
      if (previousMessage) previousMessage.remove();

      submitButtons.forEach((button) => { button.disabled = true; });
      if (activeButton) {
        activeButton.setAttribute("aria-busy", "true");
        activeButton.textContent = "Sending...";
      }

      try {
        const response = await fetch(FORM_ENDPOINT, {
          method: "POST",
          headers: { "Content-Type": "application/json", Accept: "application/json" },
          body: JSON.stringify(payload)
        });
        const result = await response.json().catch(() => ({}));
        if (!response.ok || result.ok !== true || !result.id) throw new Error(result.error || "Form submission failed");

        trackEvent("form_submit", {
          form_id: form.id || "wholesale-inquiry-form",
          form_name: form.getAttribute("name") || "Wholesale Inquiry Form",
          product_type: payload.product,
          market: payload.country,
          sku: String(payload.item_no).replace(/[^A-Z0-9-]/g, "").slice(0, 40)
        });
        trackEvent("rfq_success", { form_id: form.id, product_type: payload.product, market: payload.country, sku: String(payload.item_no).replace(/[^A-Z0-9-]/g, "").slice(0, 40) });

        showFormMessage(
          form,
          "success",
          "Thank you. Your enquiry has been sent successfully. We normally reply within one business day."
        );
        form.reset();
        formStarted = false;
        prefillSku(form, params.get("sku"));
        prefillProduct();
        submissionId = createSubmissionId();
      } catch (error) {
        trackEvent("form_error", { form_id: form.id, error_type: "delivery" });
        showFormMessage(
          form,
          "error",
          `We could not send your enquiry right now. Please try again or email ${PUBLIC_EMAIL}.`
        );
      } finally {
        delete form.dataset.sending;
        submitButtons.forEach((button) => { button.disabled = false; });
        if (activeButton) {
          activeButton.removeAttribute("aria-busy");
          activeButton.textContent = originalLabel;
        }
      }
    });
  });

  // Dynamic WhatsApp Form Inquiry Binding
  const waButtons = document.querySelectorAll("[data-wa-inquiry-btn]");
  waButtons.forEach((btn) => {
    btn.addEventListener("click", function (e) {
      e.preventDefault();
      const form = btn.closest("form");
      if (!form) return;

      const data = new FormData(form);
      const name = data.get("name") || "";
      const company = data.get("company") || "";
      const country = data.get("country") || "";
      const product = data.get("product") || "";
      const itemNo = data.get("item_no") || "";
      const checks = Array.from(form.querySelectorAll('input[type="checkbox"]:checked'))
        .map((i) => i.value)
        .join(", ") || "None";
      const application = data.get("application") || "";
      const logoFiles = data.get("logo_files") || "";
      const quantity = data.get("quantity") || "";
      const message = data.get("message") || "";

      const textMessage = `Hi, I would like to request a custom dessert packaging quote.
Name: ${name}
Company: ${company}
Country: ${country}
Product Interested In: ${product}
Item No.: ${itemNo}
Custom Options: ${checks}
Application Scene: ${application}
Logo File: ${logoFiles}
Estimated Quantity: ${quantity}
Message: ${message}`;

      trackEvent("whatsapp_inquiry_open", {
        form_id: form.id || "wholesale-inquiry-form-whatsapp",
        form_name: (form.getAttribute("name") || "Wholesale Inquiry Form") + " via WhatsApp"
      });
      const url = `https://wa.me/8619032003411?text=${encodeURIComponent(textMessage)}`;
      window.open(url, "_blank");
    });
  });

  // Global Event Listener for Clicks (WhatsApp, Request Quote, Size Chart, Email)
  document.addEventListener("click", function(e) {
    const target = e.target.closest("a, button");
    if (!target) return;

    const href = target.getAttribute("href") || "";
    const text = (target.innerText || target.textContent || "").trim();

    if (href.includes("wa.me")) {
      let locationName = "other";
      if (target.closest(".hero")) locationName = "hero";
      else if (target.classList.contains("wa-floating") || target.closest(".wa-floating")) locationName = "floating";
      else if (target.closest(".products-section") || target.closest("#sku-grid") || target.closest(".grid-3") || target.closest(".grid-4")) locationName = "core_offering_or_grid";
      else if (target.closest(".site-footer")) locationName = "footer";
      else if (target.closest(".contact-section") || target.closest(".split") || window.location.pathname.includes("contact")) locationName = "contact_page";
      else if (target.closest(".product-card") || target.closest(".card")) locationName = "sku_card";

      trackEvent("whatsapp_click", { link_url: href, button_location: locationName });
    }

    const matchTexts = ["Request Quote", "Request Box Quote", "Request Custom Quote", "Ask for Stencil Quote", "Request Quote & Sample"];
    if (matchTexts.some(t => text.includes(t))) {
      trackEvent("request_quote_click", { button_text: text });
    }

    if (href.includes("/clear-dessert-box-sizes") || text === "View Full Size Chart") {
      trackEvent("view_size_chart_click", { source_page: window.location.pathname });
    }

    if (href.startsWith("mailto:")) {
      const email = href.replace("mailto:", "").split("?")[0];
      trackEvent("email_click", { email_address: email });
    }
  });
});
