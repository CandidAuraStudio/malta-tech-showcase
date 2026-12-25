/* ==========================================================================
   Malta Local Web Tools Showcase v2.0 — Vanilla JS Application
   Zero dependencies • Installable PWA • EN/MT • Client Cloner • Offline-ready
   ========================================================================== */

(function () {
  "use strict";

  /* ------------------------------------------------------------------------
     1. Fallback Config (Mirrors ./config.json for zero-CORS file:// usage)
  ------------------------------------------------------------------------ */
  const DEFAULT_CONFIG = {
    businessName: "Malta Local Web Tools",
    defaultDemoShopName: "Sliema Cuts",
    tagline: "No monthly subscriptions. No expensive hardware. One-off setup.",
    accentColor: "#155eef",
    defaultTab: "queue",
    whatsappNumber: "+35699123456",
    currency: "€",
    locationLabel: "Malta",
    hero: {
      badge: "Malta Local Business Toolkit",
      headline: "Fast Web Tools & Tech Fixes for Local Businesses",
      subheadline: "No monthly subscriptions. No expensive hardware. One-off setup.",
      whatsappCta: "Message on WhatsApp",
      whatsappPrefill:
        "Hi! I just checked out the live web tools demo for {shopName} and I'd like to ask about a one-off setup for my business in Malta."
    },
    demoPresets: [
      "Sliema Cuts",
      "Gzira Tech Fix",
      "Valletta Spark Clean",
      "Msida Auto Care"
    ],
    bottomCta: {
      eyebrow: "Tech Fixer & Custom Builds",
      headline: "Have a broken website, messy booking system, or need a custom tool?",
      description: "Fast turnaround across Malta. Clear upfront pricing with zero monthly lock-in.",
      buttonText: "Send a Quick WhatsApp Message",
      whatsappPrefill:
        "Hi! I need help with a website fix or custom web tool for {shopName} in Malta. Can we chat?"
    },
    queueDemo: {
      averageMinutesPerCustomer: 12,
      initialNowServing: 11,
      initialNextTicketNumber: 14,
      initialWaitingTickets: [
        { number: 12, minutesAgo: 14 },
        { number: 13, minutesAgo: 6 }
      ]
    },
    quoteDemo: {
      services: [
        {
          id: "standard-clean",
          name: "Standard Clean",
          nameMt: "Tindif Standard",
          description: "Kitchen, bathroom, floors & surfaces",
          descriptionMt: "Kċina, kamra tal-banju, art u uċuħ",
          price: 45
        },
        {
          id: "deep-clean",
          name: "Deep Clean",
          nameMt: "Tindif Fil-Fond",
          description: "Full top-to-bottom detailing & descaling",
          descriptionMt: "Tindif sħiħ mill-qiegħ u tneħħija tal-ġir",
          price: 85
        },
        {
          id: "ac-servicing",
          name: "AC Servicing",
          nameMt: "Servizz tal-AC",
          description: "Filter wash, coil sanitize & gas check",
          descriptionMt: "Ħasil tal-filtri, sanitizzazzjoni u kontroll tal-gass",
          price: 50
        }
      ],
      sizes: [
        { id: "1-bed", label: "1-Bed / Small", labelMt: "Kamra 1 / Żgħir", price: 0 },
        { id: "2-bed", label: "2-Bed / Medium", labelMt: "2 Kmamar / Medju", price: 20 },
        { id: "3-bed", label: "3-Bed / Large", labelMt: "3 Kmamar / Kbir", price: 40 }
      ],
      addons: [
        { id: "balcony", label: "Balcony Wash", labelMt: "Ħasil tal-Gallarija", price: 15 },
        { id: "oven", label: "Oven Deep Clean", labelMt: "Tindif tal-Forn", price: 20 },
        { id: "express", label: "Same-Day Express", labelMt: "Servizz Fl-Istess Jum", price: 25 }
      ],
      areas: ["Sliema", "Gzira", "Msida", "St. Julian's", "Birkirkara", "Other"]
    },
    trackerDemo: {
      statuses: ["Received", "In Progress", "Ready for Pickup"],
      statusesMt: ["Riċevut", "Fi Progress", "Lest għall-Ġbir"],
      initialJobs: [
        {
          id: 104,
          customerName: "Luke Borg",
          item: "iPhone 15 Screen Repair",
          statusIndex: 2,
          price: 145,
          notes: "Original OLED fitted, True Tone calibrated, free tempered glass applied."
        },
        {
          id: 105,
          customerName: "Maria Camilleri",
          item: "MacBook Battery",
          statusIndex: 1,
          price: 110,
          notes: "Replacement battery installed. Running final charge-cycle diagnostics."
        },
        {
          id: 106,
          customerName: "Daniel Vella",
          item: "Brake Pad Replacement",
          statusIndex: 0,
          price: 95,
          notes: "Vehicle checked in. Front ceramic pads ready for afternoon bay slot."
        }
      ]
    }
  };

  /* ------------------------------------------------------------------------
     2. English / Maltese (EN | MT) Translation Dictionary
  ------------------------------------------------------------------------ */
  const I18N = {
    en: {
      skipToMain: "Skip to main content",
      brandLocationSuffix: "Live Mobile Showcase",
      customizerLabel: "Customize Demo Name",
      customizerPlaceholder: "e.g. Sliema Cuts or Gzira Tech Fix",
      customizerHint: "Type any shop name to instantly rebrand all 3 live demos below.",
      installApp: "Install App",
      installTipTitle: "Add to Home Screen",
      installTipText:
        'On iPhone/iPad Safari, tap Share and select "Add to Home Screen". On Chrome/Android, tap the browser menu and select "Install App".',
      heroBadge: "Malta Local Business Toolkit",
      heroHeadline: "Fast Web Tools & Tech Fixes for Local Businesses",
      heroSubheadline: "No monthly subscriptions. No expensive hardware. One-off setup.",
      heroWhatsappCta: "Message on WhatsApp",
      demosHeading: "Interactive Live Demos",
      demosSubtitle: "Tap any tool below — every button works live right on your phone.",
      tabQueue: "Walk-In Queue",
      tabQuote: "Instant Quote",
      tabTracker: "Job Tracker",
      queueKicker: "Barbers • Salons • Clinics",
      queueTitleSub: "Walk-In Queue",
      showCounterQr: "Show Counter QR",
      customerView: "Customer View",
      staffView: "Staff View",
      nowServing: "Now Serving",
      waiting: "Waiting",
      estWait: "Est. Wait",
      noWait: "No wait",
      queueHelper:
        "Skip hovering by the door. Grab a digital ticket and see live progress on your phone.",
      takeTicket: "Take a Ticket",
      yourTicket: "Your Ticket",
      peopleAhead: "People Ahead of You",
      yourEstWait: "Your Est. Wait",
      leaveQueue: "Leave Queue",
      takeAnother: "Take Another Ticket",
      ticketsWaiting: "Tickets Waiting",
      callNextBtn: "Call Next Customer (#{num})",
      queueEmptyBtn: "Queue Empty",
      addWalkIn: "+ Add Walk-In",
      resetQueue: "Reset Queue",
      waitingList: "Waiting List",
      tapToSkip: "Tap × to skip",
      queueEmptyState: "No customers currently waiting. Ready for walk-ins.",
      statusYourTurn: "It's Your Turn!",
      statusYouNext: "You're Next!",
      statusInQueue: "In Queue",
      statusCompleted: "Completed",
      waitNow: "Now",
      waitDone: "Done",
      msgYourTurn: "Please head to the counter at {shop} now.",
      msgYouNext: "You're next in line at {shop} — stay close.",
      msgAheadOne: "1 person is ahead of you. Switch to Staff View to call tickets live.",
      msgAheadMany: "{count} people are ahead of you. Switch to Staff View to call tickets live.",
      msgCompleted: "Ticket #{num} has already been served or cleared.",
      upNextLabel: "Up next",
      inLineLabel: "#{pos} in line",
      yourPhoneTag: "Your Phone",
      justNow: "just now",
      minsAgo: "{m}m ago",
      quoteKicker: "Cleaners • AC Techs • Car Detailers • Handymen",
      quoteTitleSub: "Instant Quote Calculator",
      stepService: "Choose Service",
      stepSize: "Property / Size",
      stepAddons: "Add-Ons",
      optionalTag: "(Optional)",
      stepArea: "Your Area in Malta",
      estimatedTotal: "Estimated Total",
      includedLabel: "Included",
      sizePrefix: "Size",
      addonPrefix: "Add-on",
      areaLabel: "Area",
      areaOther: "Other",
      bookPriceWhatsapp: "Book This Price on WhatsApp",
      trackerKicker: "Phone Repairs • Mechanics • Tailors",
      trackerTitleSub: "Job Status Tracker",
      customerLookup: "Customer Lookup",
      shopAdmin: "Shop Admin",
      enterTicketNumber: "Enter Ticket Number",
      checkStatus: "Check Status",
      quickSampleTickets: "Quick sample tickets:",
      jobNotFound: "No job found for that ticket number. Try one of the sample tickets above.",
      ticketPrefix: "TICKET #{id}",
      customerPrefix: "Customer",
      technicianNotes: "Technician Notes",
      defaultNotes: "Checked in and queued for workshop inspection.",
      msgShopWhatsapp: "Message {shop} on WhatsApp",
      addNewJob: "Add New Job",
      customerName: "Customer Name",
      itemRepair: "Item / Repair",
      estimatedCost: "Estimated Cost",
      shopNotes: "Shop Notes",
      addJobTicket: "+ Add Job Ticket",
      activeShopJobs: "Active Shop Jobs",
      resetSamples: "Reset Samples",
      startWorkBtn: "Start Work →",
      markReadyBtn: "Mark Ready for Pickup ✓",
      resetReceivedBtn: "Reset to Received ↺",
      sendPickupAlertBtn: "Send WhatsApp Pickup Alert",
      bottomEyebrow: "Tech Fixer & Custom Builds",
      bottomHeadline: "Have a broken website, messy booking system, or need a custom tool?",
      bottomDescription:
        "Fast turnaround across Malta. Clear upfront pricing with zero monthly lock-in.",
      bottomButtonText: "Send a Quick WhatsApp Message",
      footerSuffix: "Built for local businesses in",
      setupNewClient: "Setup New Client",
      resetAllData: "Reset All Demo Data",
      qrDialogTitle: "A4 Counter Check-In Poster",
      qrPosterKicker: "LIVE WALK-IN QUEUE • NO APP NEEDED",
      qrPosterHeading: "Scan to Join the Walk-In Queue",
      qrStep1Title: "Open Camera",
      qrStep1Desc: "Point your phone camera at the QR code.",
      qrStep2Title: "Tap the Link",
      qrStep2Desc: "Opens instantly in your browser — no download.",
      qrStep3Title: "Take a Ticket",
      qrStep3Desc: "Track your live spot & wait time on your phone.",
      printQrBtn: "Print A4 Counter Poster",
      clonerTitle: "Setup New Client",
      clonerSubtitle:
        "Customize branding & pricing, preview live, or export config.json for a new repo.",
      clonerBusinessName: "Business Name",
      clonerTagline: "Tagline",
      clonerWhatsapp: "WhatsApp Number",
      clonerDefaultTab: "Default Demo Tab",
      clonerAccentColor: "Accent Color",
      clonerServicesLegend: "Quote Calculator Services & Prices",
      clonerAddService: "+ Add Service",
      clonerApplyBtn: "Apply Live Preview",
      clonerDownloadBtn: "Download config.json",
      clonerServiceNamePh: "Service name",
      clonerServiceDescPh: "Short description (optional)",
      clonerAppliedToast: "Live preview updated for {shop}",
      clonerDownloadedToast: "Downloaded config.json for {shop}",
      langSwitchedToast: "Language switched to English"
    },
    mt: {
      skipToMain: "Aqbeż għall-kontenut prinċipali",
      brandLocationSuffix: "Vetrina Ħajja",
      customizerLabel: "Ippersonalizza l-Isem tad-Demo",
      customizerPlaceholder: "eż. Sliema Cuts jew Gzira Tech Fix",
      customizerHint: "Ikteb isem ta' ħanut biex taġġorna t-3 demos ħajjin hawn taħt mill-ewwel.",
      installApp: "Installa l-App",
      installTipTitle: "Żid fuq il-Home Screen",
      installTipText:
        'Fuq iPhone/iPad Safari, agħfas Share u agħżel "Add to Home Screen". Fuq Chrome/Android, agħfas il-menu u agħżel "Install App".',
      heroBadge: "Għodda għal Negozji f'Malta",
      heroHeadline: "Għodda tal-Web Mgħaġġla u Soluzzjonijiet Tech għal Negozji Lokali",
      heroSubheadline: "Mingħajr abbonament fix-xahar. Mingħajr tagħmir għali. Ħlas darba biss.",
      heroWhatsappCta: "Ibgħat fuq WhatsApp",
      demosHeading: "Demos Interattivi Ħajjin",
      demosSubtitle:
        "Agħfas kwalunkwe għodda hawn taħt — kull buttuna taħdem live fuq il-mowbajl tiegħek.",
      tabQueue: "Kju Live",
      tabQuote: "Kwotazzjoni",
      tabTracker: "Stat tax-Xogħol",
      queueKicker: "Barbiera • Salons • Kliniċi",
      queueTitleSub: "Kju tal-Klijenti",
      showCounterQr: "Uri l-QR tal-Bank",
      customerView: "Klijent",
      staffView: "Istaff",
      nowServing: "Issa Qed Jinqeda",
      waiting: "Jistennew",
      estWait: "Stennija Stmata",
      noWait: "Ebda stennija",
      queueHelper:
        "Toqgħodx tistenna ħdejn il-bieb. Ħu biljett diġitali u segwi l-kju live mill-mowbajl.",
      takeTicket: "Ħu Biljett",
      yourTicket: "Il-Biljett Tiegħek",
      peopleAhead: "Nies Quddiemek",
      yourEstWait: "Stennija Tiegħek",
      leaveQueue: "Oħroġ mill-Kju",
      takeAnother: "Ħu Biljett Ieħor",
      ticketsWaiting: "Biljetti Jistennew",
      callNextBtn: "Sejjaħ li Jmiss (#{num})",
      queueEmptyBtn: "Il-Kju Huwa Voħt",
      addWalkIn: "+ Żid Walk-In",
      resetQueue: "Irrisettja l-Kju",
      waitingList: "Lista ta' Stennija",
      tapToSkip: "Agħfas × biex tneħħi",
      queueEmptyState: "Ebda klijent fil-kju bħalissa. Lest għal walk-ins.",
      statusYourTurn: "Imissek Issa!",
      statusYouNext: "Int li Jmiss!",
      statusInQueue: "Fil-Kju",
      statusCompleted: "Lest",
      waitNow: "Issa",
      waitDone: "Lest",
      msgYourTurn: "Jekk jogħġbok mur ħdejn il-bank ta' {shop} issa.",
      msgYouNext: "Int li jmiss fil-kju għand {shop} — żomm viċin.",
      msgAheadOne: "Hemm persuna waħda quddiemek. Ibdel għal Istaff biex issejjaħ il-biljetti live.",
      msgAheadMany: "Hemm {count} persuni quddiemek. Ibdel għal Istaff biex issejjaħ il-biljetti live.",
      msgCompleted: "Biljett #{num} diġà nqeda jew tneħħa.",
      upNextLabel: "Li jmiss",
      inLineLabel: "#{pos} fil-kju",
      yourPhoneTag: "Il-Mowbajl Tiegħek",
      justNow: "issa stess",
      minsAgo: "{m} min ilu",
      quoteKicker: "Tindif • AC Techs • Car Detailers • Handymen",
      quoteTitleSub: "Kalkulatur tal-Prezz",
      stepService: "Agħżel Servizz",
      stepSize: "Daqs tal-Proprjetà",
      stepAddons: "Żidiet",
      optionalTag: "(Mhux obbligatorju)",
      stepArea: "Lokalità f'Malta",
      estimatedTotal: "Total Stmat",
      includedLabel: "Inkluż",
      sizePrefix: "Daqs",
      addonPrefix: "Żieda",
      areaLabel: "Lokalità",
      areaOther: "Oħra",
      bookPriceWhatsapp: "Ibbukkja dan il-Prezz fuq WhatsApp",
      trackerKicker: "Tiswija Mowbajls • Mekkaniks • Ħajjata",
      trackerTitleSub: "Stat tat-Tiswija",
      customerLookup: "Fittex Biljett",
      shopAdmin: "Amministrazzjoni",
      enterTicketNumber: "Daħħal in-Numru tal-Biljett",
      checkStatus: "Iċċekkja",
      quickSampleTickets: "Biljetti ta' eżempju:",
      jobNotFound: "Ma nstab ebda xogħol għal dan in-numru. Ipprova wieħed mill-biljetti hawn fuq.",
      ticketPrefix: "BILJETT #{id}",
      customerPrefix: "Klijent",
      technicianNotes: "Noti tat-Tekniku",
      defaultNotes: "Irreġistrat u lest għall-ispezzjoni.",
      msgShopWhatsapp: "Ibgħat messaġġ lil {shop} fuq WhatsApp",
      addNewJob: "Żid Xogħol Ġdid",
      customerName: "Isem il-Klijent",
      itemRepair: "Oġġett / Tiswija",
      estimatedCost: "Prezz Stmat",
      shopNotes: "Noti tal-Ħanut",
      addJobTicket: "+ Żid Biljett tax-Xogħol",
      activeShopJobs: "Xogħlijiet Attivi",
      resetSamples: "Irrisettja",
      startWorkBtn: "Ibda x-Xogħol →",
      markReadyBtn: "Lest għall-Ġbir ✓",
      resetReceivedBtn: "Irrisettja għal Riċevut ↺",
      sendPickupAlertBtn: "Ibgħat Avviż WhatsApp",
      bottomEyebrow: "Soluzzjonijiet Tech & Għodda Apposta",
      bottomHeadline:
        "Għandek websajt miksura, sistema tal-bookings imħawda, jew għandek bżonn għodda apposta?",
      bottomDescription:
        "Servizz mgħaġġel madwar Malta kollha. Prezz ċar mill-bidu mingħajr ħlas fix-xahar.",
      bottomButtonText: "Ibgħat Messaġġ fuq WhatsApp",
      footerSuffix: "Mibni għal negozji lokali f'",
      setupNewClient: "Issettja Klijent Ġdid",
      resetAllData: "Irrisettja d-Data",
      qrDialogTitle: "Poster A4 tal-Kju (QR)",
      qrPosterKicker: "KJU LIVE • EBDA APP MEĦTIEĠA",
      qrPosterHeading: "Skennja biex Tidħol fil-Kju Live",
      qrStep1Title: "Iftaħ il-Kamera",
      qrStep1Desc: "Ipponta l-kamera tal-mowbajl lejn il-kodiċi QR.",
      qrStep2Title: "Agħfas il-Link",
      qrStep2Desc: "Tiftaħ mill-ewwel fil-browser — ebda download.",
      qrStep3Title: "Ħu Biljett",
      qrStep3Desc: "Segwi postok u l-ħin ta' stennija live fuq il-mowbajl.",
      printQrBtn: "Ipprintja Poster A4",
      clonerTitle: "Issettja Klijent Ġdid",
      clonerSubtitle:
        "Ippersonalizza l-isem u l-prezzijiet, ara preview live, jew niżżel config.json.",
      clonerBusinessName: "Isem tan-Negozju",
      clonerTagline: "Slogan / Deskrizzjoni",
      clonerWhatsapp: "Numru ta' WhatsApp",
      clonerDefaultTab: "Tab Prinċipali",
      clonerAccentColor: "Kulur Prinċipali",
      clonerServicesLegend: "Servizzi u Prezzijiet tal-Kwotazzjoni",
      clonerAddService: "+ Żid Servizz",
      clonerApplyBtn: "Applika Live Preview",
      clonerDownloadBtn: "Niżżel config.json",
      clonerServiceNamePh: "Isem tas-servizz",
      clonerServiceDescPh: "Deskrizzjoni qasira (mhux obbligatorja)",
      clonerAppliedToast: "Live preview aġġornat għal {shop}",
      clonerDownloadedToast: "Niżżilt config.json għal {shop}",
      langSwitchedToast: "Il-lingwa nbidlet għall-Malti"
    }
  };

  const STORAGE_KEYS = {
    scheme: "color-scheme",
    lang: "mlwt_v2_lang",
    customConfig: "mlwt_v2_custom_config",
    shopName: "mlwt_v1_shop_name",
    activeTab: "mlwt_v1_active_tab",
    queue: "mlwt_v1_queue_state",
    quote: "mlwt_v1_quote_state",
    jobs: "mlwt_v1_jobs_state"
  };

  /* ------------------------------------------------------------------------
     3. Safe Storage, Color Math & Utility Helpers
  ------------------------------------------------------------------------ */
  const storage = {
    getRaw(key) {
      try {
        return window.localStorage.getItem(key);
      } catch (_) {
        return null;
      }
    },
    setRaw(key, value) {
      try {
        window.localStorage.setItem(key, value);
      } catch (_) {}
    },
    remove(key) {
      try {
        window.localStorage.removeItem(key);
      } catch (_) {}
    },
    getJson(key, fallback) {
      const raw = this.getRaw(key);
      if (!raw) return fallback;
      try {
        return JSON.parse(raw);
      } catch (_) {
        return fallback;
      }
    },
    setJson(key, data) {
      this.setRaw(key, JSON.stringify(data));
    }
  };

  function deepMerge(base, override) {
    if (!override || typeof override !== "object" || Array.isArray(override)) {
      return base;
    }
    const result = Object.assign({}, base);
    Object.keys(override).forEach((key) => {
      const val = override[key];
      if (
        val &&
        typeof val === "object" &&
        !Array.isArray(val) &&
        base[key] &&
        typeof base[key] === "object" &&
        !Array.isArray(base[key])
      ) {
        result[key] = deepMerge(base[key], val);
      } else if (val !== undefined) {
        result[key] = val;
      }
    });
    return result;
  }

  function sanitizePhone(phone) {
    return String(phone || "").replace(/[^\d]/g, "");
  }

  function formatDisplayPhone(phone) {
    const digits = sanitizePhone(phone);
    if (!digits) return "+356 ";
    return "+" + digits;
  }

  function buildWhatsAppUrl(phone, message) {
    const cleanPhone = sanitizePhone(phone);
    return "https://wa.me/" + cleanPhone + "?text=" + encodeURIComponent(message);
  }

  function formatMoney(amount) {
    return state.config.currency + Math.round(Number(amount) || 0);
  }

  function t(key, vars) {
    const dict = I18N[state.lang] || I18N.en;
    let str = dict[key] !== undefined ? dict[key] : I18N.en[key] || key;
    if (vars) {
      Object.keys(vars).forEach((k) => {
        str = str.replace(new RegExp("\\{" + k + "\\}", "g"), String(vars[k]));
      });
    }
    return str;
  }

  function formatMinutesAgo(timestamp) {
    const mins = Math.max(0, Math.round((Date.now() - timestamp) / 60000));
    if (mins < 1) return t("justNow");
    return t("minsAgo", { m: mins });
  }

  function createEl(tag, className, text) {
    const el = document.createElement(tag);
    if (className) el.className = className;
    if (text !== undefined && text !== null) el.textContent = String(text);
    return el;
  }

  function slugify(str, fallback) {
    const slug = String(str || "")
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/^-|-$/g, "");
    return slug || fallback;
  }

  /* Dynamic Accent Color & WCAG Contrast Calculation */
  function parseHex(hex) {
    const clean = String(hex || "").trim().replace(/^#/, "");
    if (!/^[0-9a-fA-F]{6}$/.test(clean)) return { r: 21, g: 94, b: 239 };
    return {
      r: parseInt(clean.slice(0, 2), 16),
      g: parseInt(clean.slice(2, 4), 16),
      b: parseInt(clean.slice(4, 6), 16)
    };
  }

  function toHex(r, g, b) {
    const clamp = (n) => Math.max(0, Math.min(255, Math.round(n)));
    return (
      "#" +
      [clamp(r), clamp(g), clamp(b)]
        .map((v) => v.toString(16).padStart(2, "0"))
        .join("")
    );
  }

  function relativeLuminance(rgb) {
    const lin = [rgb.r, rgb.g, rgb.b].map((v) => {
      const s = v / 255;
      return s <= 0.03928 ? s / 12.92 : Math.pow((s + 0.055) / 1.055, 2.4);
    });
    return 0.2126 * lin[0] + 0.7152 * lin[1] + 0.0722 * lin[2];
  }

  function mixRgb(rgb, target, amount) {
    return {
      r: rgb.r + (target.r - rgb.r) * amount,
      g: rgb.g + (target.g - rgb.g) * amount,
      b: rgb.b + (target.b - rgb.b) * amount
    };
  }

  function applyAccentColor(hexColor) {
    const safeHex = /^#[0-9a-fA-F]{6}$/.test(String(hexColor || "").trim())
      ? String(hexColor).trim().toLowerCase()
      : "#155eef";

    const rgb = parseHex(safeHex);
    const lum = relativeLuminance(rgb);
    const lightInk = lum > 0.17913 ? "#061329" : "#ffffff";

    const lightHoverRgb = mixRgb(rgb, { r: 0, g: 0, b: 0 }, 0.16);
    const lightSoftRgb = mixRgb(rgb, { r: 255, g: 255, b: 255 }, 0.89);

    // Ensure dark-mode accent stays luminous on deep slate canvas
    const darkRgb = lum < 0.22 ? mixRgb(rgb, { r: 255, g: 255, b: 255 }, 0.28) : rgb;
    const darkLum = relativeLuminance(darkRgb);
    const darkInk = darkLum > 0.17913 ? "#061329" : "#ffffff";
    const darkHoverRgb = mixRgb(darkRgb, { r: 255, g: 255, b: 255 }, 0.12);

    const root = document.documentElement.style;
    root.setProperty("--brand-light", safeHex);
    root.setProperty("--brand-hover-light", toHex(lightHoverRgb.r, lightHoverRgb.g, lightHoverRgb.b));
    root.setProperty("--brand-soft-light", toHex(lightSoftRgb.r, lightSoftRgb.g, lightSoftRgb.b));
    root.setProperty("--brand-ink-light", lightInk);

    root.setProperty("--brand-dark", toHex(darkRgb.r, darkRgb.g, darkRgb.b));
    root.setProperty("--brand-hover-dark", toHex(darkHoverRgb.r, darkHoverRgb.g, darkHoverRgb.b));
    root.setProperty(
      "--brand-soft-dark",
      "rgba(" + Math.round(darkRgb.r) + ", " + Math.round(darkRgb.g) + ", " + Math.round(darkRgb.b) + ", 0.18)"
    );
    root.setProperty("--brand-ink-dark", darkInk);

    const themeMeta = document.querySelector('meta[name="theme-color"]');
    if (themeMeta) themeMeta.content = safeHex;
  }

  let toastTimer = null;
  function notify(message) {
    const toast = document.getElementById("toast");
    const sr = document.getElementById("sr-announcer");
    if (sr) {
      sr.textContent = "";
      window.setTimeout(() => {
        sr.textContent = message;
      }, 30);
    }
    if (toast) {
      toast.textContent = message;
      toast.classList.add("toast--visible");
      window.clearTimeout(toastTimer);
      toastTimer = window.setTimeout(() => {
        toast.classList.remove("toast--visible");
      }, 2400);
    }
  }

  /* ------------------------------------------------------------------------
     4. Pure Vanilla JS ISO/IEC 18004 QR Code Generator (Level M, V1-V10)
  ------------------------------------------------------------------------ */
  const QRCodeSVG = (function () {
    const EXP = new Uint8Array(512);
    const LOG = new Uint8Array(256);
    (function initGF() {
      let x = 1;
      for (let i = 0; i < 255; i++) {
        EXP[i] = x;
        LOG[x] = i;
        x <<= 1;
        if (x & 0x100) x ^= 0x11d;
      }
      for (let i = 255; i < 512; i++) EXP[i] = EXP[i - 255];
    })();

    function gfMul(a, b) {
      if (a === 0 || b === 0) return 0;
      return EXP[LOG[a] + LOG[b]];
    }

    function rsGenerator(degree) {
      let poly = [1];
      for (let i = 0; i < degree; i++) {
        const next = new Array(poly.length + 1).fill(0);
        const factor = EXP[i];
        for (let j = 0; j < poly.length; j++) {
          next[j] ^= poly[j];
          next[j + 1] ^= gfMul(poly[j], factor);
        }
        poly = next;
      }
      return poly;
    }

    function rsCompute(data, ecCount) {
      const gen = rsGenerator(ecCount);
      const rem = new Uint8Array(ecCount);
      for (let i = 0; i < data.length; i++) {
        const factor = data[i] ^ rem[0];
        for (let j = 0; j < ecCount - 1; j++) rem[j] = rem[j + 1];
        rem[ecCount - 1] = 0;
        if (factor !== 0) {
          for (let j = 0; j < ecCount; j++) {
            rem[j] ^= gfMul(gen[j + 1], factor);
          }
        }
      }
      return rem;
    }

    const SPECS = [
      null,
      [1, 10, 1, 16, 0, 0, []],
      [2, 16, 1, 28, 0, 0, [6, 18]],
      [3, 26, 1, 44, 0, 0, [6, 22]],
      [4, 18, 2, 32, 0, 0, [6, 26]],
      [5, 24, 2, 43, 0, 0, [6, 30]],
      [6, 16, 4, 27, 0, 0, [6, 34]],
      [7, 18, 4, 31, 0, 0, [6, 22, 38]],
      [8, 22, 2, 38, 2, 39, [6, 24, 42]],
      [9, 22, 3, 36, 2, 37, [6, 26, 46]],
      [10, 26, 4, 43, 1, 44, [6, 28, 50]]
    ];

    function utf8Bytes(str) {
      if (typeof TextEncoder !== "undefined") {
        return new TextEncoder().encode(str);
      }
      const bytes = [];
      for (let i = 0; i < str.length; i++) {
        const c = str.charCodeAt(i);
        if (c < 0x80) bytes.push(c);
        else if (c < 0x800) bytes.push(0xc0 | (c >> 6), 0x80 | (c & 0x3f));
        else bytes.push(0xe0 | (c >> 12), 0x80 | ((c >> 6) & 0x3f), 0x80 | (c & 0x3f));
      }
      return new Uint8Array(bytes);
    }

    function pickVersion(byteLen) {
      for (let v = 1; v <= 10; v++) {
        const s = SPECS[v];
        const totalData = s[2] * s[3] + s[4] * s[5];
        const countBits = v < 10 ? 8 : 16;
        if (4 + countBits + byteLen * 8 <= totalData * 8) return v;
      }
      return 10;
    }

    function buildCodewords(bytes, version) {
      const s = SPECS[version];
      const ecPerBlock = s[1];
      const g1Blocks = s[2];
      const g1Data = s[3];
      const g2Blocks = s[4];
      const g2Data = s[5];
      const totalData = g1Blocks * g1Data + g2Blocks * g2Data;
      const countBits = version < 10 ? 8 : 16;
      const maxBytes = Math.floor((totalData * 8 - 4 - countBits) / 8);
      const payload = bytes.length > maxBytes ? bytes.slice(0, maxBytes) : bytes;

      const bits = [];
      function pushBits(val, len) {
        for (let i = len - 1; i >= 0; i--) bits.push((val >>> i) & 1);
      }

      pushBits(0x4, 4);
      pushBits(payload.length, countBits);
      for (let i = 0; i < payload.length; i++) pushBits(payload[i], 8);

      const capacityBits = totalData * 8;
      pushBits(0, Math.min(4, capacityBits - bits.length));
      while (bits.length % 8 !== 0) bits.push(0);

      const dataCW = new Uint8Array(totalData);
      const byteCount = bits.length / 8;
      for (let i = 0; i < byteCount; i++) {
        let b = 0;
        for (let j = 0; j < 8; j++) b = (b << 1) | bits[i * 8 + j];
        dataCW[i] = b;
      }
      const padBytes = [0xec, 0x11];
      for (let i = byteCount; i < totalData; i++) {
        dataCW[i] = padBytes[(i - byteCount) % 2];
      }

      const dataBlocks = [];
      const ecBlocks = [];
      let offset = 0;
      for (let i = 0; i < g1Blocks; i++) {
        const blk = dataCW.slice(offset, offset + g1Data);
        offset += g1Data;
        dataBlocks.push(blk);
        ecBlocks.push(rsCompute(blk, ecPerBlock));
      }
      for (let i = 0; i < g2Blocks; i++) {
        const blk = dataCW.slice(offset, offset + g2Data);
        offset += g2Data;
        dataBlocks.push(blk);
        ecBlocks.push(rsCompute(blk, ecPerBlock));
      }

      const interleaved = [];
      const maxDataLen = Math.max(g1Data, g2Data);
      for (let i = 0; i < maxDataLen; i++) {
        for (let b = 0; b < dataBlocks.length; b++) {
          if (i < dataBlocks[b].length) interleaved.push(dataBlocks[b][i]);
        }
      }
      for (let i = 0; i < ecPerBlock; i++) {
        for (let b = 0; b < ecBlocks.length; b++) {
          interleaved.push(ecBlocks[b][i]);
        }
      }
      return interleaved;
    }

    function formatBitsForMask(mask) {
      const data = mask & 0x7;
      let rem = data << 10;
      const gen = 0x537;
      for (let i = 14; i >= 10; i--) {
        if ((rem >>> i) & 1) rem ^= gen << (i - 10);
      }
      return ((data << 10) | rem) ^ 0x5412;
    }

    function versionBits(version) {
      let rem = version << 12;
      const gen = 0x1f25;
      for (let i = 17; i >= 12; i--) {
        if ((rem >>> i) & 1) rem ^= gen << (i - 12);
      }
      return (version << 12) | rem;
    }

    function maskBit(mask, r, c) {
      switch (mask) {
        case 0: return (r + c) % 2 === 0;
        case 1: return r % 2 === 0;
        case 2: return c % 3 === 0;
        case 3: return (r + c) % 3 === 0;
        case 4: return (Math.floor(r / 2) + Math.floor(c / 3)) % 2 === 0;
        case 5: return ((r * c) % 2) + ((r * c) % 3) === 0;
        case 6: return (((r * c) % 2) + ((r * c) % 3)) % 2 === 0;
        case 7: return (((r + c) % 2) + ((r * c) % 3)) % 2 === 0;
        default: return false;
      }
    }

    function scoreMatrix(grid, size) {
      let penalty = 0;
      let darkCount = 0;

      for (let r = 0; r < size; r++) {
        let runColor = grid[r][0];
        let runLen = 1;
        for (let c = 1; c < size; c++) {
          if (grid[r][c] === runColor) runLen++;
          else {
            if (runLen >= 5) penalty += 3 + (runLen - 5);
            runColor = grid[r][c];
            runLen = 1;
          }
        }
        if (runLen >= 5) penalty += 3 + (runLen - 5);
      }

      for (let c = 0; c < size; c++) {
        let runColor = grid[0][c];
        let runLen = 1;
        for (let r = 1; r < size; r++) {
          if (grid[r][c] === runColor) runLen++;
          else {
            if (runLen >= 5) penalty += 3 + (runLen - 5);
            runColor = grid[r][c];
            runLen = 1;
          }
        }
        if (runLen >= 5) penalty += 3 + (runLen - 5);
      }

      for (let r = 0; r < size; r++) {
        for (let c = 0; c < size; c++) {
          if (grid[r][c]) darkCount++;
          if (
            r < size - 1 &&
            c < size - 1 &&
            grid[r][c] === grid[r][c + 1] &&
            grid[r][c] === grid[r + 1][c] &&
            grid[r][c] === grid[r + 1][c + 1]
          ) {
            penalty += 3;
          }
        }
      }

      const p1 = [1, 0, 1, 1, 1, 0, 1, 0, 0, 0, 0];
      const p2 = [0, 0, 0, 0, 1, 0, 1, 1, 1, 0, 1];
      for (let r = 0; r < size; r++) {
        for (let c = 0; c <= size - 11; c++) {
          let m1 = true;
          let m2 = true;
          for (let k = 0; k < 11; k++) {
            if (grid[r][c + k] !== p1[k]) m1 = false;
            if (grid[r][c + k] !== p2[k]) m2 = false;
          }
          if (m1 || m2) penalty += 40;
        }
      }
      for (let c = 0; c < size; c++) {
        for (let r = 0; r <= size - 11; r++) {
          let m1 = true;
          let m2 = true;
          for (let k = 0; k < 11; k++) {
            if (grid[r + k][c] !== p1[k]) m1 = false;
            if (grid[r + k][c] !== p2[k]) m2 = false;
          }
          if (m1 || m2) penalty += 40;
        }
      }

      const pct = (darkCount * 100) / (size * size);
      const prev5 = Math.floor(pct / 5) * 5;
      const next5 = prev5 + 5;
      const k = Math.min(Math.abs(prev5 - 50) / 5, Math.abs(next5 - 50) / 5);
      penalty += k * 10;
      return penalty;
    }

    function encodeMatrix(text) {
      const bytes = utf8Bytes(text);
      const version = pickVersion(bytes.length);
      const size = version * 4 + 17;
      const codewords = buildCodewords(bytes, version);

      const base = Array.from({ length: size }, () => new Uint8Array(size));
      const isFunc = Array.from({ length: size }, () => new Uint8Array(size));

      function setFunc(r, c, dark) {
        if (r >= 0 && r < size && c >= 0 && c < size) {
          base[r][c] = dark ? 1 : 0;
          isFunc[r][c] = 1;
        }
      }

      function drawFinder(top, left) {
        for (let dr = -1; dr <= 7; dr++) {
          for (let dc = -1; dc <= 7; dc++) {
            const r = top + dr;
            const c = left + dc;
            if (r < 0 || r >= size || c < 0 || c >= size) continue;
            const inOuter = dr >= 0 && dr <= 6 && dc >= 0 && dc <= 6;
            const onBorder = dr === 0 || dr === 6 || dc === 0 || dc === 6;
            const inCenter = dr >= 2 && dr <= 4 && dc >= 2 && dc <= 4;
            setFunc(r, c, inOuter && (onBorder || inCenter));
          }
        }
      }
      drawFinder(0, 0);
      drawFinder(0, size - 7);
      drawFinder(size - 7, 0);

      const centers = SPECS[version][6];
      for (let i = 0; i < centers.length; i++) {
        for (let j = 0; j < centers.length; j++) {
          const cr = centers[i];
          const cc = centers[j];
          if (isFunc[cr][cc]) continue;
          for (let dr = -2; dr <= 2; dr++) {
            for (let dc = -2; dc <= 2; dc++) {
              setFunc(cr + dr, cc + dc, Math.max(Math.abs(dr), Math.abs(dc)) !== 1);
            }
          }
        }
      }

      for (let i = 8; i < size - 8; i++) {
        if (!isFunc[6][i]) setFunc(6, i, i % 2 === 0);
        if (!isFunc[i][6]) setFunc(i, 6, i % 2 === 0);
      }

      for (let i = 0; i <= 8; i++) {
        if (!isFunc[8][i]) setFunc(8, i, false);
        if (!isFunc[i][8]) setFunc(i, 8, false);
      }
      for (let i = 0; i < 8; i++) {
        setFunc(8, size - 1 - i, false);
        setFunc(size - 1 - i, 8, false);
      }
      setFunc(size - 8, 8, true);

      if (version >= 7) {
        const vBits = versionBits(version);
        for (let i = 0; i < 18; i++) {
          const bit = ((vBits >>> i) & 1) === 1;
          const a = Math.floor(i / 3);
          const b = size - 11 + (i % 3);
          setFunc(a, b, bit);
          setFunc(b, a, bit);
        }
      }

      let bitIdx = 0;
      const totalBits = codewords.length * 8;
      let upward = true;
      for (let right = size - 1; right >= 1; right -= 2) {
        if (right === 6) right = 5;
        for (let step = 0; step < size; step++) {
          const r = upward ? size - 1 - step : step;
          for (let dx = 0; dx < 2; dx++) {
            const c = right - dx;
            if (!isFunc[r][c]) {
              let bit = 0;
              if (bitIdx < totalBits) {
                bit = (codewords[bitIdx >>> 3] >>> (7 - (bitIdx & 7))) & 1;
                bitIdx++;
              }
              base[r][c] = bit;
            }
          }
        }
        upward = !upward;
      }

      function applyFormat(grid, mask) {
        const fmt = formatBitsForMask(mask);
        const b = (k) => (fmt >>> k) & 1;
        const tlRowCols = [0, 1, 2, 3, 4, 5, 7, 8];
        for (let i = 0; i < 8; i++) grid[8][tlRowCols[i]] = b(14 - i);
        const tlColRows = [7, 5, 4, 3, 2, 1, 0];
        for (let i = 0; i < 7; i++) grid[tlColRows[i]][8] = b(6 - i);
        for (let i = 0; i < 7; i++) grid[size - 1 - i][8] = b(14 - i);
        for (let i = 0; i < 8; i++) grid[8][size - 8 + i] = b(7 - i);
      }

      let bestGrid = null;
      let bestPenalty = Infinity;
      for (let mask = 0; mask < 8; mask++) {
        const candidate = Array.from({ length: size }, (_, r) => {
          const row = new Uint8Array(size);
          for (let c = 0; c < size; c++) {
            row[c] = isFunc[r][c]
              ? base[r][c]
              : base[r][c] ^ (maskBit(mask, r, c) ? 1 : 0);
          }
          return row;
        });
        applyFormat(candidate, mask);
        const p = scoreMatrix(candidate, size);
        if (p < bestPenalty) {
          bestPenalty = p;
          bestGrid = candidate;
        }
      }
      return { grid: bestGrid, size: size };
    }

    function createSvgElement(text, label) {
      const qr = encodeMatrix(text);
      const quiet = 4;
      const total = qr.size + quiet * 2;
      const ns = "http://www.w3.org/2000/svg";

      const svg = document.createElementNS(ns, "svg");
      svg.setAttribute("viewBox", "0 0 " + total + " " + total);
      svg.setAttribute("role", "img");
      svg.setAttribute("aria-label", label || "QR code");
      svg.setAttribute("shape-rendering", "crispEdges");

      const bg = document.createElementNS(ns, "rect");
      bg.setAttribute("width", String(total));
      bg.setAttribute("height", String(total));
      bg.setAttribute("fill", "#ffffff");
      svg.appendChild(bg);

      let pathData = "";
      for (let r = 0; r < qr.size; r++) {
        for (let c = 0; c < qr.size; c++) {
          if (qr.grid[r][c]) {
            pathData += "M" + (c + quiet) + "," + (r + quiet) + "h1v1h-1z";
          }
        }
      }

      const path = document.createElementNS(ns, "path");
      path.setAttribute("d", pathData);
      path.setAttribute("fill", "#0d1526");
      svg.appendChild(path);
      return svg;
    }

    return { encodeMatrix: encodeMatrix, createSvgElement: createSvgElement };
  })();

  /* ------------------------------------------------------------------------
     5. Reusable Native <dialog> Helper (Top-Layer Exit + Light-Dismiss)
  ------------------------------------------------------------------------ */
  let supportsDisplayTransition;
  function canTransitionDisplay() {
    if (supportsDisplayTransition !== undefined) return supportsDisplayTransition;
    if (
      !window.CSS ||
      !window.CSS.supports ||
      !window.CSS.supports("transition-behavior", "allow-discrete") ||
      !document.body
    ) {
      return false;
    }
    const probe = document.createElement("div");
    probe.style.cssText = "transition: display 1s allow-discrete !important; display: block;";
    document.body.appendChild(probe);
    window.getComputedStyle(probe).display;
    probe.style.display = "none";
    supportsDisplayTransition = window.getComputedStyle(probe).display === "block";
    probe.remove();
    return supportsDisplayTransition;
  }

  function supportsTopLayerExit() {
    return Boolean(
      window.CSS &&
        window.CSS.supports &&
        window.CSS.supports("overlay", "auto") &&
        canTransitionDisplay()
    );
  }

  function bindAnimatedDialog(dialog, closeBtn) {
    async function closeAnimated() {
      if (!dialog.open) return;
      if (!supportsTopLayerExit()) {
        dialog.setAttribute("data-closing", "");
        const animations =
          typeof dialog.getAnimations === "function"
            ? dialog.getAnimations({ subtree: true })
            : [];
        if (animations.length > 0) {
          await Promise.race([
            Promise.allSettled(animations.map((a) => a.finished)),
            new Promise((resolve) => window.setTimeout(resolve, 400))
          ]);
        }
        if (!dialog.hasAttribute("data-closing")) return;
        dialog.removeAttribute("data-closing");
      }
      dialog.close();
    }

    if (closeBtn) {
      closeBtn.addEventListener("click", () => closeAnimated());
    }

    dialog.addEventListener("cancel", (event) => {
      if (!supportsTopLayerExit()) {
        event.preventDefault();
        closeAnimated();
      }
    });

    dialog.addEventListener("close", () => {
      dialog.returnValue = "";
    });

    if (!("closedBy" in HTMLDialogElement.prototype)) {
      const isOutside = (e) => {
        const r = dialog.getBoundingClientRect();
        return e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom;
      };
      let pressedOutside = false;
      dialog.addEventListener("pointerdown", (e) => {
        pressedOutside = isOutside(e);
      });
      dialog.addEventListener("pointerup", (e) => {
        if (pressedOutside && isOutside(e)) closeAnimated();
      });
    }

    return {
      open() {
        dialog.removeAttribute("data-closing");
        dialog.showModal();
      },
      close: closeAnimated
    };
  }

  /* ------------------------------------------------------------------------
     6. Application State
  ------------------------------------------------------------------------ */
  const state = {
    baseConfig: DEFAULT_CONFIG,
    config: DEFAULT_CONFIG,
    lang: "en",
    shopName: DEFAULT_CONFIG.defaultDemoShopName,
    activeTab: "queue",
    queueMode: "customer",
    trackerMode: "customer",
    queue: null,
    quote: null,
    displayedQuoteTotal: 0,
    quoteAnimFrame: null,
    jobs: [],
    selectedTicketId: null,
    activateTabFn: null
  };

  function getDefaultQueueState(cfg) {
    const now = Date.now();
    const q = cfg.queueDemo;
    return {
      nowServing: q.initialNowServing,
      nextNumber: q.initialNextTicketNumber,
      waiting: q.initialWaitingTickets.map((item) => ({
        number: item.number,
        joinedAt: now - (item.minutesAgo || 0) * 60000
      })),
      myTicket: null
    };
  }

  function getDefaultQuoteState(cfg) {
    return {
      serviceId: cfg.quoteDemo.services[0].id,
      sizeId: cfg.quoteDemo.sizes[0].id,
      addonIds: [],
      area: cfg.quoteDemo.areas[0]
    };
  }

  function getDefaultJobs(cfg) {
    return cfg.trackerDemo.initialJobs.map((j) => Object.assign({}, j));
  }

  /* ------------------------------------------------------------------------
     7. Theme Toggle (Two-State Divergence Model)
  ------------------------------------------------------------------------ */
  function initThemeToggle() {
    const meta = document.querySelector('meta[name="color-scheme"]');
    const btn = document.getElementById("theme-toggle");
    if (!meta || !btn) return;

    const mq = window.matchMedia("(prefers-color-scheme: dark)");

    function getSystemScheme() {
      return mq.matches ? "dark" : "light";
    }

    function getStoredScheme() {
      const val = storage.getRaw(STORAGE_KEYS.scheme);
      return val === "light" || val === "dark" ? val : null;
    }

    function applyMeta(stored) {
      meta.content = stored || "light dark";
    }

    btn.addEventListener("click", () => {
      const system = getSystemScheme();
      const stored = getStoredScheme();
      const rendered = stored || system;
      const target = rendered === "dark" ? "light" : "dark";

      if (target === system) {
        storage.remove(STORAGE_KEYS.scheme);
        applyMeta(null);
      } else {
        storage.setRaw(STORAGE_KEYS.scheme, target);
        applyMeta(target);
      }
      notify("Switched to " + target + " theme");
    });

    window.addEventListener("storage", (event) => {
      if (event.key === STORAGE_KEYS.scheme) applyMeta(getStoredScheme());
    });

    mq.addEventListener("change", () => {
      if (!getStoredScheme()) applyMeta(null);
    });
  }

  /* ------------------------------------------------------------------------
     8. PWA Registration & Install App Handler (Android/Chrome + iOS Tooltip)
  ------------------------------------------------------------------------ */
  function initPwa() {
    if (
      "serviceWorker" in navigator &&
      (window.location.protocol === "http:" || window.location.protocol === "https:")
    ) {
      navigator.serviceWorker.register("./sw.js", { scope: "./" }).catch(() => {});
    }

    const installBtn = document.getElementById("install-app-btn");
    const tipBox = document.getElementById("install-ios-tip");
    const closeTipBtn = document.getElementById("close-install-tip");
    if (!installBtn || !tipBox) return;

    const isStandalone =
      window.matchMedia("(display-mode: standalone)").matches ||
      window.navigator.standalone === true;
    if (isStandalone) {
      installBtn.hidden = true;
      return;
    }

    let deferredPrompt = null;

    window.addEventListener("beforeinstallprompt", (event) => {
      event.preventDefault();
      deferredPrompt = event;
      installBtn.hidden = false;
    });

    window.addEventListener("appinstalled", () => {
      deferredPrompt = null;
      installBtn.hidden = true;
      tipBox.hidden = true;
      notify("App installed on your home screen");
    });

    function setTipVisible(visible) {
      tipBox.hidden = !visible;
      installBtn.setAttribute("aria-expanded", String(visible));
    }

    installBtn.addEventListener("click", async () => {
      if (deferredPrompt) {
        setTipVisible(false);
        deferredPrompt.prompt();
        try {
          const choice = await deferredPrompt.userChoice;
          if (choice && choice.outcome === "accepted") {
            installBtn.hidden = true;
          }
        } catch (_) {}
        deferredPrompt = null;
      } else {
        setTipVisible(tipBox.hidden);
      }
    });

    if (closeTipBtn) {
      closeTipBtn.addEventListener("click", () => setTipVisible(false));
    }

    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape" && !tipBox.hidden) {
        setTipVisible(false);
        installBtn.focus();
      }
    });
  }

  /* ------------------------------------------------------------------------
     9. Language Toggle (EN | MT) & Copy Synchronization
  ------------------------------------------------------------------------ */
  function applyConfigAndLanguage() {
    const cfg = state.config;
    const isMt = state.lang === "mt";
    const defaultEnSub = DEFAULT_CONFIG.hero.subheadline;
    const customTagline = cfg.tagline || (cfg.hero && cfg.hero.subheadline) || defaultEnSub;
    const hasCustomTagline = customTagline !== defaultEnSub;

    document.documentElement.lang = state.lang;

    document.querySelectorAll("[data-i18n]").forEach((el) => {
      const key = el.getAttribute("data-i18n");
      if (key) el.textContent = t(key);
    });

    document.getElementById("brand-name").textContent = cfg.businessName;
    document.getElementById("brand-location").textContent =
      cfg.locationLabel + " • " + t("brandLocationSuffix");

    document.getElementById("demo-shop-input").placeholder = t("customizerPlaceholder");

    document.getElementById("hero-badge-text").textContent = isMt
      ? t("heroBadge")
      : (cfg.hero && cfg.hero.badge) || t("heroBadge");
    document.getElementById("hero-headline").textContent = isMt
      ? t("heroHeadline")
      : (cfg.hero && cfg.hero.headline) || t("heroHeadline");
    document.getElementById("hero-subheadline").textContent =
      hasCustomTagline ? customTagline : isMt ? t("heroSubheadline") : customTagline;
    document.getElementById("hero-whatsapp-text").textContent = isMt
      ? t("heroWhatsappCta")
      : (cfg.hero && cfg.hero.whatsappCta) || t("heroWhatsappCta");

    document.getElementById("bottom-eyebrow").textContent = isMt
      ? t("bottomEyebrow")
      : (cfg.bottomCta && cfg.bottomCta.eyebrow) || t("bottomEyebrow");
    document.getElementById("fixer-heading").textContent = isMt
      ? t("bottomHeadline")
      : (cfg.bottomCta && cfg.bottomCta.headline) || t("bottomHeadline");
    document.getElementById("bottom-description").textContent = isMt
      ? t("bottomDescription")
      : (cfg.bottomCta && cfg.bottomCta.description) || t("bottomDescription");
    document.getElementById("bottom-whatsapp-text").textContent = isMt
      ? t("bottomButtonText")
      : (cfg.bottomCta && cfg.bottomCta.buttonText) || t("bottomButtonText");

    document.getElementById("footer-copy").textContent =
      cfg.businessName + " • " + t("footerSuffix") + " " + cfg.locationLabel;

    document.querySelectorAll("[data-currency]").forEach((el) => {
      el.textContent = cfg.currency;
    });

    // Update Cloner select option labels cleanly
    const tabSelect = document.getElementById("cloner-default-tab");
    if (tabSelect && tabSelect.options.length >= 3) {
      tabSelect.options[0].textContent = t("tabQueue");
      tabSelect.options[1].textContent = t("tabQuote");
      tabSelect.options[2].textContent = t("tabTracker");
    }

    document.getElementById("lang-en").setAttribute("aria-pressed", String(state.lang === "en"));
    document.getElementById("lang-mt").setAttribute("aria-pressed", String(state.lang === "mt"));

    updateAllWhatsAppLinks();
    renderQueueDemo();
    renderQuoteOptions();
    updateQuoteSummary(false);
    renderTrackerCustomer();
    renderTrackerAdmin();
  }

  function initLanguageToggle() {
    const saved = storage.getRaw(STORAGE_KEYS.lang);
    state.lang = saved === "mt" ? "mt" : "en";

    document.getElementById("lang-en").addEventListener("click", () => {
      if (state.lang === "en") return;
      state.lang = "en";
      storage.setRaw(STORAGE_KEYS.lang, "en");
      applyConfigAndLanguage();
      notify(t("langSwitchedToast"));
    });

    document.getElementById("lang-mt").addEventListener("click", () => {
      if (state.lang === "mt") return;
      state.lang = "mt";
      storage.setRaw(STORAGE_KEYS.lang, "mt");
      applyConfigAndLanguage();
      notify(t("langSwitchedToast"));
    });
  }

  /* ------------------------------------------------------------------------
     10. Global Branding & Live Demo Name Customizer
  ------------------------------------------------------------------------ */
  function syncShopNameInUrl(shopName) {
    if (window.location.protocol !== "http:" && window.location.protocol !== "https:") {
      return;
    }
    try {
      const url = new URL(window.location.href);
      if (shopName && shopName !== state.baseConfig.defaultDemoShopName) {
        url.searchParams.set("shop", shopName);
      } else {
        url.searchParams.delete("shop");
      }
      window.history.replaceState(null, "", url.toString());
    } catch (_) {}
  }

  function renderPresetChips() {
    const container = document.getElementById("demo-preset-chips");
    if (!container) return;
    container.textContent = "";
    state.config.demoPresets.forEach((preset) => {
      const btn = createEl("button", "chip-btn", preset);
      btn.type = "button";
      btn.setAttribute("aria-pressed", String(state.shopName === preset));
      btn.addEventListener("click", () => {
        setShopName(preset, true);
        notify("Demo rebranded for " + preset);
      });
      container.appendChild(btn);
    });
  }

  function updateAllWhatsAppLinks() {
    const cfg = state.config;
    const heroMsg = cfg.hero.whatsappPrefill.replace(/\{shopName\}/g, state.shopName);
    document.getElementById("hero-whatsapp-cta").href = buildWhatsAppUrl(
      cfg.whatsappNumber,
      heroMsg
    );

    const bottomMsg = cfg.bottomCta.whatsappPrefill.replace(/\{shopName\}/g, state.shopName);
    document.getElementById("bottom-whatsapp-cta").href = buildWhatsAppUrl(
      cfg.whatsappNumber,
      bottomMsg
    );
  }

  function setShopName(rawValue, syncInput) {
    const trimmed = String(rawValue || "").trim();
    state.shopName = trimmed || state.config.defaultDemoShopName;

    if (trimmed) {
      storage.setRaw(STORAGE_KEYS.shopName, trimmed);
    } else {
      storage.remove(STORAGE_KEYS.shopName);
    }

    const input = document.getElementById("demo-shop-input");
    if (syncInput && input) {
      input.value = trimmed;
    }

    document.querySelectorAll("[data-shop-name]").forEach((el) => {
      el.textContent = state.shopName;
    });

    document.querySelectorAll("#demo-preset-chips .chip-btn").forEach((chip) => {
      chip.setAttribute("aria-pressed", String(chip.textContent === state.shopName));
    });

    syncShopNameInUrl(state.shopName);
    updateAllWhatsAppLinks();
    renderQueueDemo();
    updateQuoteSummary(false);
    renderTrackerCustomer();
    renderTrackerAdmin();
  }

  function initCustomizer() {
    const input = document.getElementById("demo-shop-input");
    const clearBtn = document.getElementById("clear-shop-name");

    renderPresetChips();

    let initialName = "";
    try {
      const params = new URLSearchParams(window.location.search);
      initialName = (params.get("shop") || "").trim();
    } catch (_) {}

    if (!initialName) {
      initialName = storage.getRaw(STORAGE_KEYS.shopName) || "";
    }

    input.value = initialName;
    state.shopName = initialName || state.config.defaultDemoShopName;
    document.querySelectorAll("[data-shop-name]").forEach((el) => {
      el.textContent = state.shopName;
    });
    document.querySelectorAll("#demo-preset-chips .chip-btn").forEach((chip) => {
      chip.setAttribute("aria-pressed", String(chip.textContent === state.shopName));
    });
    updateAllWhatsAppLinks();

    input.addEventListener("input", () => {
      setShopName(input.value, false);
    });

    clearBtn.addEventListener("click", () => {
      input.value = "";
      setShopName("", false);
      input.focus();
      notify("Demo shop name reset to " + state.config.defaultDemoShopName);
    });
  }

  /* ------------------------------------------------------------------------
     11. Accessible 3-Tab Demo Navigation
  ------------------------------------------------------------------------ */
  function initDemoTabs() {
    const tabs = Array.from(document.querySelectorAll(".demo-tab"));
    const panels = {
      queue: document.getElementById("panel-queue"),
      quote: document.getElementById("panel-quote"),
      tracker: document.getElementById("panel-tracker")
    };

    function activateTab(demoId, shouldFocus) {
      if (!panels[demoId]) demoId = "queue";
      state.activeTab = demoId;
      storage.setRaw(STORAGE_KEYS.activeTab, demoId);

      tabs.forEach((tab) => {
        const isSelected = tab.dataset.demo === demoId;
        tab.setAttribute("aria-selected", String(isSelected));
        tab.tabIndex = isSelected ? 0 : -1;
        if (isSelected && shouldFocus) tab.focus();
      });

      Object.keys(panels).forEach((key) => {
        panels[key].hidden = key !== demoId;
      });
    }

    state.activateTabFn = activateTab;

    tabs.forEach((tab, index) => {
      tab.addEventListener("click", () => activateTab(tab.dataset.demo, false));
      tab.addEventListener("keydown", (event) => {
        let nextIndex = null;
        if (event.key === "ArrowRight") nextIndex = (index + 1) % tabs.length;
        else if (event.key === "ArrowLeft") nextIndex = (index - 1 + tabs.length) % tabs.length;
        else if (event.key === "Home") nextIndex = 0;
        else if (event.key === "End") nextIndex = tabs.length - 1;

        if (nextIndex !== null) {
          event.preventDefault();
          activateTab(tabs[nextIndex].dataset.demo, true);
        }
      });
    });

    const hashDemo = window.location.hash.replace("#", "");
    const savedTab = storage.getRaw(STORAGE_KEYS.activeTab);
    const configDefault = state.config.defaultTab || "queue";
    const startTab = panels[hashDemo]
      ? hashDemo
      : panels[savedTab]
      ? savedTab
      : panels[configDefault]
      ? configDefault
      : "queue";
    activateTab(startTab, false);
  }

  /* ------------------------------------------------------------------------
     12. DEMO A: Live Walk-In Queue + Printable A4 Counter QR Modal
  ------------------------------------------------------------------------ */
  function saveQueueState() {
    storage.setJson(STORAGE_KEYS.queue, state.queue);
  }

  function setQueueMode(mode) {
    state.queueMode = mode === "staff" ? "staff" : "customer";
    document
      .getElementById("queue-mode-customer")
      .setAttribute("aria-pressed", String(state.queueMode === "customer"));
    document
      .getElementById("queue-mode-staff")
      .setAttribute("aria-pressed", String(state.queueMode === "staff"));
    document.getElementById("queue-customer-view").hidden = state.queueMode !== "customer";
    document.getElementById("queue-staff-view").hidden = state.queueMode !== "staff";
  }

  function renderQueueDemo() {
    const q = state.queue;
    if (!q) return;
    const avgMin = state.config.queueDemo.averageMinutesPerCustomer || 12;
    const waitingCount = q.waiting.length;
    const estWaitTotal = waitingCount === 0 ? t("noWait") : "~" + waitingCount * avgMin + " min";

    document.getElementById("queue-serving-number").textContent = "#" + q.nowServing;
    document.getElementById("queue-waiting-count").textContent = String(waitingCount);
    document.getElementById("queue-est-wait").textContent = estWaitTotal;

    const takeBox = document.getElementById("queue-take-box");
    const ticketCard = document.getElementById("queue-my-ticket");
    const myNumEl = document.getElementById("my-ticket-number");
    const myBadgeEl = document.getElementById("my-ticket-badge");
    const myAheadEl = document.getElementById("my-ticket-ahead");
    const myWaitEl = document.getElementById("my-ticket-wait");
    const myMsgEl = document.getElementById("my-ticket-message");

    if (q.myTicket === null) {
      takeBox.hidden = false;
      ticketCard.hidden = true;
    } else {
      takeBox.hidden = true;
      ticketCard.hidden = false;
      myNumEl.textContent = "#" + q.myTicket;

      const waitIndex = q.waiting.findIndex((item) => item.number === q.myTicket);
      ticketCard.classList.remove("my-ticket-card--serving");
      myBadgeEl.className = "status-pill";

      if (q.myTicket === q.nowServing) {
        ticketCard.classList.add("my-ticket-card--serving");
        myBadgeEl.classList.add("status-pill--ready");
        myBadgeEl.textContent = t("statusYourTurn");
        myAheadEl.textContent = "0";
        myWaitEl.textContent = t("waitNow");
        myMsgEl.textContent = t("msgYourTurn", { shop: state.shopName });
      } else if (waitIndex === 0) {
        myBadgeEl.classList.add("status-pill--progress");
        myBadgeEl.textContent = t("statusYouNext");
        myAheadEl.textContent = "0";
        myWaitEl.textContent = "~" + avgMin + " min";
        myMsgEl.textContent = t("msgYouNext", { shop: state.shopName });
      } else if (waitIndex > 0) {
        myBadgeEl.classList.add("status-pill--received");
        myBadgeEl.textContent = t("statusInQueue");
        myAheadEl.textContent = String(waitIndex);
        myWaitEl.textContent = "~" + (waitIndex + 1) * avgMin + " min";
        myMsgEl.textContent =
          waitIndex === 1 ? t("msgAheadOne") : t("msgAheadMany", { count: waitIndex });
      } else {
        myBadgeEl.classList.add("status-pill--ready");
        myBadgeEl.textContent = t("statusCompleted");
        myAheadEl.textContent = "0";
        myWaitEl.textContent = t("waitDone");
        myMsgEl.textContent = t("msgCompleted", { num: q.myTicket });
      }
    }

    document.getElementById("staff-serving-number").textContent = "#" + q.nowServing;
    document.getElementById("staff-waiting-count").textContent = String(waitingCount);
    const callNextBtn = document.getElementById("call-next-btn");
    callNextBtn.disabled = waitingCount === 0;
    callNextBtn.querySelector("span").textContent =
      waitingCount > 0 ? t("callNextBtn", { num: q.waiting[0].number }) : t("queueEmptyBtn");

    const listEl = document.getElementById("staff-waiting-list");
    const emptyEl = document.getElementById("staff-empty-state");
    listEl.textContent = "";

    if (waitingCount === 0) {
      emptyEl.hidden = false;
    } else {
      emptyEl.hidden = true;
      q.waiting.forEach((ticket, idx) => {
        const isMine = ticket.number === q.myTicket;
        const li = createEl("li", "waiting-item" + (isMine ? " waiting-item--mine" : ""));

        const left = createEl("div", "waiting-item-left");
        left.appendChild(createEl("span", "waiting-ticket-num", "#" + ticket.number));

        const posText = idx === 0 ? t("upNextLabel") : t("inLineLabel", { pos: idx + 1 });
        left.appendChild(
          createEl("span", "waiting-meta", posText + " • " + formatMinutesAgo(ticket.joinedAt))
        );

        if (isMine) {
          left.appendChild(createEl("span", "mine-tag", t("yourPhoneTag")));
        }

        const skipBtn = createEl("button", "skip-btn", "×");
        skipBtn.type = "button";
        skipBtn.setAttribute("aria-label", "Remove ticket #" + ticket.number + " from queue");
        skipBtn.addEventListener("click", () => {
          state.queue.waiting = state.queue.waiting.filter((item) => item.number !== ticket.number);
          saveQueueState();
          renderQueueDemo();
          notify("Removed ticket #" + ticket.number);
        });

        li.appendChild(left);
        li.appendChild(skipBtn);
        listEl.appendChild(li);
      });
    }
  }

  function initQueueDemo() {
    const saved = storage.getJson(STORAGE_KEYS.queue, null);
    if (saved && typeof saved.nowServing === "number" && Array.isArray(saved.waiting)) {
      state.queue = saved;
    } else {
      state.queue = getDefaultQueueState(state.config);
      saveQueueState();
    }

    document
      .getElementById("queue-mode-customer")
      .addEventListener("click", () => setQueueMode("customer"));
    document
      .getElementById("queue-mode-staff")
      .addEventListener("click", () => setQueueMode("staff"));

    function issueCustomerTicket() {
      const num = state.queue.nextNumber;
      state.queue.nextNumber += 1;
      state.queue.waiting.push({ number: num, joinedAt: Date.now() });
      state.queue.myTicket = num;
      saveQueueState();
      renderQueueDemo();
      notify("Ticket #" + num + " issued for " + state.shopName);
    }

    document.getElementById("take-ticket-btn").addEventListener("click", issueCustomerTicket);
    document.getElementById("take-another-ticket-btn").addEventListener("click", issueCustomerTicket);

    document.getElementById("leave-ticket-btn").addEventListener("click", () => {
      const removed = state.queue.myTicket;
      state.queue.waiting = state.queue.waiting.filter((item) => item.number !== removed);
      state.queue.myTicket = null;
      saveQueueState();
      renderQueueDemo();
      notify("Left queue (Ticket #" + removed + ")");
    });

    document.getElementById("call-next-btn").addEventListener("click", () => {
      if (state.queue.waiting.length === 0) return;
      const next = state.queue.waiting.shift();
      state.queue.nowServing = next.number;
      saveQueueState();
      renderQueueDemo();
      notify("Now serving ticket #" + next.number);
    });

    document.getElementById("staff-add-walkin-btn").addEventListener("click", () => {
      const num = state.queue.nextNumber;
      state.queue.nextNumber += 1;
      state.queue.waiting.push({ number: num, joinedAt: Date.now() });
      saveQueueState();
      renderQueueDemo();
      notify("Added walk-in ticket #" + num);
    });

    document.getElementById("reset-queue-btn").addEventListener("click", () => {
      state.queue = getDefaultQueueState(state.config);
      saveQueueState();
      renderQueueDemo();
      notify("Walk-in queue reset to demo defaults");
    });

    renderQueueDemo();
    initQrDialog();
  }

  function initQrDialog() {
    const dialog = document.getElementById("qr-dialog");
    const openBtn = document.getElementById("open-qr-btn");
    const closeBtn = document.getElementById("close-qr-btn");
    const printBtn = document.getElementById("print-qr-btn");
    const svgContainer = document.getElementById("qr-svg-container");
    const urlPreview = document.getElementById("qr-url-preview");

    const modal = bindAnimatedDialog(dialog, closeBtn);

    function getQrTargetUrl() {
      const href = window.location.href;
      if (href.length <= 200) return href;
      return window.location.origin + window.location.pathname;
    }

    openBtn.addEventListener("click", () => {
      const targetUrl = getQrTargetUrl();
      svgContainer.textContent = "";
      const svg = QRCodeSVG.createSvgElement(
        targetUrl,
        "QR code for " + state.shopName + " walk-in queue"
      );
      svgContainer.appendChild(svg);
      urlPreview.textContent = targetUrl;
      modal.open();
    });

    printBtn.addEventListener("click", () => {
      window.print();
    });
  }

  /* ------------------------------------------------------------------------
     13. DEMO B: Instant Quote Calculator
  ------------------------------------------------------------------------ */
  function saveQuoteState() {
    storage.setJson(STORAGE_KEYS.quote, state.quote);
  }

  function getServiceName(service) {
    return state.lang === "mt" && service.nameMt ? service.nameMt : service.name;
  }

  function getServiceDesc(service) {
    return state.lang === "mt" && service.descriptionMt
      ? service.descriptionMt
      : service.description || "";
  }

  function getSizeLabel(size) {
    return state.lang === "mt" && size.labelMt ? size.labelMt : size.label;
  }

  function getAddonLabel(addon) {
    return state.lang === "mt" && addon.labelMt ? addon.labelMt : addon.label;
  }

  function getAreaLabel(area) {
    return state.lang === "mt" && area === "Other" ? t("areaOther") : area;
  }

  function animateTotalPrice(targetAmount) {
    const priceEl = document.getElementById("quote-total-price");
    if (!priceEl) return;

    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const startAmount = state.displayedQuoteTotal;

    if (reduceMotion || startAmount === targetAmount) {
      state.displayedQuoteTotal = targetAmount;
      priceEl.textContent = formatMoney(targetAmount);
      return;
    }

    if (state.quoteAnimFrame) window.cancelAnimationFrame(state.quoteAnimFrame);

    priceEl.classList.remove("quote-total-price--pulse");
    void priceEl.offsetWidth;
    priceEl.classList.add("quote-total-price--pulse");

    const duration = 220;
    const startTime = performance.now();

    function step(now) {
      const progress = Math.min(1, (now - startTime) / duration);
      const eased = 1 - Math.pow(1 - progress, 3);
      const current = Math.round(startAmount + (targetAmount - startAmount) * eased);
      priceEl.textContent = formatMoney(current);
      if (progress < 1) {
        state.quoteAnimFrame = window.requestAnimationFrame(step);
      } else {
        state.displayedQuoteTotal = targetAmount;
        priceEl.textContent = formatMoney(targetAmount);
        state.quoteAnimFrame = null;
      }
    }

    state.quoteAnimFrame = window.requestAnimationFrame(step);
  }

  function updateQuoteSummary(shouldAnimate) {
    if (!state.quote) return;
    const cfg = state.config.quoteDemo;
    if (!cfg.services || cfg.services.length === 0) return;

    const service = cfg.services.find((s) => s.id === state.quote.serviceId) || cfg.services[0];
    state.quote.serviceId = service.id;

    const size = cfg.sizes.find((s) => s.id === state.quote.sizeId) || cfg.sizes[0];
    const addons = cfg.addons.filter((a) => state.quote.addonIds.includes(a.id));
    const area = cfg.areas.includes(state.quote.area) ? state.quote.area : cfg.areas[0];

    const addonsSum = addons.reduce((acc, item) => acc + Number(item.price || 0), 0);
    const total = Number(service.price || 0) + Number(size.price || 0) + addonsSum;

    const serviceName = getServiceName(service);
    const sizeLabel = getSizeLabel(size);
    const areaDisplay = getAreaLabel(area);

    document.getElementById("quote-summary-meta").textContent =
      serviceName + " • " + sizeLabel + " • " + areaDisplay;

    if (shouldAnimate) {
      animateTotalPrice(total);
    } else {
      state.displayedQuoteTotal = total;
      document.getElementById("quote-total-price").textContent = formatMoney(total);
    }

    const breakdownEl = document.getElementById("quote-breakdown");
    breakdownEl.textContent = "";

    function addLine(label, valueText) {
      const li = document.createElement("li");
      li.appendChild(createEl("span", "", label));
      li.appendChild(createEl("span", "quote-breakdown-val", valueText));
      breakdownEl.appendChild(li);
    }

    addLine(serviceName, formatMoney(service.price));
    addLine(
      t("sizePrefix") + ": " + sizeLabel,
      size.price > 0 ? "+" + formatMoney(size.price) : t("includedLabel")
    );
    addons.forEach((addon) => {
      addLine(t("addonPrefix") + ": " + getAddonLabel(addon), "+" + formatMoney(addon.price));
    });
    addLine(t("areaLabel"), areaDisplay);

    const addonsSummary =
      addons.length > 0
        ? addons.map((a) => getAddonLabel(a) + " (+" + formatMoney(a.price) + ")").join(", ")
        : "None";

    const waLines = [
      "Hi " + state.shopName + "! I'd like to book this instant quote:",
      "• Service: " + serviceName + " (" + formatMoney(service.price) + ")",
      "• Property/Size: " +
        sizeLabel +
        (size.price > 0 ? " (+" + formatMoney(size.price) + ")" : " (Included)"),
      "• Add-ons: " + addonsSummary,
      "• Area: " + area + ", " + state.config.locationLabel,
      "• Estimated Total: " + formatMoney(total)
    ];

    document.getElementById("quote-whatsapp-btn").href = buildWhatsAppUrl(
      state.config.whatsappNumber,
      waLines.join("\n")
    );
  }

  function renderQuoteOptions() {
    if (!state.quote) return;
    const cfg = state.config.quoteDemo;

    const servicesEl = document.getElementById("quote-services");
    servicesEl.textContent = "";
    const hasSelectedService = cfg.services.some((s) => s.id === state.quote.serviceId);
    if (!hasSelectedService && cfg.services.length > 0) {
      state.quote.serviceId = cfg.services[0].id;
    }

    cfg.services.forEach((service) => {
      const id = "quote-service-" + service.id;
      const label = createEl("label", "choice-label");
      label.setAttribute("for", id);

      const input = document.createElement("input");
      input.type = "radio";
      input.name = "quote-service";
      input.id = id;
      input.value = service.id;
      input.className = "visually-hidden";
      input.checked = state.quote.serviceId === service.id;
      input.addEventListener("change", () => {
        state.quote.serviceId = service.id;
        saveQuoteState();
        updateQuoteSummary(true);
      });

      const main = createEl("span", "choice-main");
      main.appendChild(createEl("span", "choice-title", getServiceName(service)));
      const desc = getServiceDesc(service);
      if (desc) {
        main.appendChild(createEl("span", "choice-desc", desc));
      }

      const price = createEl("span", "choice-price", formatMoney(service.price));
      label.appendChild(input);
      label.appendChild(main);
      label.appendChild(price);
      servicesEl.appendChild(label);
    });

    const sizesEl = document.getElementById("quote-sizes");
    sizesEl.textContent = "";
    cfg.sizes.forEach((size) => {
      const id = "quote-size-" + size.id;
      const label = createEl("label", "choice-label choice-label--stacked");
      label.setAttribute("for", id);

      const input = document.createElement("input");
      input.type = "radio";
      input.name = "quote-size";
      input.id = id;
      input.value = size.id;
      input.className = "visually-hidden";
      input.checked = state.quote.sizeId === size.id;
      input.addEventListener("change", () => {
        state.quote.sizeId = size.id;
        saveQuoteState();
        updateQuoteSummary(true);
      });

      label.appendChild(input);
      label.appendChild(createEl("span", "choice-title", getSizeLabel(size)));
      label.appendChild(createEl("span", "choice-price", "+" + formatMoney(size.price)));
      sizesEl.appendChild(label);
    });

    const addonsEl = document.getElementById("quote-addons");
    addonsEl.textContent = "";
    cfg.addons.forEach((addon) => {
      const id = "quote-addon-" + addon.id;
      const label = createEl("label", "addon-label");
      label.setAttribute("for", id);

      const left = createEl("span", "addon-left");
      const input = document.createElement("input");
      input.type = "checkbox";
      input.id = id;
      input.value = addon.id;
      input.className = "addon-checkbox";
      input.checked = state.quote.addonIds.includes(addon.id);
      input.addEventListener("change", () => {
        if (input.checked) {
          if (!state.quote.addonIds.includes(addon.id)) state.quote.addonIds.push(addon.id);
        } else {
          state.quote.addonIds = state.quote.addonIds.filter((item) => item !== addon.id);
        }
        saveQuoteState();
        updateQuoteSummary(true);
      });

      left.appendChild(input);
      left.appendChild(createEl("span", "choice-title", getAddonLabel(addon)));
      label.appendChild(left);
      label.appendChild(createEl("span", "choice-price", "+" + formatMoney(addon.price)));
      addonsEl.appendChild(label);
    });

    const areasEl = document.getElementById("quote-areas");
    areasEl.textContent = "";
    cfg.areas.forEach((area, idx) => {
      const id = "quote-area-" + idx;
      const label = createEl("label", "choice-label choice-label--compact");
      label.setAttribute("for", id);

      const input = document.createElement("input");
      input.type = "radio";
      input.name = "quote-area";
      input.id = id;
      input.value = area;
      input.className = "visually-hidden";
      input.checked = state.quote.area === area;
      input.addEventListener("change", () => {
        state.quote.area = area;
        saveQuoteState();
        updateQuoteSummary(false);
      });

      label.appendChild(input);
      label.appendChild(createEl("span", "choice-title", getAreaLabel(area)));
      areasEl.appendChild(label);
    });
  }

  function initQuoteDemo() {
    const saved = storage.getJson(STORAGE_KEYS.quote, null);
    const defaults = getDefaultQuoteState(state.config);
    state.quote = saved && saved.serviceId ? Object.assign({}, defaults, saved) : defaults;
    if (!Array.isArray(state.quote.addonIds)) state.quote.addonIds = [];

    renderQuoteOptions();
    updateQuoteSummary(false);
  }

  /* ------------------------------------------------------------------------
     14. DEMO C: "Is It Ready Yet?" Job Tracker
  ------------------------------------------------------------------------ */
  function saveJobsState() {
    storage.setJson(STORAGE_KEYS.jobs, state.jobs);
  }

  function getTrackerStatuses() {
    if (state.lang === "mt" && Array.isArray(state.config.trackerDemo.statusesMt)) {
      return state.config.trackerDemo.statusesMt;
    }
    return state.config.trackerDemo.statuses;
  }

  function statusPillClass(statusIndex) {
    if (statusIndex >= 2) return "status-pill status-pill--ready";
    if (statusIndex === 1) return "status-pill status-pill--progress";
    return "status-pill status-pill--received";
  }

  function buildPickupAlertUrl(job) {
    const msg =
      "Hi " +
      job.customerName +
      ", your " +
      job.item +
      " (Ticket #" +
      job.id +
      ") is ready for pickup at " +
      state.shopName +
      "! Total: " +
      formatMoney(job.price);
    return buildWhatsAppUrl(state.config.whatsappNumber, msg);
  }

  function setTrackerMode(mode) {
    state.trackerMode = mode === "admin" ? "admin" : "customer";
    document
      .getElementById("tracker-mode-customer")
      .setAttribute("aria-pressed", String(state.trackerMode === "customer"));
    document
      .getElementById("tracker-mode-admin")
      .setAttribute("aria-pressed", String(state.trackerMode === "admin"));
    document.getElementById("tracker-customer-view").hidden = state.trackerMode !== "customer";
    document.getElementById("tracker-admin-view").hidden = state.trackerMode !== "admin";
  }

  function renderQuickTicketButtons() {
    const wrap = document.getElementById("quick-ticket-buttons");
    wrap.textContent = "";
    state.jobs.forEach((job) => {
      const shortItem = job.item.length > 18 ? job.item.slice(0, 18) + "…" : job.item;
      const btn = createEl("button", "chip-btn", "#" + job.id + " • " + shortItem);
      btn.type = "button";
      btn.setAttribute("aria-pressed", String(state.selectedTicketId === job.id));
      btn.addEventListener("click", () => {
        state.selectedTicketId = job.id;
        document.getElementById("ticket-lookup-input").value = String(job.id);
        renderTrackerCustomer();
      });
      wrap.appendChild(btn);
    });
  }

  function renderTrackerCustomer() {
    renderQuickTicketButtons();

    const resultEl = document.getElementById("tracker-result-card");
    const notFoundEl = document.getElementById("tracker-not-found");
    const job = state.jobs.find((j) => j.id === state.selectedTicketId);

    if (!job) {
      resultEl.hidden = true;
      notFoundEl.hidden = false;
      return;
    }

    notFoundEl.hidden = true;
    resultEl.hidden = false;
    resultEl.textContent = "";

    const statuses = getTrackerStatuses();
    const statusLabel = statuses[job.statusIndex] || statuses[0];

    const head = createEl("div", "job-card-head");
    const headLeft = document.createElement("div");
    headLeft.appendChild(createEl("span", "job-ticket-id", t("ticketPrefix", { id: job.id })));
    headLeft.appendChild(createEl("h4", "job-item-title", job.item));
    headLeft.appendChild(
      createEl(
        "p",
        "job-customer-sub",
        t("customerPrefix") + ": " + job.customerName + " • " + state.shopName
      )
    );

    const badge = createEl("span", statusPillClass(job.statusIndex), statusLabel);
    head.appendChild(headLeft);
    head.appendChild(badge);
    resultEl.appendChild(head);

    const stepper = createEl("ol", "stepper");
    stepper.setAttribute("aria-label", "Repair progress");

    const track = createEl("div", "stepper-track");
    track.setAttribute("aria-hidden", "true");
    const fill = createEl(
      "div",
      "stepper-fill" + (job.statusIndex >= 2 ? " stepper-fill--ready" : "")
    );
    fill.style.width = job.statusIndex === 0 ? "0%" : job.statusIndex === 1 ? "50%" : "100%";
    track.appendChild(fill);
    stepper.appendChild(track);

    statuses.forEach((stepName, idx) => {
      let stepClass = "stepper-step";
      if (job.statusIndex >= 2) {
        stepClass += idx === 2 ? " stepper-step--ready-done" : " stepper-step--done";
      } else if (idx < job.statusIndex) {
        stepClass += " stepper-step--done";
      } else if (idx === job.statusIndex) {
        stepClass += " stepper-step--current";
      }

      const li = createEl("li", stepClass);
      if (idx === job.statusIndex) li.setAttribute("aria-current", "step");

      const isCompleted = idx < job.statusIndex || job.statusIndex >= 2;
      const dot = createEl("span", "stepper-dot", isCompleted ? "✓" : String(idx + 1));
      dot.setAttribute("aria-hidden", "true");

      li.appendChild(dot);
      li.appendChild(createEl("span", "stepper-label", stepName));
      stepper.appendChild(li);
    });

    resultEl.appendChild(stepper);

    const metaGrid = createEl("div", "job-meta-grid");

    const costRow = createEl("div", "job-cost-row");
    costRow.appendChild(createEl("span", "metric-label", t("estimatedTotal")));
    costRow.appendChild(createEl("span", "job-cost-amount", formatMoney(job.price)));
    metaGrid.appendChild(costRow);

    const notesBox = createEl("div", "job-notes-box");
    notesBox.appendChild(createEl("span", "metric-label", t("technicianNotes")));
    notesBox.appendChild(createEl("p", "job-notes-text", job.notes || t("defaultNotes")));
    metaGrid.appendChild(notesBox);

    const askLink = createEl(
      "a",
      "btn btn--secondary btn--sm",
      t("msgShopWhatsapp", { shop: state.shopName })
    );
    askLink.href = buildWhatsAppUrl(
      state.config.whatsappNumber,
      "Hi " +
        state.shopName +
        ", quick question about Ticket #" +
        job.id +
        " (" +
        job.item +
        ")."
    );
    askLink.target = "_blank";
    askLink.rel = "noopener noreferrer";
    metaGrid.appendChild(askLink);

    resultEl.appendChild(metaGrid);
  }

  function renderTrackerAdmin() {
    const listEl = document.getElementById("admin-jobs-list");
    const countEl = document.getElementById("admin-jobs-count");
    countEl.textContent = String(state.jobs.length);
    listEl.textContent = "";

    const statuses = getTrackerStatuses();

    state.jobs.forEach((job) => {
      const li = createEl("li", "admin-job-card");

      const top = createEl("div", "admin-job-top");
      const info = document.createElement("div");
      info.appendChild(
        createEl("span", "job-ticket-id", "#" + job.id + " • " + formatMoney(job.price))
      );
      info.appendChild(createEl("h5", "admin-job-title", job.item));
      info.appendChild(createEl("p", "admin-job-sub", t("customerPrefix") + ": " + job.customerName));
      top.appendChild(info);

      top.appendChild(
        createEl("span", statusPillClass(job.statusIndex), statuses[job.statusIndex] || statuses[0])
      );
      li.appendChild(top);

      if (job.notes) {
        li.appendChild(createEl("p", "admin-job-notes", job.notes));
      }

      const actions = createEl("div", "admin-job-actions");

      const advanceBtn = createEl(
        "button",
        job.statusIndex < 2 ? "btn btn--primary btn--sm" : "btn btn--secondary btn--sm"
      );
      advanceBtn.type = "button";
      if (job.statusIndex === 0) advanceBtn.textContent = t("startWorkBtn");
      else if (job.statusIndex === 1) advanceBtn.textContent = t("markReadyBtn");
      else advanceBtn.textContent = t("resetReceivedBtn");

      advanceBtn.addEventListener("click", () => {
        job.statusIndex = (job.statusIndex + 1) % statuses.length;
        saveJobsState();
        renderTrackerAdmin();
        renderTrackerCustomer();
        notify("Ticket #" + job.id + " updated to " + statuses[job.statusIndex]);
      });

      const waAlert = createEl(
        "a",
        job.statusIndex === 2 ? "btn btn--whatsapp btn--sm" : "btn btn--secondary btn--sm",
        t("sendPickupAlertBtn")
      );
      waAlert.href = buildPickupAlertUrl(job);
      waAlert.target = "_blank";
      waAlert.rel = "noopener noreferrer";

      actions.appendChild(advanceBtn);
      actions.appendChild(waAlert);
      li.appendChild(actions);
      listEl.appendChild(li);
    });
  }

  function initTrackerDemo() {
    const savedJobs = storage.getJson(STORAGE_KEYS.jobs, null);
    if (Array.isArray(savedJobs) && savedJobs.length > 0) {
      state.jobs = savedJobs;
    } else {
      state.jobs = getDefaultJobs(state.config);
      saveJobsState();
    }

    state.selectedTicketId = state.jobs[0].id;
    document.getElementById("ticket-lookup-input").value = String(state.selectedTicketId);

    document
      .getElementById("tracker-mode-customer")
      .addEventListener("click", () => setTrackerMode("customer"));
    document
      .getElementById("tracker-mode-admin")
      .addEventListener("click", () => setTrackerMode("admin"));

    document.getElementById("tracker-lookup-form").addEventListener("submit", (event) => {
      event.preventDefault();
      const raw = document.getElementById("ticket-lookup-input").value;
      const numeric = parseInt(String(raw).replace(/[^\d]/g, ""), 10);
      state.selectedTicketId = Number.isNaN(numeric) ? -1 : numeric;
      renderTrackerCustomer();
    });

    document.getElementById("add-job-form").addEventListener("submit", (event) => {
      event.preventDefault();
      const customerInput = document.getElementById("new-job-customer");
      const itemInput = document.getElementById("new-job-item");
      const priceInput = document.getElementById("new-job-price");
      const notesInput = document.getElementById("new-job-notes");

      const customerName = customerInput.value.trim();
      const item = itemInput.value.trim();
      const price = Math.max(0, Math.round(Number(priceInput.value) || 0));
      const notes = notesInput.value.trim();

      if (!customerName || !item) {
        notify("Please enter a customer name and item.");
        return;
      }

      const maxId = state.jobs.reduce((max, j) => Math.max(max, j.id), 100);
      const newJob = {
        id: maxId + 1,
        customerName: customerName,
        item: item,
        statusIndex: 0,
        price: price,
        notes: notes || "Job checked in at " + state.shopName + "."
      };

      state.jobs.unshift(newJob);
      state.selectedTicketId = newJob.id;
      document.getElementById("ticket-lookup-input").value = String(newJob.id);
      saveJobsState();
      renderTrackerAdmin();
      renderTrackerCustomer();

      event.target.reset();
      notify("Created Ticket #" + newJob.id + " for " + customerName);
    });

    document.getElementById("reset-jobs-btn").addEventListener("click", () => {
      state.jobs = getDefaultJobs(state.config);
      state.selectedTicketId = state.jobs[0].id;
      document.getElementById("ticket-lookup-input").value = String(state.selectedTicketId);
      saveJobsState();
      renderTrackerAdmin();
      renderTrackerCustomer();
      notify("Sample repair jobs restored");
    });

    renderTrackerCustomer();
    renderTrackerAdmin();
  }

  /* ------------------------------------------------------------------------
     15. Client Cloner Modal ("Setup New Client")
  ------------------------------------------------------------------------ */
  function initClientCloner() {
    const dialog = document.getElementById("cloner-dialog");
    const openBtn = document.getElementById("open-cloner-btn");
    const closeBtn = document.getElementById("close-cloner-btn");
    const form = document.getElementById("cloner-form");
    const downloadBtn = document.getElementById("cloner-download-btn");
    const addServiceBtn = document.getElementById("cloner-add-service-btn");

    const nameInput = document.getElementById("cloner-business-name");
    const taglineInput = document.getElementById("cloner-tagline");
    const waInput = document.getElementById("cloner-whatsapp");
    const tabSelect = document.getElementById("cloner-default-tab");
    const colorInput = document.getElementById("cloner-accent-color");
    const hexReadout = document.getElementById("cloner-accent-hex");
    const swatches = Array.from(document.querySelectorAll("#cloner-accent-presets .color-swatch"));
    const servicesListEl = document.getElementById("cloner-services-list");

    const modal = bindAnimatedDialog(dialog, closeBtn);

    function syncColorUI(hex) {
      const normalized = /^#[0-9a-fA-F]{6}$/.test(hex) ? hex.toLowerCase() : "#155eef";
      colorInput.value = normalized;
      hexReadout.textContent = normalized.toUpperCase();
      swatches.forEach((btn) => {
        btn.setAttribute("aria-pressed", String((btn.dataset.color || "").toLowerCase() === normalized));
      });
    }

    function createServiceRow(svc) {
      const row = createEl("div", "cloner-service-row");

      const titleInput = document.createElement("input");
      titleInput.type = "text";
      titleInput.className = "cloner-service-name";
      titleInput.placeholder = t("clonerServiceNamePh");
      titleInput.value = svc.name || "";
      titleInput.maxLength = 40;
      titleInput.setAttribute("aria-label", "Service name");

      const priceInput = document.createElement("input");
      priceInput.type = "number";
      priceInput.className = "cloner-service-price";
      priceInput.min = "0";
      priceInput.max = "99999";
      priceInput.step = "1";
      priceInput.value = String(svc.price !== undefined ? svc.price : 40);
      priceInput.setAttribute("aria-label", "Service price in Euros");

      const removeBtn = createEl("button", "skip-btn", "×");
      removeBtn.type = "button";
      removeBtn.setAttribute("aria-label", "Remove service");
      removeBtn.addEventListener("click", () => {
        if (servicesListEl.children.length <= 1) {
          notify("Keep at least one service in the calculator.");
          return;
        }
        row.remove();
      });

      const descInput = document.createElement("input");
      descInput.type = "text";
      descInput.className = "cloner-service-desc";
      descInput.placeholder = t("clonerServiceDescPh");
      descInput.value = svc.description || "";
      descInput.maxLength = 80;
      descInput.setAttribute("aria-label", "Service description");

      row.appendChild(titleInput);
      row.appendChild(priceInput);
      row.appendChild(removeBtn);
      row.appendChild(descInput);
      return row;
    }

    function populateClonerForm() {
      const cfg = state.config;
      nameInput.value = state.shopName || cfg.businessName;
      taglineInput.value = cfg.tagline || (cfg.hero && cfg.hero.subheadline) || "";
      waInput.value = formatDisplayPhone(cfg.whatsappNumber || "+35699123456");
      tabSelect.value = cfg.defaultTab || state.activeTab || "queue";
      syncColorUI(cfg.accentColor || "#155eef");

      servicesListEl.textContent = "";
      (cfg.quoteDemo.services || []).forEach((svc) => {
        servicesListEl.appendChild(createServiceRow(svc));
      });
    }

    function buildClonedConfig() {
      const cfg = state.config;
      const bizName = nameInput.value.trim() || cfg.businessName;
      const tagline = taglineInput.value.trim() || DEFAULT_CONFIG.tagline;
      const waDigits = sanitizePhone(waInput.value) || sanitizePhone(DEFAULT_CONFIG.whatsappNumber);
      const formattedWa = "+" + waDigits;
      const defaultTab = ["queue", "quote", "tracker"].includes(tabSelect.value)
        ? tabSelect.value
        : "queue";
      const accentColor = /^#[0-9a-fA-F]{6}$/.test(colorInput.value)
        ? colorInput.value.toLowerCase()
        : "#155eef";

      const services = [];
      Array.from(servicesListEl.querySelectorAll(".cloner-service-row")).forEach((row, idx) => {
        const name = row.querySelector(".cloner-service-name").value.trim();
        const price = Math.max(0, Math.round(Number(row.querySelector(".cloner-service-price").value) || 0));
        const desc = row.querySelector(".cloner-service-desc").value.trim();
        if (!name) return;
        const existing = (cfg.quoteDemo.services || []).find(
          (s) => s.name.toLowerCase() === name.toLowerCase()
        );
        const item = {
          id: slugify(name, "service-" + (idx + 1)),
          name: name,
          description: desc,
          price: price
        };
        if (existing && existing.nameMt && existing.name === name) item.nameMt = existing.nameMt;
        if (existing && existing.descriptionMt && existing.description === desc) {
          item.descriptionMt = existing.descriptionMt;
        }
        services.push(item);
      });

      const finalServices = services.length > 0 ? services : cfg.quoteDemo.services;

      return deepMerge(cfg, {
        businessName: bizName,
        defaultDemoShopName: bizName,
        tagline: tagline,
        accentColor: accentColor,
        defaultTab: defaultTab,
        whatsappNumber: formattedWa,
        hero: Object.assign({}, cfg.hero, {
          subheadline: tagline
        }),
        quoteDemo: Object.assign({}, cfg.quoteDemo, {
          services: finalServices
        })
      });
    }

    openBtn.addEventListener("click", () => {
      populateClonerForm();
      modal.open();
    });

    colorInput.addEventListener("input", () => syncColorUI(colorInput.value));

    swatches.forEach((btn) => {
      btn.addEventListener("click", () => syncColorUI(btn.dataset.color));
    });

    addServiceBtn.addEventListener("click", () => {
      const row = createServiceRow({ name: "", description: "", price: 40 });
      servicesListEl.appendChild(row);
      row.querySelector(".cloner-service-name").focus();
    });

    form.addEventListener("submit", (event) => {
      event.preventDefault();
      const cloned = buildClonedConfig();
      state.config = cloned;
      storage.setJson(STORAGE_KEYS.customConfig, cloned);

      applyAccentColor(cloned.accentColor);
      applyConfigAndLanguage();
      setShopName(cloned.businessName, true);
      if (state.activateTabFn) {
        state.activateTabFn(cloned.defaultTab, false);
      }
      renderQuoteOptions();
      updateQuoteSummary(false);

      modal.close();
      notify(t("clonerAppliedToast", { shop: cloned.businessName }));
    });

    downloadBtn.addEventListener("click", () => {
      const cloned = buildClonedConfig();
      const jsonText = JSON.stringify(cloned, null, 2) + "\n";
      const blob = new Blob([jsonText], { type: "application/json" });
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = "config.json";
      document.body.appendChild(a);
      a.click();
      a.remove();
      window.setTimeout(() => URL.revokeObjectURL(url), 1000);
      notify(t("clonerDownloadedToast", { shop: cloned.businessName }));
    });
  }

  /* ------------------------------------------------------------------------
     16. Global Reset & Bootstrap
  ------------------------------------------------------------------------ */
  function initResetAll() {
    document.getElementById("reset-all-btn").addEventListener("click", () => {
      storage.remove(STORAGE_KEYS.customConfig);
      storage.remove(STORAGE_KEYS.shopName);
      storage.remove(STORAGE_KEYS.queue);
      storage.remove(STORAGE_KEYS.quote);
      storage.remove(STORAGE_KEYS.jobs);

      state.config = deepMerge(DEFAULT_CONFIG, state.baseConfig);
      applyAccentColor(state.config.accentColor || "#155eef");

      state.queue = getDefaultQueueState(state.config);
      state.quote = getDefaultQuoteState(state.config);
      state.jobs = getDefaultJobs(state.config);
      state.selectedTicketId = state.jobs[0].id;

      document.getElementById("demo-shop-input").value = "";
      document.getElementById("ticket-lookup-input").value = String(state.selectedTicketId);

      applyConfigAndLanguage();
      setShopName("", false);
      notify("All live demo data reset to defaults");
    });
  }

  async function loadConfig() {
    if (window.location.protocol === "file:") {
      return DEFAULT_CONFIG;
    }
    try {
      const response = await window.fetch("./config.json", { cache: "no-cache" });
      if (!response.ok) return DEFAULT_CONFIG;
      const loaded = await response.json();
      return deepMerge(DEFAULT_CONFIG, loaded);
    } catch (_) {
      return DEFAULT_CONFIG;
    }
  }

  async function bootstrap() {
    initThemeToggle();
    initPwa();
    initLanguageToggle();

    const fetched = await loadConfig();
    state.baseConfig = fetched;

    const customOverride = storage.getJson(STORAGE_KEYS.customConfig, null);
    state.config = customOverride ? deepMerge(fetched, customOverride) : fetched;

    applyAccentColor(state.config.accentColor || "#155eef");
    initCustomizer();
    initDemoTabs();
    initQueueDemo();
    initQuoteDemo();
    initTrackerDemo();
    initClientCloner();
    initResetAll();
    applyConfigAndLanguage();
  }

  document.addEventListener("DOMContentLoaded", bootstrap);
})();
