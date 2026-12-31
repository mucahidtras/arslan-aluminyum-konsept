(() => {
  "use strict";

  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
  const header = document.getElementById("site-header");
  const menuToggle = document.getElementById("menu-toggle");
  const mobileNav = document.getElementById("mobile-nav");

  /* ---------- Authentic Arslan EPD Product Data ---------- */
  const EPD_DATA = {
    "green-billet": {
      code: "EPD-IES-0026303_001",
      pdf: "https://www.arslanaluminyum.com/documents/2026/EPD/EPD-document-EPD-IES-0026303_001-GREEN-BILLET.pdf",
      title: {
        tr: "Yeşil Billet (Min. %80 Geri Dönüşüm)",
        en: "Green Billet (Min. 80% Recycled)"
      },
      caption: {
        tr: "Yüksek geri dönüşümlü düşük karbonlu döküm dokusu",
        en: "High-recycled-content low-carbon billet finish"
      },
      desc: {
        tr: "Avrupa Birliği SKDM (CBAM) hedefleri ve düşük gömülü karbonlu mimari/endüstriyel projeler için üretilen, minimum %80 geri dönüştürülmüş alüminyum içerikli birincil kalitede biyet serisi.",
        en: "Low-carbon billet series containing a minimum of 80% recycled aluminum, certified for EU CBAM compliance and low-embodied-carbon architectural and industrial projects."
      },
      std: {
        tr: "ASI Performans Standardı · EPD",
        en: "ASI Performance Standard · EPD"
      },
      app: {
        tr: "Solar, cephe ve otomotiv ekstrüzyonu",
        en: "Solar, facade, and automotive extrusion"
      }
    },
    "primer-billet": {
      code: "EPD-IES-0018615_003",
      pdf: "https://www.arslanaluminyum.com/documents/2026/EPD/EPD-document-EPD-IES-0018615_003-PRIMER-BILLET.pdf",
      title: {
        tr: "Primer Alüminyum Billet",
        en: "Primary Aluminum Billet"
      },
      caption: {
        tr: "Homojen metalurjik yapılı parlak birincil biyet yüzeyi",
        en: "Homogeneous metallurgical grain primary billet finish"
      },
      desc: {
        tr: "Dar alaşım toleransları ve yüksek yüzey kalitesi gerektiren hassas ekstrüzyon hatları için Bilecik dökümhanemizde üretilen birincil alüminyum biyetler.",
        en: "Primary aluminum billets cast in Bilecik for precision extrusion lines requiring tight alloy tolerances and demanding surface quality."
      },
      std: {
        tr: "ISO 9001 · EPD Doğrulamalı",
        en: "ISO 9001 · EPD Verified"
      },
      app: {
        tr: "Hassas sanayi ve özel profil üretimi",
        en: "Precision industrial and custom profiles"
      }
    },
    "mill-finish": {
      code: "EPD-IES-0018614_003",
      pdf: "https://www.arslanaluminyum.com/documents/2026/EPD/EPD-document-EPD-IES-0018614_003-MILL-FINISH-PROFILE.pdf",
      title: {
        tr: "Ham Alüminyum Profil (Mill Finish)",
        en: "Mill Finish Aluminum Profile"
      },
      caption: {
        tr: "Ekstrüzyon çıkışlı doğal mat metalik yüzey",
        en: "As-extruded natural matte metallic finish"
      },
      desc: {
        tr: "İleri işleme, CNC kesim, kaynak veya müşterinin kendi yüzey işlem hatları için yüksek boyutsal kararlılığa sahip ham ekstrüzyon profilleri.",
        en: "High-dimensional-stability raw extruded profiles ready for CNC machining, fabrication, or downstream coating lines."
      },
      std: {
        tr: "TS EN 755-1 · EPD Doğrulamalı",
        en: "TS EN 755-1 · EPD Verified"
      },
      app: {
        tr: "Solar montaj, makine ve taşımacılık",
        en: "Solar mounting, machinery, and transport"
      }
    },
    anodized: {
      code: "EPD-IES-0018597_003",
      pdf: "https://www.arslanaluminyum.com/documents/2026/EPD/EPD-document-EPD-IES-0018597_003-ANODIZED.pdf",
      title: {
        tr: "Anodize (Eloksal) Profil",
        en: "Anodized Aluminum Profile"
      },
      caption: {
        tr: "Korozyona dayanıklı şampanya/gümüş eloksal kaplama",
        en: "Corrosion-resistant champagne and silver anodized surface"
      },
      desc: {
        tr: "Dış cephe koşullarına ve UV etkisine karşı üstün direnç sağlayan, QUALANOD belgeli homojen anodize (eloksal) yüzeyli mimari profiller.",
        en: "QUALANOD-certified architectural profiles with uniform anodized protection engineered for long-term exterior weather and UV resistance."
      },
      std: {
        tr: "QUALANOD · EPD Doğrulamalı",
        en: "QUALANOD · EPD Verified"
      },
      app: {
        tr: "Giydirme cephe ve güneş kırıcı sistemler",
        en: "Curtain walls and architectural louvers"
      }
    },
    "powder-coated": {
      code: "EPD-IES-0008158_003",
      pdf: "https://www.arslanaluminyum.com/documents/2026/EPD/EPD-document-EPD-IES-0008158_003-en-POWDER-COATED.pdf",
      title: {
        tr: "Toz Boyalı Alüminyum Profil",
        en: "Powder-Coated Aluminum Profile"
      },
      caption: {
        tr: "QUALICOAT onaylı antrasit elektrostatik toz boya dokusu",
        en: "QUALICOAT-approved architectural electrostatic powder coat"
      },
      desc: {
        tr: "Geniş RAL renk yelpazesinde homojen kalınlık ve yüksek yapışma dayanımı sunan, QUALICOAT sertifikalı elektrostatik toz boyalı profiller.",
        en: "QUALICOAT-certified electrostatic powder-coated profiles delivering uniform film thickness and high adhesion across architectural RAL palettes."
      },
      std: {
        tr: "QUALICOAT · EPD Doğrulamalı",
        en: "QUALICOAT · EPD Verified"
      },
      app: {
        tr: "Doğrama, kapı-pencere ve dış cephe",
        en: "Fenestration, doors, and exterior facades"
      }
    }
  };

  /* ---------- Authentic Authorized Dealers ---------- */
  const DEALERS = [
    { name: "ALTAN", city: "İstanbul", phone: "0 216 352 36 22" },
    { name: "MESA", city: "İstanbul", phone: "0 216 420 91 93" },
    { name: "STAR ALÜMİNYUM", city: "İstanbul", phone: "0 212 224 95 37" },
    { name: "TAN GRUP", city: "İstanbul", phone: "0 554 533 19 08" },
    { name: "YAPIM ALÜMİNYUM", city: "İstanbul", phone: "0 212 224 35 75" },
    { name: "ÖZ ALÜMİNYUM", city: "Ankara", phone: "0 312 350 30 05" },
    { name: "SE-ER METAL", city: "Bursa", phone: "0 224 249 45 38" },
    { name: "TÜZÜN TİCARET", city: "Bursa", phone: "0 224 718 56 57" },
    { name: "EROĞLU ALÜMİNYUM", city: "Eskişehir", phone: "0 222 220 09 34" },
    { name: "KAYNAK METAL", city: "Denizli", phone: "0 258 269 20 45" },
    { name: "BULSAM METAL", city: "Samsun", phone: "0 362 266 93 17" },
    { name: "KÜÇÜKLER ALÜMİNYUM", city: "İzmit", phone: "0 262 229 57 77" },
    { name: "KOÇ ALÜMİNYUM", city: "Yalova", phone: "0 226 812 83 75" },
    { name: "PAKCAM YAPI", city: "Balıkesir", phone: "0 266 245 92 75" }
  ];

  /* ---------- Bilingual Dictionary (TR / EN) ---------- */
  const I18N = {
    tr: {
      skip: "Ana içeriğe geç",
      navScale: "Ölçek",
      navEpd: "Ürün ve EPD",
      navSustain: "Sürdürülebilirlik",
      navDealers: "Bayi Ağı",
      navContact: "İletişim",
      heroTitle: "1970'ten bugüne alüminyumda entegre sanayi gücü",
      heroLead: "Bilecik'teki üç fabrikamızda dökümden ekstrüzyona uzanan yarım asırlık deneyimi; bugün ASI sertifikalı Yeşil Billet ve 5 EPD belgeli üretimle geleceğe taşıyoruz.",
      heroCta: "Ürün ve EPD sistemini keşfet",
      scaleHeading: "Yarım asırlık sanayi disiplini. Uluslararası ihracat liderliği.",
      scaleBody: "1970 yılında Mehmet Arslan tarafından temelleri atılan Arslan Alüminyum A.Ş., dökümden ekstrüzyona ve yüzey işlem hatlarına kadar her aşamayı Bilecik 1. ve 2. Organize Sanayi Bölgelerindeki üç fabrikasında yönetir. Üretim gücümüzü son dört yıldır kesintisiz biçimde ISO 500 listesindeki yerimizle tescilliyoruz.",
      f1Label: "Kuruluş yılı",
      f2Label: "ISO 500 sıralaması (2025)",
      f2Val: "355. sıra",
      f3Label: "Entegre üretim tesisi",
      f3Val: "3 Fabrika · Bilecik",
      f4Label: "İDDMİB İhracat Ödülü",
      f4Val: "Döküm Mamülleri 1.'si",
      iso2022: "147. sıra",
      iso2023: "244. sıra",
      iso2024: "276. sıra",
      iso2025: "355. sıra",
      epdHeading: "Beş doğrulanmış EPD belgesi. Tek etkileşimli karşılaştırma.",
      epdBody: "Avrupalı mimari, otomotiv ve güneş enerjisi projeleri için karbon şeffaflığı belgeli ürün gruplarımızı ve yüzey işlem seçeneklerimizi inceleyin.",
      tabGreen: "Yeşil Billet %80+",
      tabPrimer: "Primer Billet",
      tabMill: "Ham Profil",
      tabAnodized: "Anodize Profil",
      tabPowder: "Toz Boyalı Profil",
      specCodeLabel: "EPD kayıt numarası",
      specStdLabel: "Doğrulanan standart",
      specAppLabel: "Öne çıkan uygulama",
      epdPdfCta: "Resmi EPD belgesini aç (PDF)",
      sustainHeading: "ASI Performans Standardı ile kanıtlanmış döngüsel üretim",
      sustainBody: "Aluminium Stewardship Initiative (ASI) belgesi, sorumlu hammadde tedarikinden düşük karbonlu ergitme ve atık yönetimine kadar tüm değer zincirimizi küresel ölçekte doğrular. 2024 Sürdürülebilirlik Raporumuzu doğrudan inceleyebilirsiniz.",
      asiCta: "ASI sertifikasını indir",
      rep2024Cta: "2024 Sürdürülebilirlik Raporu →",
      certsTitle: "Kalite ve yüzey sertifikaları",
      c9001: "Kalite yönetim sistemi",
      c14001: "Çevre yönetim sistemi",
      c45001: "İş sağlığı ve güvenliği",
      c50001: "Enerji yönetim sistemi",
      c27001: "Bilgi güvenliği sistemi",
      cQualanod: "Eloksal yüzey kalite belgesi",
      cQualicoat: "Toz boya yüzey kalite belgesi",
      fairsTitle: "Uluslararası fuar takvimi",
      fair1Meta: "6-8 Ekim 2026 · Düsseldorf",
      fair1Desc: "Üretim gücümüzü ve sürdürülebilirlik vizyonumuzu küresel alüminyum pazarıyla buluşturduk.",
      fair2Meta: "23-25 Haziran 2026 · Münih",
      fair2Desc: "Solar montaj profilleri ve düşük karbonlu ekstrüzyon çözümlerimizi sergiledik.",
      fair3Meta: "18-20 Eylül 2025 · İstanbul",
      fair3Desc: "Yüksek geri dönüşüm oranlı biyet ve döküm teknolojilerimizi tanıttık.",
      fair4Meta: "27-30 Mayıs 2024 · Doha",
      fair4Desc: "Körfez ve Orta Doğu mimari proje ağımızla doğrudan iş görüşmeleri gerçekleştirdik.",
      dealersHeading: "Türkiye geneli yetkili bayi ağı ve dijital başvuru",
      dealersBody: "Çıktı ve faks gerektirmeyen yeni başvuru deneyimiyle bayilerimize saniyeler içinde ulaşın veya doğrudan online bayilik talebi oluşturun.",
      allCities: "Tümü",
      dFormTitle: "Online bayilik başvurusu",
      dlCompany: "Firma ünvanı",
      pCompany: "Örn. Marmara Yapı A.Ş.",
      dlName: "Yetkili adı soyadı",
      pName: "Ad Soyad",
      dlCity: "Şehir",
      pCity: "Örn. İzmir",
      dlEmail: "Kurumsal e-posta",
      pEmail: "isim@sirket.com",
      dlPhone: "Telefon",
      pPhone: "05XX XXX XX XX",
      dlNote: "Aylık tahmini talep ve bölge",
      pNote: "Profil grubu, tonaj ve dağıtım bölgeniz",
      dlSubmit: "Online başvuruyu gönder",
      dlError: "Lütfen tüm zorunlu alanları doldurun.",
      dlSuccess: "Başvuru taslağınız hazırlandı. Satış ekibimiz 24 saat içinde satis@arslanaluminyum.com üzerinden dönüş yapar.",
      contactHeading: "Dört lokasyonda entegre iletişim",
      contactBody: "Satış, ihracat, EPD dokümantasyonu ve teknik destek için İstanbul merkez ofisimize veya Bilecik fabrikalarımıza doğrudan ulaşabilirsiniz.",
      locHq: "İstanbul Merkez",
      locF1: "1. Fabrika · Bilecik",
      locF2: "2. Fabrika · Bilecik",
      locF3: "3. Fabrika · Bilecik",
      groupNote: "Arslan Alüminyum A.Ş., bir Arslan Alüminyum Holding A.Ş. kuruluşudur (Genmor Alüminyum · Arslan Turizm).",
      copyright: "© Arslan Alüminyum A.Ş. Konsept Vitrin Tasarımı."
    },
    en: {
      skip: "Skip to main content",
      navScale: "Scale",
      navEpd: "Products & EPD",
      navSustain: "Sustainability",
      navDealers: "Dealers",
      navContact: "Contact",
      heroTitle: "Integrated aluminum manufacturing since 1970",
      heroLead: "More than five decades of casting and extrusion across three Bilecik factories, now advancing into ASI-certified Green Billet and five EPD-verified product lines.",
      heroCta: "Explore products and EPD",
      scaleHeading: "Five decades of industrial discipline. Export leadership.",
      scaleBody: "Founded in 1970 by Mehmet Arslan, Arslan Alüminyum A.Ş. manages every stage from casting to extrusion and surface finishing across three factories in Bilecik Organized Industrial Zones, consistently ranked inside Türkiye's ISO 500.",
      f1Label: "Founded",
      f2Label: "ISO 500 ranking (2025)",
      f2Val: "Rank 355",
      f3Label: "Integrated facilities",
      f3Val: "3 Plants · Bilecik",
      f4Label: "İDDMİB Export Award",
      f4Val: "1st in Cast Products",
      iso2022: "Rank 147",
      iso2023: "Rank 244",
      iso2024: "Rank 276",
      iso2025: "Rank 355",
      epdHeading: "Five verified EPD declarations. One interactive view.",
      epdBody: "Compare our carbon-transparent aluminum product lines and certified architectural surface finishes built for European solar, facade, and industrial partners.",
      tabGreen: "Green Billet 80%+",
      tabPrimer: "Primary Billet",
      tabMill: "Mill Finish",
      tabAnodized: "Anodized Profile",
      tabPowder: "Powder-Coated",
      specCodeLabel: "EPD registration code",
      specStdLabel: "Certified standard",
      specAppLabel: "Primary application",
      epdPdfCta: "Open official EPD (PDF)",
      sustainHeading: "Circular production proven by the ASI Performance Standard",
      sustainBody: "Certification under the Aluminium Stewardship Initiative (ASI) verifies our entire value chain from responsible sourcing to low-carbon melting and emissions governance. Access our 2024 Sustainability Report directly.",
      asiCta: "Download ASI certificate",
      rep2024Cta: "2024 Sustainability Report →",
      certsTitle: "Quality and surface certifications",
      c9001: "Quality management system",
      c14001: "Environmental management system",
      c45001: "Occupational health and safety",
      c50001: "Energy management system",
      c27001: "Information security system",
      cQualanod: "Anodized finish quality mark",
      cQualicoat: "Powder-coating quality mark",
      fairsTitle: "International trade fairs",
      fair1Meta: "Oct 6-8, 2026 · Düsseldorf",
      fair1Desc: "Presenting our manufacturing capacity and sustainability vision to the global aluminum industry.",
      fair2Meta: "Jun 23-25, 2026 · Munich",
      fair2Desc: "Showcasing solar mounting extrusions and low-carbon profile solutions.",
      fair3Meta: "Sep 18-20, 2025 · Istanbul",
      fair3Desc: "Highlighting high-recycled-content billet casting technologies.",
      fair4Meta: "May 27-30, 2024 · Doha",
      fair4Desc: "Building architectural supply partnerships across Gulf and Middle East markets.",
      dealersHeading: "Nationwide dealer network and digital application",
      dealersBody: "Find authorized dealers instantly with zero print-and-fax friction, or submit a digital partnership inquiry directly online.",
      allCities: "All",
      dFormTitle: "Online dealer application",
      dlCompany: "Company name",
      pCompany: "e.g. Horizon Building Systems",
      dlName: "Contact full name",
      pName: "Full name",
      dlCity: "City",
      pCity: "e.g. Izmir",
      dlEmail: "Business email",
      pEmail: "name@company.com",
      dlPhone: "Phone",
      pPhone: "+90 5XX XXX XX XX",
      dlNote: "Estimated monthly tonnage and region",
      pNote: "Profile lines, monthly volume, and distribution area",
      dlSubmit: "Submit online application",
      dlError: "Please complete all required fields.",
      dlSuccess: "Application prepared. Our sales team responds within 24 hours via satis@arslanaluminyum.com.",
      contactHeading: "Connected across four integrated locations",
      contactBody: "Contact our Istanbul headquarters or Bilecik manufacturing plants directly for sales, export schedules, and EPD documentation.",
      locHq: "Istanbul Headquarters",
      locF1: "Plant 1 · Bilecik",
      locF2: "Plant 2 · Bilecik",
      locF3: "Plant 3 · Bilecik",
      groupNote: "Arslan Alüminyum A.Ş. is a subsidiary of Arslan Alüminyum Holding A.Ş. (Genmor Alüminyum · Arslan Turizm).",
      copyright: "© Arslan Alüminyum A.Ş. Concept Showcase."
    }
  };

  let currentLang = "tr";
  let currentEpd = "green-billet";
  let currentCity = "ALL";

  /* ---------- EPD Explorer ---------- */
  const swatchPlate = document.getElementById("swatch-plate");
  const swatchCaption = document.getElementById("swatch-caption");
  const epdTitle = document.getElementById("epd-title");
  const epdDesc = document.getElementById("epd-desc");
  const epdCode = document.getElementById("epd-code");
  const epdStd = document.getElementById("epd-std");
  const epdApp = document.getElementById("epd-app");
  const epdPdfLink = document.getElementById("epd-pdf-link");

  function renderEpd(key) {
    currentEpd = key;
    const item = EPD_DATA[key];
    swatchPlate.setAttribute("data-finish", key);
    swatchCaption.textContent = item.caption[currentLang];
    epdTitle.textContent = item.title[currentLang];
    epdDesc.textContent = item.desc[currentLang];
    epdCode.textContent = item.code;
    epdStd.textContent = item.std[currentLang];
    epdApp.textContent = item.app[currentLang];
    epdPdfLink.setAttribute("href", item.pdf);
  }

  document.querySelectorAll(".epd-tab").forEach((btn) => {
    btn.addEventListener("click", () => {
      document.querySelectorAll(".epd-tab").forEach((t) => {
        const active = t === btn;
        t.classList.toggle("is-active", active);
        t.setAttribute("aria-selected", String(active));
      });
      renderEpd(btn.dataset.epd);
    });
  });

  /* ---------- Dealer City Filter ---------- */
  const cityFilterEl = document.getElementById("city-filter");
  const dealerListEl = document.getElementById("dealer-list");
  const uniqueCities = ["ALL", ...Array.from(new Set(DEALERS.map((d) => d.city)))];

  function renderCityButtons() {
    cityFilterEl.innerHTML = "";
    uniqueCities.forEach((city) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "city-btn" + (city === currentCity ? " is-active" : "");
      btn.setAttribute("role", "tab");
      btn.setAttribute("aria-selected", String(city === currentCity));
      btn.textContent = city === "ALL" ? I18N[currentLang].allCities : city;
      btn.addEventListener("click", () => {
        currentCity = city;
        renderCityButtons();
        renderDealers();
      });
      cityFilterEl.appendChild(btn);
    });
  }

  function renderDealers() {
    dealerListEl.innerHTML = "";
    const filtered = currentCity === "ALL" ? DEALERS : DEALERS.filter((d) => d.city === currentCity);
    filtered.forEach((d) => {
      const li = document.createElement("li");
      li.className = "dealer-row";
      const name = document.createElement("strong");
      name.textContent = d.name;
      const city = document.createElement("span");
      city.className = "dealer-city";
      city.textContent = d.city;
      const phone = document.createElement("a");
      phone.className = "dealer-phone";
      phone.href = `tel:${d.phone.replace(/\D/g, "")}`;
      phone.textContent = d.phone;
      li.append(name, city, phone);
      dealerListEl.appendChild(li);
    });
  }

  /* ---------- Language Switcher ---------- */
  const dealerStatus = document.getElementById("dealer-status");

  function applyLanguage(lang) {
    currentLang = lang === "en" ? "en" : "tr";
    document.documentElement.lang = currentLang;
    const dict = I18N[currentLang];
    document.querySelectorAll("[data-i18n]").forEach((el) => {
      const k = el.dataset.i18n;
      if (dict[k]) el.textContent = dict[k];
    });
    document.querySelectorAll("[data-i18n-placeholder]").forEach((el) => {
      const k = el.dataset.i18nPlaceholder;
      if (dict[k]) el.setAttribute("placeholder", dict[k]);
    });
    if (dealerStatus.dataset.state) {
      dealerStatus.textContent = dict[dealerStatus.dataset.state] || "";
    }
    document.querySelectorAll(".lang-btn").forEach((btn) => {
      const active = btn.dataset.lang === currentLang;
      btn.classList.toggle("is-active", active);
      btn.setAttribute("aria-pressed", String(active));
    });
    renderEpd(currentEpd);
    renderCityButtons();
  }

  document.querySelectorAll(".lang-btn").forEach((btn) => {
    btn.addEventListener("click", () => applyLanguage(btn.dataset.lang));
  });

  /* ---------- Mobile Menu ---------- */
  menuToggle.addEventListener("click", () => {
    const expanded = menuToggle.getAttribute("aria-expanded") === "true";
    menuToggle.setAttribute("aria-expanded", String(!expanded));
    mobileNav.hidden = expanded;
  });
  mobileNav.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      menuToggle.setAttribute("aria-expanded", "false");
      mobileNav.hidden = true;
    });
  });

  /* ---------- Dealer Form Validation ---------- */
  const dealerForm = document.getElementById("dealer-form");
  dealerForm.addEventListener("submit", (e) => {
    e.preventDefault();
    if (!dealerForm.checkValidity()) {
      dealerStatus.dataset.state = "dlError";
      dealerStatus.textContent = I18N[currentLang].dlError;
      return;
    }
    dealerStatus.dataset.state = "dlSuccess";
    dealerStatus.textContent = I18N[currentLang].dlSuccess;
    dealerForm.reset();
  });

  /* ---------- Lerped Scroll Engine (--sc-p) ---------- */
  const acts = Array.from(document.querySelectorAll("[data-sc-act]")).map((el) => ({
    el,
    current: 0,
    target: 0
  }));

  function updateHeader() {
    header.classList.toggle("is-scrolled", window.scrollY > 32);
  }

  function computeTargets() {
    const vh = window.innerHeight || 1;
    acts.forEach((act) => {
      const rect = act.el.getBoundingClientRect();
      if (act.el.dataset.scAct === "hero") {
        const travel = Math.max(rect.height - vh, 1);
        act.target = Math.min(1, Math.max(0, -rect.top / travel));
      } else {
        const total = Math.max(rect.height + vh * 0.25, 1);
        act.target = Math.min(1, Math.max(0, (vh - rect.top) / total));
      }
    });
  }

  let rafId = null;
  function tick() {
    let moving = false;
    acts.forEach((act) => {
      const delta = act.target - act.current;
      if (Math.abs(delta) > 0.001) {
        act.current += delta * 0.16;
        act.el.style.setProperty("--sc-p", act.current.toFixed(4));
        moving = true;
      }
    });
    rafId = moving ? window.requestAnimationFrame(tick) : null;
  }

  function onScroll() {
    updateHeader();
    if (reducedMotion.matches) return;
    computeTargets();
    if (!rafId) rafId = window.requestAnimationFrame(tick);
  }

  /* ---------- Init ---------- */
  renderEpd("green-billet");
  renderCityButtons();
  renderDealers();
  updateHeader();
  if (!reducedMotion.matches) {
    computeTargets();
    acts.forEach((act) => {
      act.current = act.target;
      act.el.style.setProperty("--sc-p", act.current.toFixed(4));
    });
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });
  }
})();
