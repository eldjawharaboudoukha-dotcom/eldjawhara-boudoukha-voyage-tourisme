(() => {
  const C = window.SITE;
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const esc = (v) => String(v ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

  /* ---------- i18n (Arabic is the source text in the HTML) ---------- */
  const FR = {
    brand: "El Djawhara Boudoukha", nav1: "Destinations", nav2: "Offres", pb_t: "Le prix de chaque voyage dépend de la saison et du nombre de personnes", pb_p: "Contactez-nous maintenant : un conseiller vous donne votre meilleur prix en quelques minutes, sans engagement.", pb_call: "Appelez-nous", pb_wa: "Écrivez sur WhatsApp", nav_visa: "Visas", nav3: "Pourquoi nous", nav4: "Avis clients", nav5: "FAQ", nav6: "Contact", bookNow: "Réserver",
    heroEyebrow: "Agence de voyages agréée", heroT1: "Voyagez avec élégance,", heroT2: "vivez le voyage dont vous rêviez",
    heroLead: "De la Omra et du Hajj à Istanbul, Dubaï et Paris — nous concevons des voyages complets avec le plus haut niveau de confort et de sécurité, à des prix compétitifs.",
    heroCta1: "Découvrir les offres", heroCta2: "Obtenir une offre sur mesure", b1: "Assistance 24h/24", b2: "Conseil et prix personnalisé gratuits", b3: "Réservation sûre et rapide",
    fc1a: "Omra VIP", fc1b: "Hôtel proche du Haram", fc2a: "Istanbul · Dubaï · Paris", fc2b: "Vols directs", fc3b: "Satisfaction clients",
    s1: "Années d'expérience", s2: "Voyageurs satisfaits", s3: "Destinations dans le monde", s4: "Taux de satisfaction",
    d_eyebrow: "Nos destinations", d_t1: "Choisissez votre destination", d_t2: "préférée", d_lead: "Des lieux saints aux capitales du monde et au Sahara algérien — une destination pour chaque voyageur.",
    t_all: "Toutes", t_rel: "Hajj & Omra", t_int: "International", t_dom: "Algérie",
    o_eyebrow: "Offres exclusives", o_t1: "Forfaits voyage", o_t2: "tout compris", o_lead: "Tout en un seul forfait : vol, hôtel, transferts et accompagnement. Contactez-nous pour connaître votre prix personnalisé avant épuisement des places.",
    v_eyebrow: "Services de visas", v_t1: "Nous nous occupons de votre visa", v_t2: "de A à Z",
    v_lead: "Visa à l'arrivée, e-Visa ou Schengen : nous préparons et suivons votre dossier étape par étape pour voyager l'esprit tranquille.",
    v1c: "À l'arrivée", v1t: "Visa à l'arrivée", v1p: "Nous vous indiquons les destinations qui l'autorisent et préparons documents et frais pour un passage fluide à l'immigration.",
    v2c: "En ligne", v2t: "Visa électronique (e-Visa)", v2p: "Nous remplissons votre demande en ligne à votre place et la suivons jusqu'à la réception du visa par e-mail.",
    v3c: "Europe", v3t: "Visa Schengen", v3p: "Dossier complet : réservations vol et hébergement, assurance voyage, prise de rendez-vous et suivi jusqu'au bout.",
    v_btn: "Demander ce service", v_note: "* La décision finale d'octroi du visa revient aux autorités compétentes. Nous garantissons un dossier correct et complet.",
    w_eyebrow: "Pourquoi nous", w_t1: "Une expérience de voyage", w_t2: "haut de gamme",
    y1t: "Agence fiable et agréée", y1p: "Transparence et contrats clairs, nous vous accompagnons avant, pendant et après le voyage.",
    y2t: "Réponse rapide 24h/24", y2p: "Notre équipe répond à vos questions par WhatsApp et téléphone à tout moment.",
    y3t: "Meilleur prix garanti", y3p: "Des offres compétitives sans frais cachés, avec facilités de paiement sur certains forfaits.",
    y4t: "Hôtels soigneusement choisis", y4p: "Nous travaillons avec les meilleurs hôtels et resorts pour votre confort.",
    y5t: "Guides expérimentés", y5p: "Accompagnement religieux et touristique spécialisé pour un voyage serein et plein de sens.",
    y6t: "Transactions sécurisées", y6p: "Vos données sont protégées et nous gérons visas et assurances pour vous.",
    st_eyebrow: "Comment ça marche", st_t1: "Quatre étapes", st_t2: "vers votre voyage",
    st1t: "Choisissez la destination", st1p: "Parcourez les offres ou dites-nous votre rêve.", st2t: "Envoyez votre demande", st2p: "Remplissez le formulaire en une minute.",
    st3t: "Nous vous contactons", st3p: "Nous confirmons détails et prix et préparons votre dossier.", st4t: "Voyagez et profitez", st4p: "Nous vous accompagnons jusqu'au retour.",
    r_eyebrow: "Avis clients", r_t1: "Votre confiance", r_t2: "est notre joyau",
    f_eyebrow: "Questions fréquentes", f_t1: "Tout ce que vous", f_t2: "voulez savoir",
    q1: "Quels documents faut-il pour voyager ?", a1: "Un passeport valide (6 mois minimum), des photos biométriques et d'autres documents selon la destination. Nous vous remettons la liste complète après la réservation.",
    q2: "Gérez-vous les démarches de visa ?", a2: "Oui, nous préparons et suivons le dossier de visa pour la plupart des destinations ; le visa Omra est inclus dans nos forfaits.",
    q3: "Peut-on payer en plusieurs fois ?", a3: "Des facilités de paiement existent sur certains forfaits. Contactez-nous pour connaître les options.",
    q4: "Et si je dois annuler ?", a4: "Les conditions d'annulation dépendent de la compagnie aérienne et de l'hôtel. Nous vous les précisons avant confirmation.",
    q5: "Organisez-vous des voyages pour familles et groupes ?", a5: "Bien sûr, nous concevons des programmes sur mesure pour familles, entreprises et groupes à tarifs spéciaux.",
    c_eyebrow: "Réservez maintenant", c_t1: "Commencez votre voyage", c_t2: "aujourd'hui", c_lead: "Envoyez votre demande et un conseiller vous contactera sous quelques heures avec une offre détaillée adaptée à votre budget.",
    c_phone: "Téléphone", c_mail: "E-mail", c_addr: "Adresse", c_hours: "Horaires", ft1: "Demande de réservation", ft2: "Message / Question",
    l_name: "Nom complet *", l_phone: "Téléphone *", l_phone2: "Téléphone", l_email: "E-mail", l_offer: "Offre / Destination", l_custom: "Voyage sur mesure",
    l_adults: "Nombre d'adultes", l_kids: "Enfants (2–11 ans)", l_date: "Date de départ souhaitée", l_msg: "Remarques", l_msg2: "Votre message *",
    send_booking: "Envoyer la demande", send_msg: "Envoyer le message",
    foot_about: "Nous créons des souvenirs inoubliables grâce à des voyages conçus avec soin, de l'Algérie au monde entier.", foot1: "Liens rapides", foot2: "Nos services",
    sv1: "Omra et Hajj", sv2: "Billets d'avion", sv3: "Réservation d'hôtels", sv4: "Visas et assurances",
    copy: "El Djawhara Boudoukha Voyage Tourisme. Tous droits réservés.", adminLink: "Espace admin"
  };
  Object.assign(FR, {
    c_map: "📍 Ouvrir dans Google Maps",
    nav_al: "Algérie", al_eyebrow: "Tourisme intérieur", al_t1: "Découvrez la beauté de", al_t2: "l'Algérie",
    al_lead: "Des dunes dorées du Sahara aux oasis et cascades, des ruines romaines aux vieilles villes et ports — notre pays est un trésor à découvrir. Nous organisons pour vous des circuits en Algérie pour tous les goûts.",
    al_c1: "Sahara et dunes", al_c2: "Oasis et cascades", al_c3: "Vestiges romains", al_c4: "Vieilles villes et ports", al_cta: "Demander votre programme",
    g_eyebrow: "Album des destinations", g_t1: "Des moments qui vous attendent", g_t2: "à travers le monde",
    g1: "Masjid al-Haram – La Mecque", g2: "Pyramides d'Égypte au coucher du soleil", g3: "Désert algérien – Hoggar", g4: "Sphinx et pyramides de Gizeh", g5: "Burj Khalifa – Dubaï", g6: "Charm el-Cheikh – Resort sur la mer Rouge"
  });
  const UI = {
    ar: { from: "ابتداءً من", priceAsk: "اعرف السعر", priceOnReq: "السعر عند الاتصال", priceHint: "اتصل بنا واحصل على أفضل سعر لك", askPrice: "اطلب السعر", waPrice: "مرحبًا، أودّ معرفة سعر: ", special: "عرض خاص", day: "يوم", days: "أيام", book: "احجز الآن", cur: "دج", left: "تبقى {n} يوم للانطلاق", soon: "ينطلق قريبًا", ask: "على الطلب", discover: "اكتشف", offDiscount: "خصم", noOffers: "لا توجد عروض حالياً، تواصل معنا لعرض مخصص.", noDest: "لا توجد وجهات في هذا التصنيف.", loadErr: "تعذّر تحميل البيانات. حاول مرة أخرى لاحقًا.", sending: "جارٍ الإرسال…", okBooking: "✓ تم استلام طلبك! سنتواصل معك قريبًا لتزويدك بسعرك الخاص.", okMsg: "✓ تم إرسال رسالتك. شكرًا لتواصلك!", errReq: "يرجى تعبئة الحقول المطلوبة.", errPhone: "رقم الهاتف غير صالح.", errEmail: "البريد الإلكتروني غير صالح.", errSend: "حدث خطأ أثناء الإرسال. حاول مجددًا أو راسلنا عبر واتساب.", wait: "يرجى الانتظار قليلاً قبل إرسال طلب جديد.", cats: { religious: "حج وعمرة", international: "دولية", domestic: "الجزائر" }, waHello: "مرحبًا، أودّ الاستفسار عن رحلاتكم.", pick: "أرغب في معرفة سعر الرحلة إلى: ", askVisa: "أرغب في الاستفسار عن خدمة: ", adults: "بالغين", kids: "أطفال" },
    fr: { from: "À partir de", priceAsk: "Demander le prix", priceOnReq: "Prix sur demande", priceHint: "Appelez-nous pour obtenir votre meilleur prix", askPrice: "Demander le prix", waPrice: "Bonjour, je souhaite connaître le prix de : ", special: "Offre spéciale", day: "jour", days: "jours", book: "Réserver", cur: "DA", left: "Départ dans {n} jours", soon: "Départ imminent", ask: "Sur demande", discover: "Découvrir", offDiscount: "Remise", noOffers: "Aucune offre pour le moment, contactez-nous pour une offre sur mesure.", noDest: "Aucune destination dans cette catégorie.", loadErr: "Impossible de charger les données. Réessayez plus tard.", sending: "Envoi en cours…", okBooking: "✓ Demande reçue ! Nous vous contacterons très vite avec votre prix personnalisé.", okMsg: "✓ Message envoyé. Merci de nous avoir contactés !", errReq: "Veuillez remplir les champs obligatoires.", errPhone: "Numéro de téléphone invalide.", errEmail: "Adresse e-mail invalide.", errSend: "Erreur lors de l'envoi. Réessayez ou écrivez-nous sur WhatsApp.", wait: "Veuillez patienter avant d'envoyer une nouvelle demande.", cats: { religious: "Hajj & Omra", international: "International", domestic: "Algérie" }, waHello: "Bonjour, je souhaite des informations sur vos voyages.", pick: "Je souhaite connaître le prix du voyage vers : ", askVisa: "Je souhaite me renseigner sur le service : ", adults: "adultes", kids: "enfants" }
  };
  const store = { get: (k) => { try { return localStorage.getItem(k); } catch { return null; } }, set: (k, v) => { try { localStorage.setItem(k, v); } catch {} } };
  let lang = store.get("lang") === "fr" ? "fr" : "ar";
  const t = () => UI[lang];
  const pick = (o, k) => o[`${k}_${lang}`] || o[`${k}_ar`] || "";
  const money = (n) => new Intl.NumberFormat(lang === "ar" ? "ar-DZ-u-nu-latn" : "fr-DZ").format(n) + " " + t().cur;

  $$("[data-i18n]").forEach((el) => (el.dataset.ar = el.innerHTML));
  const titles = { ar: document.title, fr: "El Djawhara Boudoukha | Voyage & Tourisme – Omra, Hajj, voyages de luxe" };

  function applyLang() {
    document.documentElement.lang = lang;
    document.documentElement.dir = lang === "ar" ? "rtl" : "ltr";
    document.title = titles[lang];
    $("#langBtn").textContent = lang === "ar" ? "FR" : "عربي";
    $$("[data-i18n]").forEach((el) => {
      const k = el.dataset.i18n;
      el.innerHTML = lang === "ar" ? el.dataset.ar : FR[k] ?? el.dataset.ar;
    });
    $("#cAddr").textContent = lang === "ar" ? C.ADDRESS_AR : C.ADDRESS_FR;
    $("#cHours").textContent = lang === "ar" ? C.HOURS_AR : C.HOURS_FR;
    $("#pbWa").href = `https://wa.me/${C.WHATSAPP}?text=${encodeURIComponent(t().waHello)}`;
    $("#waBtn").href = `https://wa.me/${C.WHATSAPP}?text=${encodeURIComponent(t().waHello)}`;
    $$("[data-wa]").forEach((x) => { x.href = `https://wa.me/${C.WHATSAPP}?text=${encodeURIComponent(t().waHello)}`; x.target = "_blank"; x.rel = "noopener"; });
    renderDest(); renderOffers(); renderTests(); fillOfferSelect(); updateEstimate();
  }

  /* ---------- Supabase REST ---------- */
  const REST = C.SUPABASE_URL + "/rest/v1";
  const HDR = { apikey: C.SUPABASE_KEY, Authorization: "Bearer " + C.SUPABASE_KEY };
  const api = async (path) => { const r = await fetch(REST + path, { headers: HDR }); if (!r.ok) throw new Error(r.status); return r.json(); };
  const insert = async (table, body) => {
    const r = await fetch(`${REST}/${table}`, { method: "POST", headers: { ...HDR, "Content-Type": "application/json", Prefer: "return=minimal" }, body: JSON.stringify(body) });
    if (!r.ok) throw new Error(r.status);
  };

  let dests = [], offers = [], tests = [], cat = "all", pickedDest = "";

  /* ---------- Render ---------- */
  const palettes = [
    ["#0a2a78", "#1456d8", "#f26b1d"], ["#050f2e", "#0b3aa8", "#18b8a4"], ["#3a1a6e", "#0b3aa8", "#ffb224"],
    ["#0a2a78", "#0b8f7e", "#ffb224"], ["#7a2a10", "#f26b1d", "#0a2a78"], ["#05204a", "#1456d8", "#7dd3fc"]
  ];
  function renderDest() {
    const g = $("#destGrid");
    const list = dests.filter((d) => cat === "all" || d.category === cat);
    if (!list.length) { g.innerHTML = `<div class="empty">${t().noDest}</div>`; return; }
    g.innerHTML = list.map((d, i) => {
      const p = palettes[i % palettes.length];
      const bg = d.image_url
        ? `background-image:url('${esc(d.image_url)}')`
        : `background:radial-gradient(circle at 80% 15%,${p[2]}aa,transparent 45%),linear-gradient(150deg,${p[0]},${p[1]})`;
      const name = pick(d, "name");
      return `<article class="dest reveal in" data-name="${esc(name)}" tabindex="0">
        <div class="bg" style="${bg}"></div><span class="glyph">${esc(name.trim().charAt(0))}</span>
        <span class="tag">${esc(t().cats[d.category] || "")}</span>
        <div class="info"><span class="country">${esc(pick(d, "country"))}</span><h3>${esc(name)}</h3>
        <p>${esc(pick(d, "description"))}</p>
        <div class="from"><span class="pr">${t().priceAsk}</span><span>${t().discover} ←</span></div></div>
      </article>`;
    }).join("");
    if (lang === "fr") $$(".dest .from span:last-child", g).forEach((s) => (s.textContent = t().discover + " →"));
  }

  function daysLeft(dateStr) {
    if (!dateStr) return "";
    const n = Math.ceil((new Date(dateStr + "T00:00:00") - new Date()) / 864e5);
    return n > 0 ? t().left.replace("{n}", n) : t().soon;
  }
  function renderOffers() {
    const g = $("#offerGrid");
    if (!offers.length) { g.innerHTML = `<div class="empty">${t().noOffers}</div>`; return; }
    g.innerHTML = offers.map((o) => {
      const inc = (lang === "ar" ? o.includes_ar : o.includes_fr) || [];
      const dn = o.destinations ? pick(o.destinations, "name") : "";
      return `<article class="offer reveal in">
        <div class="top"><span class="chip">${esc(dn)}</span>${o.is_deal ? `<span class="chip gold">${t().special}</span>` : ""}</div>
        <h3>${esc(pick(o, "title"))}</h3>
        <div class="countdown">⏱ ${o.duration_days} ${o.duration_days > 10 ? t().day : t().days} · ${esc(daysLeft(o.departure_date))}</div>
        <ul>${inc.map((x) => `<li>${esc(x)}</li>`).join("")}</ul>
        <div class="price-row"><div class="price"><b>${t().priceOnReq}</b><small>${t().priceHint}</small></div><div class="acts"><button class="btn btn-gold btn-sm" data-offer="${esc(o.id)}">${t().askPrice}</button><a class="btn btn-wa btn-sm" target="_blank" rel="noopener" href="https://wa.me/${C.WHATSAPP}?text=${encodeURIComponent(t().waPrice + pick(o, "title"))}">WhatsApp</a></div></div>
      </article>`;
    }).join("");
  }
  function renderTests() {
    $("#tests").innerHTML = tests.map((x) => `<figure class="test"><div class="stars">${"★".repeat(x.rating)}</div><p>${esc(pick(x, "text"))}</p>
      <div class="who"><span class="avatar">${esc(x.name.trim().charAt(0))}</span><div><b>${esc(x.name)}</b><small>${esc(x.city || "")}</small></div></div></figure>`).join("");
  }
  function fillOfferSelect() {
    const s = $("#b_offer"), cur = s.value;
    s.innerHTML = `<option value="">${FR.l_custom && lang === "fr" ? FR.l_custom : "رحلة مخصصة"}</option>` +
      offers.map((o) => `<option value="${esc(o.id)}">${esc(pick(o, "title"))}</option>`).join("");
    s.value = cur;
  }
  function updateEstimate() {}

  async function load() {
    try {
      const [d, o, r] = await Promise.all([
        api("/destinations?select=id,slug,name_ar,name_fr,country_ar,country_fr,description_ar,description_fr,category,image_url,sort_order&order=sort_order.asc"),
        api("/offers?select=id,title_ar,title_fr,duration_days,includes_ar,includes_fr,departure_date,is_deal,destinations(name_ar,name_fr)&active=eq.true&order=departure_date.asc.nullslast"),
        api("/testimonials?select=*&approved=eq.true&order=created_at.desc&limit=12")
      ]);
      dests = d; offers = o; tests = r;
    } catch (e) {
      $("#destGrid").innerHTML = $("#offerGrid").innerHTML = `<div class="empty">${t().loadErr}</div>`;
      return;
    }
    renderDest(); renderOffers(); renderTests(); fillOfferSelect(); updateEstimate();
  }

  /* ---------- Interactions ---------- */
  $("#langBtn").onclick = () => { lang = lang === "ar" ? "fr" : "ar"; store.set("lang", lang); applyLang(); };
  $("#burger").onclick = () => $("#menu").classList.toggle("open");
  $$("#menu a").forEach((a) => a.addEventListener("click", () => $("#menu").classList.remove("open")));
  const onScroll = () => { $("#nav").classList.toggle("scrolled", scrollY > 30); $("#toTop").classList.toggle("show", scrollY > 700); };
  addEventListener("scroll", onScroll, { passive: true }); onScroll();
  $("#toTop").onclick = () => scrollTo({ top: 0, behavior: "smooth" });

  $("#destTabs").addEventListener("click", (e) => {
    const b = e.target.closest(".tab"); if (!b) return;
    $$(".tab").forEach((x) => x.classList.toggle("active", x === b)); cat = b.dataset.cat; renderDest();
  });
  const openBooking = () => { switchForm("booking"); $("#contact").scrollIntoView({ behavior: "smooth" }); setTimeout(() => $("#b_name").focus({ preventScroll: true }), 700); };
  $("#offerGrid").addEventListener("click", (e) => {
    const b = e.target.closest("[data-offer]"); if (!b) return;
    $("#b_offer").value = b.dataset.offer; pickedDest = ""; updateEstimate(); openBooking();
  });
  $$("[data-visa]").forEach((b) => b.addEventListener("click", () => {
    const v = lang === "fr" ? b.dataset.visaFr : b.dataset.visa;
    pickedDest = v; $("#b_offer").value = ""; $("#b_msg").value = t().askVisa + v; updateEstimate(); openBooking();
  }));
  $$("#gallery figure").forEach((f) => f.addEventListener("click", () => { const lb = $("#lb"); lb.querySelector("img").src = f.querySelector("img").src; lb.hidden = false; }));
  $("#lb").addEventListener("click", () => { $("#lb").hidden = true; });
  document.addEventListener("keydown", (e) => { if (e.key === "Escape") $("#lb").hidden = true; });
  const destClick = (e) => {
    const c = e.target.closest(".dest"); if (!c || (e.type === "keydown" && e.key !== "Enter")) return;
    pickedDest = c.dataset.name; $("#b_offer").value = ""; $("#b_msg").value = t().pick + pickedDest; updateEstimate(); openBooking();
  };
  $("#destGrid").addEventListener("click", destClick); $("#destGrid").addEventListener("keydown", destClick);
  ["b_offer", "b_adults", "b_kids"].forEach((id) => $("#" + id).addEventListener("input", updateEstimate));
  $("#b_date").min = new Date().toISOString().slice(0, 10);

  function switchForm(name) {
    $$(".form-tabs button").forEach((b) => b.classList.toggle("active", b.dataset.form === name));
    $("#bookingForm").hidden = name !== "booking"; $("#messageForm").hidden = name !== "message";
  }
  $$(".form-tabs button").forEach((b) => (b.onclick = () => switchForm(b.dataset.form)));

  /* ---------- Submit ---------- */
  const phoneOk = (v) => /^[+\d][\d\s().-]{5,24}$/.test(v);
  const emailOk = (v) => !v || /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v);
  const note = (el, msg, ok) => { el.textContent = msg; el.className = "note " + (ok ? "ok" : "err"); };
  const throttle = () => { const last = +store.get("lastSub") || 0; if (Date.now() - last < 30000) return true; store.set("lastSub", Date.now()); return false; };

  $("#bookingForm").addEventListener("submit", async (e) => {
    e.preventDefault();
    const f = e.target, n = $("#bNote"), v = (k) => f.elements[k].value.trim();
    if (v("website")) return; // honeypot
    if (!v("full_name") || !v("phone")) return note(n, t().errReq);
    if (!phoneOk(v("phone"))) return note(n, t().errPhone);
    if (!emailOk(v("email"))) return note(n, t().errEmail);
    if (throttle()) return note(n, t().wait);
    const o = offers.find((x) => x.id === $("#b_offer").value);
    const a = Math.max(1, +$("#b_adults").value || 1), k = Math.max(0, +$("#b_kids").value || 0);
    const extra = `[${a} ${UI.ar.adults} / ${k} ${UI.ar.kids}]`;
    note(n, t().sending, true);
    try {
      await insert("bookings", {
        full_name: v("full_name"), phone: v("phone"), email: v("email") || null,
        offer_id: o ? o.id : null,
        destination: (o ? pick(o, "title") : pickedDest) || null,
        travelers: Math.min(50, a + k), travel_date: v("travel_date") || null,
        message: (v("message") + " " + extra).trim().slice(0, 2000)
      });
      note(n, t().okBooking, true); f.reset(); $("#b_adults").value = 1; $("#b_kids").value = 0; updateEstimate();
    } catch { store.set("lastSub", 0); note(n, t().errSend); }
  });

  $("#messageForm").addEventListener("submit", async (e) => {
    e.preventDefault();
    const f = e.target, n = $("#mNote"), v = (k) => f.elements[k].value.trim();
    if (v("website")) return;
    if (!v("full_name") || v("message").length < 3) return note(n, t().errReq);
    if (v("phone") && !phoneOk(v("phone"))) return note(n, t().errPhone);
    if (!emailOk(v("email"))) return note(n, t().errEmail);
    if (throttle()) return note(n, t().wait);
    note(n, t().sending, true);
    try {
      await insert("contact_messages", { full_name: v("full_name"), phone: v("phone") || null, email: v("email") || null, message: v("message") });
      note(n, t().okMsg, true); f.reset();
    } catch { store.set("lastSub", 0); note(n, t().errSend); }
  });

  /* ---------- Static bits ---------- */
  const ph = $("#cPhone"); ph.href = "tel:" + C.PHONE.replace(/\s/g, ""); $("b", ph).textContent = C.PHONE;
  $("#pbCall").href = "tel:" + C.PHONE.replace(/\s/g, "");
  const ml = $("#cMail"); ml.href = "mailto:" + C.EMAIL; $("b", ml).textContent = C.EMAIL;
  $("#sFb").href = C.FACEBOOK; $("#sIg").href = C.INSTAGRAM; $("#sTk").href = C.TIKTOK;
  [["#sFb", C.FACEBOOK], ["#sIg", C.INSTAGRAM], ["#sTk", C.TIKTOK]].forEach(([s, u]) => { $(s).hidden = !u || u === "#"; });
  $("#yr").textContent = new Date().getFullYear();

  /* ---------- Reveal + counters ---------- */
  const io = new IntersectionObserver((es) => es.forEach((en) => {
    if (!en.isIntersecting) return; en.target.classList.add("in"); io.unobserve(en.target);
    $$("[data-count]", en.target).forEach(count);
  }), { threshold: 0.15 });
  $$(".reveal").forEach((el) => io.observe(el));
  function count(el) {
    const end = +el.dataset.count, plus = "plus" in el.dataset ? "+" : "", suf = el.dataset.suffix || "", t0 = performance.now();
    const step = (now) => { const p = Math.min(1, (now - t0) / 1600); el.textContent = Math.round(end * (1 - Math.pow(1 - p, 3))).toLocaleString("en") + (p === 1 ? plus + suf : ""); if (p < 1) requestAnimationFrame(step); };
    requestAnimationFrame(step);
  }

  applyLang();
  load();
})();
