// ============================================================
// CONFIGURATION — à modifier par EMICO
// ============================================================
// Numéro WhatsApp de la boutique, au format international SANS le "+"
// (ex: 237690000000 pour un numéro camerounais). Remplacez XXXX ci-dessous.
const WHATSAPP_NUMBER = "237671617787";

// ============================================================
// LANGUE (FR / EN)
// ============================================================
let CURRENT_LANG = localStorage.getItem('emico_lang') || 'fr';

const TRANSLATIONS = {
  fr: {
    tagline: "Votre partenaire depuis 1991",
    "nav.accueil": "Accueil", "nav.apropos": "À Propos", "nav.boutique": "Boutique",
    "nav.faq": "FAQ", "nav.contact": "Contact", "nav.commander": "Commander",
    "hero.tagline": "La Griffe des Professionnels",
    "hero.subtitle": "Retrouvez les meilleurs appareils aux meilleurs prix à Emico Informatique",
    "hero.cta": "Découvrir nos services",
    "about.title": "EMICO Informatique vous invite à découvrir la variété de ses articles",
    "about.intro": "Soigneusement sélectionnés pour répondre à vos besoins en informatique, électronique et solutions numériques. Qualité, Fiabilité et Accompagnement sont au cœur de notre engagement.",
    "about.descTitle": "Description",
    "about.desc": "Nous existons depuis 1991, notre expérience et nos services facilitent votre quotidien numérique.",
    "about.planTitle": "Aperçu et Plan",
    "about.plan": "Un plan simple et intuitif, accédez facilement à nos catégories de produits et services.",
    "services.title": "Nos Services", "services.subtitle": "Des solutions complètes pour tous vos besoins informatiques",
    "services.vente.title": "VENTE", "services.vente.li1": "✓ Appareils neufs", "services.vente.li2": "✓ Prix abordable",
    "services.vente.li3": "✓ Installation et configuration incluses", "services.vente.li4": "✓ Service après vente",
    "services.maint.title": "MAINTENANCE", "services.maint.li1": "✓ Réparation et remplacement du matériel",
    "services.maint.li2": "✓ Diagnostic", "services.maint.li3": "✓ Service en ligne", "services.maint.li4": "✓ Maintenance préventive",
    "services.conseil.title": "CONSEILS", "services.conseil.li1": "✓ Orientation d'achat",
    "services.conseil.li2": "✓ Conseils maintenance et utilisation", "services.conseil.li3": "✓ Ouvert à vos préoccupations",
    "services.conseil.li4": "✓ Assistance installation", "services.more": "Savoir plus",
    "cat.eyebrow": "NOS CATÉGORIES",
    "cat.title": 'Tout ce dont vous avez besoin, <span class="text-gold">au même endroit</span>',
    "cat.viewall": "Voir tout →", "cat.ordinateurs": "Ordinateurs & Écrans", "cat.imprimantes": "Imprimantes",
    "cat.logiciels": "Logiciels & Sécurité", "cat.accessoires": "Accessoires",
    "why.eyebrow": "POURQUOI EMICO", "why.title": "Conçu pour votre tranquillité d'esprit",
    "why.subtitle": "De la commande à la livraison, chaque étape est pensée pour vous offrir la meilleure expérience d'achat tech au Cameroun.",
    "why.livraison.title": "Livraison sur plusieurs villes",
    "why.livraison.desc": "Nos agents assurent le suivi de commande à Douala, Yaoundé et Bafoussam. Délais communiqués par WhatsApp au moment de la commande.",
    "why.livraison.badge": "Douala · Yaoundé · Bafoussam",
    "why.auth.title": "Produits authentiques",
    "why.auth.desc": "Chaque article provient de fournisseurs officiels, avec garantie constructeur lorsqu'elle est applicable.",
    "why.sav.title": "SAV réactif", "why.sav.desc": "Une question après achat ? Notre équipe répond directement par WhatsApp ou téléphone.",
    "why.pay.title": "Paiement flexible",
    "why.pay.desc": "Commande confirmée par WhatsApp, paiement par Mobile Money ou à la livraison selon l'article.",
    "team.title": "Notre Équipe", "team.subtitle": "Un personnel chaleureux prêt à répondre à toutes vos préoccupations",
    "team.expert": "Expert Vente & Maintenance", "team.technician": "Technicien",
    "team.rh": "Ressources Humaines", "team.rhRole": "Responsable RH",
    "team.compta": "Comptable", "team.comptaRole": "Finance",
    "team.dir": "Directeur", "team.dirRole": "Direction",
    "testi.title": "Témoignages Clients", "testi.subtitle": "Voici les témoignages de certains clients",
    "testi.chris": "\"J'ai vraiment apprécié la qualité du service. Ils ont su m'orienter sur la qualité appropriée. Ils sont vraiment très accueillants.\"",
    "testi.chrisRole": "Étudiant",
    "testi.will": "\"Mon imprimante était comme neuve après leur intervention. J'apprécie leur professionnalisme.\"",
    "testi.willRole": "Secrétaire",
    "stats.clients": "CLIENTÈLE", "stats.experts": "EXPERTS", "stats.expYears": "+35 ans", "stats.exp": "EXPÉRIENCE", "stats.partners": "PARTENAIRES",
    "qa.title": "Des Questions ?", "qa.subtitle": "Consultez notre FAQ ou contactez-nous directement",
    "qa.phone": "Téléphone", "qa.email": "Email", "qa.address": "Adresse",
    "qa.faqBtn": "Voir la FAQ", "qa.contactBtn": "Nous Contacter",
    "apropos.h1": "À Propos de EMICO", "apropos.sub": "Découvrez notre histoire et nos valeurs",
    "apropos.histTitle": "Notre Histoire",
    "apropos.hist": "Fondée en 1991 à Douala, EMICO Informatique est devenue une référence dans le domaine de l'informatique au Cameroun. Plus de 30 ans d'expérience au service de nos clients.",
    "apropos.missionTitle": "Notre Mission",
    "apropos.mission": "Rendre la technologie accessible à tous en offrant des produits de qualité, des services de maintenance fiables et des conseils personnalisés.",
    "apropos.valuesTitle": "Nos Valeurs",
    "apropos.v1title": "Qualité", "apropos.v1desc": "Des produits soigneusement sélectionnés pour garantir fiabilité et performance.",
    "apropos.v2title": "Proximité", "apropos.v2desc": "Un accueil chaleureux et un accompagnement personnalisé pour chaque client.",
    "apropos.v3title": "Innovation", "apropos.v3desc": "Toujours à la pointe de la technologie pour vous offrir le meilleur.",
    "boutique.h1": "Notre Boutique", "boutique.sub": "Découvrez nos produits informatiques",
    "filter.all": "Tous",
    "faq.h1": "Questions Fréquentes", "faq.sub": "Centre d'aide EMICO Informatique",
    "faq.eyebrow": "CENTRE D'AIDE", "faq.title": "Questions Fréquentes",
    "faq.intro": "Tout ce que vous devez savoir sur EMICO Informatique. Vous ne trouvez pas votre réponse ? Notre équipe est disponible du lundi au samedi.",
    "faq.helpTitle": "Encore des questions ?",
    "faq.helpSub": "Disponible du lundi au samedi, 8h-18h (appels : 17h-20h en semaine)",
    "faq.contactSupport": "Contacter le support",
    "faq.q1": "Comment se passe la livraison à Douala, Yaoundé et Bafoussam ?",
    "faq.a1": "Après confirmation de votre commande par WhatsApp, un agent local vous contacte pour organiser la remise ou la livraison. Les délais varient selon la ville et sont communiqués au moment de la commande.",
    "faq.q2": "Comment puis-je payer mes commandes ?",
    "faq.a2": "Aujourd'hui, la commande se confirme via WhatsApp et le paiement se fait par Mobile Money (MTN/Orange) ou en espèces à la remise. Le paiement par carte directement sur le site n'est pas encore disponible.",
    "faq.q3": "Les produits sont-ils authentiques ?",
    "faq.a3": "Oui. Tous nos articles proviennent de fournisseurs officiels, avec garantie constructeur lorsqu'elle est applicable.",
    "faq.q4": "Quelle est la politique de retour ?",
    "faq.a4": "Contactez notre SAV dans les meilleurs délais après réception si un article présente un défaut. Chaque situation est étudiée avec l'agent en charge de votre commande.",
    "faq.q5": "Comment contacter le service après-vente ?",
    "faq.a5": "Par WhatsApp (le plus rapide) ou par téléphone du lundi au vendredi de 17h à 20h. Retrouvez tous les contacts par ville sur notre page Contact.",
    "contact.h1": "Contactez-nous", "contact.sub": "Nous sommes à votre écoute",
    "contact.formTitle": "Envoyez-nous un message",
    "contact.name": "Votre nom", "contact.emailField": "Votre email", "contact.subject": "Sujet", "contact.message": "Votre message",
    "contact.send": "Envoyer", "contact.infoTitle": "Informations",
    "contact.hours": "Horaires", "contact.hoursVal": "Lun - Sam : 8h - 18h",
    "contact.citiesTitle": "Nos agents par ville", "contact.agent1": "Agent 1", "contact.agent2": "Agent 2",
    "contact.addrTbd": "Adresse à préciser",
    "cart.title": "Mon panier", "cart.empty": "Votre panier est vide.", "cart.total": "Total", "cart.orderBtn": "Commander via WhatsApp",
    "product.inStock": "En stock", "product.outStock": "Rupture de stock", "product.buy": "Acheter", "product.unavailable": "Indisponible", "product.whatsappBtn": "WhatsApp",
    "footer.nav": "Navigation", "footer.contact": "Contact", "footer.rights": "© 2026 EMICO Informatique. Tous droits réservés.",
  },
  en: {
    tagline: "Your partner since 1991",
    "nav.accueil": "Home", "nav.apropos": "About", "nav.boutique": "Shop",
    "nav.faq": "FAQ", "nav.contact": "Contact", "nav.commander": "Order Now",
    "hero.tagline": "The Professionals' Mark",
    "hero.subtitle": "Find the best devices at the best prices at Emico Informatique",
    "hero.cta": "Discover our services",
    "about.title": "EMICO Informatique invites you to discover the variety of its products",
    "about.intro": "Carefully selected to meet your IT, electronics and digital needs. Quality, reliability and support are at the heart of our commitment.",
    "about.descTitle": "Description",
    "about.desc": "We have been in business since 1991 — our experience and services make your digital life easier.",
    "about.planTitle": "Overview & Layout",
    "about.plan": "A simple, intuitive layout — easily browse our product and service categories.",
    "services.title": "Our Services", "services.subtitle": "Complete solutions for all your IT needs",
    "services.vente.title": "SALES", "services.vente.li1": "✓ Brand new devices", "services.vente.li2": "✓ Affordable prices",
    "services.vente.li3": "✓ Installation and setup included", "services.vente.li4": "✓ After-sales service",
    "services.maint.title": "MAINTENANCE", "services.maint.li1": "✓ Hardware repair and replacement",
    "services.maint.li2": "✓ Diagnostics", "services.maint.li3": "✓ Online support", "services.maint.li4": "✓ Preventive maintenance",
    "services.conseil.title": "ADVICE", "services.conseil.li1": "✓ Purchase guidance",
    "services.conseil.li2": "✓ Maintenance and usage tips", "services.conseil.li3": "✓ Open to your concerns",
    "services.conseil.li4": "✓ Installation support", "services.more": "Learn more",
    "cat.eyebrow": "OUR CATEGORIES",
    "cat.title": 'Everything you need, <span class="text-gold">in one place</span>',
    "cat.viewall": "View all →", "cat.ordinateurs": "Computers & Monitors", "cat.imprimantes": "Printers",
    "cat.logiciels": "Software & Security", "cat.accessoires": "Accessories",
    "why.eyebrow": "WHY EMICO", "why.title": "Designed for your peace of mind",
    "why.subtitle": "From order to delivery, every step is designed to give you the best tech shopping experience in Cameroon.",
    "why.livraison.title": "Delivery across several cities",
    "why.livraison.desc": "Our agents handle order follow-up in Douala, Yaoundé and Bafoussam. Timelines are shared via WhatsApp when you order.",
    "why.livraison.badge": "Douala · Yaoundé · Bafoussam",
    "why.auth.title": "Authentic products",
    "why.auth.desc": "Every item comes from official suppliers, with manufacturer warranty where applicable.",
    "why.sav.title": "Responsive support", "why.sav.desc": "A question after your purchase? Our team replies directly via WhatsApp or phone.",
    "why.pay.title": "Flexible payment",
    "why.pay.desc": "Order confirmed via WhatsApp, payment by Mobile Money or on delivery depending on the item.",
    "team.title": "Our Team", "team.subtitle": "A warm team ready to answer all your questions",
    "team.expert": "Sales & Maintenance Expert", "team.technician": "Technician",
    "team.rh": "Human Resources", "team.rhRole": "HR Manager",
    "team.compta": "Accountant", "team.comptaRole": "Finance",
    "team.dir": "Director", "team.dirRole": "Management",
    "testi.title": "Customer Reviews", "testi.subtitle": "Here's what some of our customers say",
    "testi.chris": "\"I really appreciated the quality of service. They guided me well toward the right product. They're truly very welcoming.\"",
    "testi.chrisRole": "Student",
    "testi.will": "\"My printer felt brand new after their work. I appreciate their professionalism.\"",
    "testi.willRole": "Secretary",
    "stats.clients": "CUSTOMERS", "stats.experts": "EXPERTS", "stats.expYears": "+35 yrs", "stats.exp": "EXPERIENCE", "stats.partners": "PARTNERS",
    "qa.title": "Questions?", "qa.subtitle": "Check our FAQ or contact us directly",
    "qa.phone": "Phone", "qa.email": "Email", "qa.address": "Address",
    "qa.faqBtn": "View FAQ", "qa.contactBtn": "Contact Us",
    "apropos.h1": "About EMICO", "apropos.sub": "Discover our story and values",
    "apropos.histTitle": "Our Story",
    "apropos.hist": "Founded in 1991 in Douala, EMICO Informatique has become a reference in IT in Cameroon. Over 30 years of experience serving our customers.",
    "apropos.missionTitle": "Our Mission",
    "apropos.mission": "Making technology accessible to everyone through quality products, reliable maintenance services and personalized advice.",
    "apropos.valuesTitle": "Our Values",
    "apropos.v1title": "Quality", "apropos.v1desc": "Carefully selected products to ensure reliability and performance.",
    "apropos.v2title": "Closeness", "apropos.v2desc": "A warm welcome and personalized support for every customer.",
    "apropos.v3title": "Innovation", "apropos.v3desc": "Always at the forefront of technology to offer you the best.",
    "boutique.h1": "Our Shop", "boutique.sub": "Discover our IT products",
    "filter.all": "All",
    "faq.h1": "Frequently Asked Questions", "faq.sub": "EMICO Informatique Help Center",
    "faq.eyebrow": "HELP CENTER", "faq.title": "Frequently Asked Questions",
    "faq.intro": "Everything you need to know about EMICO Informatique. Can't find your answer? Our team is available Monday to Saturday.",
    "faq.helpTitle": "Still have questions?",
    "faq.helpSub": "Available Monday to Saturday, 8am-6pm (calls: 5pm-8pm on weekdays)",
    "faq.contactSupport": "Contact support",
    "faq.q1": "How does delivery work in Douala, Yaoundé and Bafoussam?",
    "faq.a1": "Once your order is confirmed via WhatsApp, a local agent will contact you to arrange pickup or delivery. Timelines vary by city and are shared when you order.",
    "faq.q2": "How can I pay for my orders?",
    "faq.a2": "Today, orders are confirmed via WhatsApp and paid by Mobile Money (MTN/Orange) or cash on delivery. Direct card payment on the site is not yet available.",
    "faq.q3": "Are the products authentic?",
    "faq.a3": "Yes. All our items come from official suppliers, with manufacturer warranty where applicable.",
    "faq.q4": "What is the return policy?",
    "faq.a4": "Contact our support team as soon as possible after receiving your item if there's a defect. Each situation is reviewed with the agent handling your order.",
    "faq.q5": "How do I contact after-sales support?",
    "faq.a5": "Via WhatsApp (fastest) or by phone Monday to Friday, 5pm-8pm. Find all city contacts on our Contact page.",
    "contact.h1": "Contact Us", "contact.sub": "We're here to help",
    "contact.formTitle": "Send us a message",
    "contact.name": "Your name", "contact.emailField": "Your email", "contact.subject": "Subject", "contact.message": "Your message",
    "contact.send": "Send", "contact.infoTitle": "Information",
    "contact.hours": "Hours", "contact.hoursVal": "Mon - Sat: 8am - 6pm",
    "contact.citiesTitle": "Our agents by city", "contact.agent1": "Agent 1", "contact.agent2": "Agent 2",
    "contact.addrTbd": "Address to be confirmed",
    "cart.title": "My Cart", "cart.empty": "Your cart is empty.", "cart.total": "Total", "cart.orderBtn": "Order via WhatsApp",
    "product.inStock": "In stock", "product.outStock": "Out of stock", "product.buy": "Buy", "product.unavailable": "Unavailable", "product.whatsappBtn": "WhatsApp",
    "footer.nav": "Navigation", "footer.contact": "Contact", "footer.rights": "© 2026 EMICO Informatique. All rights reserved.",
  },
};

function applyLanguage(lang) {
  CURRENT_LANG = lang;
  localStorage.setItem('emico_lang', lang);
  document.documentElement.lang = lang;

  const dict = TRANSLATIONS[lang] || TRANSLATIONS.fr;
  document.querySelectorAll('[data-i18n]').forEach(el => {
    const key = el.getAttribute('data-i18n');
    if (dict[key] !== undefined) el.innerHTML = dict[key];
  });
  document.querySelectorAll('[data-i18n-placeholder]').forEach(el => {
    const key = el.getAttribute('data-i18n-placeholder');
    if (dict[key] !== undefined) el.setAttribute('placeholder', dict[key]);
  });

  const langBtn = document.getElementById('langToggle');
  if (langBtn) langBtn.textContent = lang === 'fr' ? 'FR / EN' : 'EN / FR';

  // Recharger les éléments générés dynamiquement dans la bonne langue
  if (PRODUCTS.length) {
    renderProducts(currentFilteredCategory());
    renderCarousel(PRODUCTS);
    updateCartUI();
  }
}

function currentFilteredCategory() {
  const activeBtn = document.querySelector('.filter-btn.active');
  const filter = activeBtn ? activeBtn.dataset.filter : 'all';
  return filter === 'all' ? PRODUCTS : PRODUCTS.filter(p => p.categorie === filter);
}

function productName(p) { return CURRENT_LANG === 'en' && p.nom_en ? p.nom_en : p.nom; }
function productDesc(p) { return CURRENT_LANG === 'en' && p.description_en ? p.description_en : p.description; }


let PRODUCTS = [];
let CART = loadCart();

async function loadProducts() {
  try {
    const response = await fetch('products.json');
    if (!response.ok) throw new Error('Impossible de charger products.json');
    PRODUCTS = await response.json();
    renderProducts(PRODUCTS);
    renderCarousel(PRODUCTS);
    updateCartUI();
  } catch (err) {
    // Si le site est ouvert directement en double-cliquant (file://), le fetch
    // peut être bloqué par le navigateur. Il faut alors servir le site via un
    // serveur local (Live Server, hébergement, etc.) pour que le catalogue charge.
    console.error('Erreur de chargement du catalogue :', err);
    const grid = document.getElementById('productsGrid');
    if (grid) grid.innerHTML = '<p class="text-muted">Le catalogue n\'a pas pu être chargé. Assurez-vous que le site est ouvert via un serveur (pas en fichier local).</p>';
  }
}

// ===== AFFICHAGE BOUTIQUE =====
function renderProducts(products) {
  const grid = document.getElementById('productsGrid');
  if (!grid) return;
  grid.innerHTML = '';
  products.forEach(p => {
    const stock = Number(p.stock) || 0;
    const enStock = stock > 0;
    const dict = TRANSLATIONS[CURRENT_LANG] || TRANSLATIONS.fr;
    const stockLabel = enStock
      ? `<span class="stock-badge stock-ok">${dict['product.inStock']} (${stock})</span>`
      : `<span class="stock-badge stock-out">${dict['product.outStock']}</span>`;

    const card = document.createElement('div');
    card.className = 'product-card';
    card.dataset.cat = p.categorie;
    card.dataset.id = p.id;
    card.innerHTML = `
      <div class="product-img-wrap" data-zoom="${p.image}" data-alt="${productName(p)}" title="Cliquer pour agrandir">
        <img src="${p.image}" alt="${productName(p)}">
        ${p.promo ? '<span class="product-badge">Promo</span>' : ''}
        <span class="zoom-hint"><i class="fa-solid fa-magnifying-glass-plus"></i></span>
      </div>
      <div class="product-info">
        <h4>${productName(p)}</h4>
        <p class="text-muted product-desc">${productDesc(p)}</p>
        <p class="price">${Number(p.prix).toLocaleString('fr-FR')} FCFA</p>
        ${stockLabel}
        <div class="product-actions">
          <button class="btn-cart" data-action="cart" ${enStock ? '' : 'disabled'}>
            <i class="fa-solid fa-cart-plus"></i> ${enStock ? dict['product.buy'] : dict['product.unavailable']}
          </button>
          <button class="btn-whatsapp" data-action="whatsapp">
            <i class="fa-brands fa-whatsapp"></i> ${dict['product.whatsappBtn']}
          </button>
        </div>
      </div>`;

    // Zoom sur l'image
    card.querySelector('.product-img-wrap').addEventListener('click', () => {
      openLightbox(p.image, productName(p));
    });

    // Bouton Acheter -> ajoute au panier
    const cartBtn = card.querySelector('[data-action="cart"]');
    if (enStock) {
      cartBtn.addEventListener('click', () => addToCart(p.id));
    }

    // Bouton WhatsApp -> pré-remplit un message pour ce produit précis
    card.querySelector('[data-action="whatsapp"]').addEventListener('click', () => {
      contactWhatsApp(p);
    });

    grid.appendChild(card);
  });
}

// ===== CARROUSEL PRODUITS VEDETTES (page Accueil) =====
function renderCarousel(products) {
  const track = document.getElementById('carousel');
  if (!track) return;
  const viewMoreLink = track.querySelector('.view-more-card');
  track.querySelectorAll('.scroll-item').forEach(el => el.remove());

  // On met en avant les articles en promo ; s'il y en a peu, on complète avec les premiers du catalogue
  let featured = products.filter(p => p.promo);
  if (featured.length < 6) {
    const rest = products.filter(p => !p.promo).slice(0, 6 - featured.length);
    featured = featured.concat(rest);
  }
  featured.slice(0, 8).forEach(p => {
    const img = document.createElement('img');
    img.src = p.image;
    img.alt = productName(p);
    img.title = productName(p);
    img.className = 'scroll-item';
    img.width = 90;
    img.height = 90;
    img.style.cursor = 'pointer';
    img.addEventListener('click', () => goToCategory(p.categorie));
    track.insertBefore(img, viewMoreLink);
  });
}

// ===== NAVIGATION VERS UNE CATÉGORIE (depuis le carrousel accueil) =====
function goToCategory(categorie) {
  showPage('boutique');
  filterProducts(categorie);
}

// ===== NAVIGATION =====
function showPage(page) {
  document.querySelectorAll('.page').forEach(p => p.classList.remove('active'));
  document.getElementById('page-' + page).classList.add('active');
  document.querySelectorAll('.nav-link').forEach(link => {
    link.classList.toggle('active', link.dataset.page === page);
  });
  document.getElementById('navLinks').classList.remove('open');
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

// ===== MOBILE MENU =====
function toggleMobile() {
  document.getElementById('navLinks').classList.toggle('open');
}

// ===== SCROLL EFFECT =====
window.addEventListener('scroll', function () {
  const navbar = document.getElementById('navbar');
  if (window.scrollY > 40) {
    navbar.classList.add('scrolled');
  } else {
    navbar.classList.remove('scrolled');
  }
});

// ===== FILTRE PRODUITS =====
function filterProducts(category, btnEl) {
  const cards = document.querySelectorAll('.product-card');
  cards.forEach(card => {
    card.style.display = (category === 'all' || card.dataset.cat === category) ? 'block' : 'none';
  });

  document.querySelectorAll('.filter-btn').forEach(btn => btn.classList.remove('active'));
  if (btnEl) {
    btnEl.classList.add('active');
  } else {
    const match = document.querySelector('.filter-btn[data-filter="' + category + '"]');
    if (match) {
      match.classList.add('active');
    } else {
      const fallback = document.querySelector('.filter-btn[data-filter="all"]');
      if (fallback) fallback.classList.add('active');
    }
  }
}

// ===== CARROUSEL ACCUEIL (flèches gauche/droite) =====
function scrollCarousel(direction) {
  const container = document.getElementById('carousel');
  const scrollAmount = container.clientWidth * 0.8;
  if (direction === 1) {
    container.scrollLeft += scrollAmount;
  } else {
    container.scrollLeft -= scrollAmount;
  }
}

// ============================================================
// ZOOM PRODUIT (lightbox)
// ============================================================
function openLightbox(src, alt) {
  const overlay = document.getElementById('lightboxOverlay');
  const img = document.getElementById('lightboxImg');
  const caption = document.getElementById('lightboxCaption');
  if (!overlay || !img) return;
  img.src = src;
  img.alt = alt;
  caption.textContent = alt;
  overlay.classList.add('active');
  document.body.style.overflow = 'hidden';
}

function closeLightbox() {
  const overlay = document.getElementById('lightboxOverlay');
  if (!overlay) return;
  overlay.classList.remove('active');
  document.body.style.overflow = '';
}

// ============================================================
// PANIER
// ============================================================
function loadCart() {
  try {
    const raw = localStorage.getItem('emico_cart');
    return raw ? JSON.parse(raw) : {};
  } catch (e) {
    return {};
  }
}

function saveCart() {
  try {
    localStorage.setItem('emico_cart', JSON.stringify(CART));
  } catch (e) { /* stockage indisponible, on continue sans persistance */ }
}

function addToCart(id) {
  const product = PRODUCTS.find(p => p.id === id);
  if (!product) return;
  const stock = Number(product.stock) || 0;
  const current = CART[id] || 0;

  if (current >= stock) {
    alert(`Stock maximum atteint pour "${productName(product)}" (${stock} disponible(s)).`);
    return;
  }
  CART[id] = current + 1;
  saveCart();
  updateCartUI();
  openCart();
}

function changeQty(id, delta) {
  const product = PRODUCTS.find(p => p.id === id);
  if (!product) return;
  const stock = Number(product.stock) || 0;
  let qty = (CART[id] || 0) + delta;

  if (qty > stock) {
    alert(`Stock maximum atteint pour "${productName(product)}" (${stock} disponible(s)).`);
    qty = stock;
  }
  if (qty <= 0) {
    delete CART[id];
  } else {
    CART[id] = qty;
  }
  saveCart();
  updateCartUI();
}

function removeFromCart(id) {
  delete CART[id];
  saveCart();
  updateCartUI();
}

function cartCount() {
  return Object.values(CART).reduce((sum, q) => sum + q, 0);
}

function cartTotal() {
  return Object.entries(CART).reduce((sum, [id, qty]) => {
    const product = PRODUCTS.find(p => p.id === id);
    return sum + (product ? product.prix * qty : 0);
  }, 0);
}

function updateCartUI() {
  const badge = document.getElementById('cartBadge');
  if (badge) {
    const count = cartCount();
    badge.textContent = count;
    badge.style.display = count > 0 ? 'flex' : 'none';
  }

  const list = document.getElementById('cartItems');
  const totalEl = document.getElementById('cartTotal');
  const emptyMsg = document.getElementById('cartEmpty');
  const orderBtn = document.getElementById('cartOrderBtn');
  if (!list) return;

  const entries = Object.entries(CART);
  list.innerHTML = '';

  if (entries.length === 0) {
    if (emptyMsg) emptyMsg.style.display = 'block';
    if (orderBtn) orderBtn.style.display = 'none';
  } else {
    if (emptyMsg) emptyMsg.style.display = 'none';
    if (orderBtn) orderBtn.style.display = 'block';

    entries.forEach(([id, qty]) => {
      const product = PRODUCTS.find(p => p.id === id);
      if (!product) return;
      const item = document.createElement('div');
      item.className = 'cart-item';
      item.innerHTML = `
        <img src="${product.image}" alt="${productName(product)}">
        <div class="cart-item-info">
          <p class="cart-item-name">${productName(product)}</p>
          <p class="cart-item-price">${Number(product.prix).toLocaleString('fr-FR')} FCFA</p>
          <div class="cart-item-qty">
            <button data-id="${id}" data-delta="-1">−</button>
            <span>${qty}</span>
            <button data-id="${id}" data-delta="1">+</button>
            <button class="cart-item-remove" data-id="${id}" title="Retirer"><i class="fa-solid fa-trash"></i></button>
          </div>
        </div>`;
      list.appendChild(item);
    });

    list.querySelectorAll('.cart-item-qty button[data-delta]').forEach(btn => {
      btn.addEventListener('click', () => changeQty(btn.dataset.id, Number(btn.dataset.delta)));
    });
    list.querySelectorAll('.cart-item-remove').forEach(btn => {
      btn.addEventListener('click', () => removeFromCart(btn.dataset.id));
    });
  }

  if (totalEl) totalEl.textContent = cartTotal().toLocaleString('fr-FR') + ' FCFA';
}

function openCart() {
  const overlay = document.getElementById('cartOverlay');
  if (overlay) overlay.classList.add('active');
}

function closeCart() {
  const overlay = document.getElementById('cartOverlay');
  if (overlay) overlay.classList.remove('active');
}

// ===== COMMANDER VIA WHATSAPP (panier complet) =====
function orderCartViaWhatsApp() {
  const entries = Object.entries(CART);
  if (entries.length === 0) return;

  let lines = ['Bonjour EMICO Informatique, je souhaite commander :', ''];
  entries.forEach(([id, qty]) => {
    const product = PRODUCTS.find(p => p.id === id);
    if (!product) return;
    lines.push(`- ${productName(product)} x${qty} = ${(product.prix * qty).toLocaleString('fr-FR')} FCFA`);
  });
  lines.push('');
  lines.push(`Total : ${cartTotal().toLocaleString('fr-FR')} FCFA`);

  const message = encodeURIComponent(lines.join('\n'));
  window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${message}`, '_blank');
}

// ===== CONTACTER VIA WHATSAPP (un seul article) =====
function contactWhatsApp(product) {
  const message = encodeURIComponent(
    `Bonjour, je suis intéressé(e) par cet article :\n` +
    `${productName(product)} — ${Number(product.prix).toLocaleString('fr-FR')} FCFA\n` +
    `Est-il toujours disponible ?`
  );
  window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${message}`, '_blank');
}

// ===== FORMULAIRE DE CONTACT =====
// Le site étant statique (sans backend), le formulaire ouvre le client mail
// de l'utilisateur avec les informations pré-remplies, adressées à EMICO.
function setupContactForm() {
  const form = document.getElementById('contactForm');
  if (!form) return;

  form.addEventListener('submit', function (e) {
    e.preventDefault();

    const name = document.getElementById('cf-name').value.trim();
    const email = document.getElementById('cf-email').value.trim();
    const subjectInput = document.getElementById('cf-subject').value.trim();
    const message = document.getElementById('cf-message').value.trim();

    const destination = 'emicoinfo@yahoo.fr';
    const subject = subjectInput || 'Nouveau message depuis le site EMICO Informatique';
    const body =
      'Nom : ' + name + '\n' +
      'Email : ' + email + '\n\n' +
      'Message :\n' + message;

    const mailtoLink =
      'mailto:' + destination +
      '?subject=' + encodeURIComponent(subject) +
      '&body=' + encodeURIComponent(body);

    window.location.href = mailtoLink;
  });
}

// ===== FAQ (accordéon) =====
function setupFAQ() {
  document.querySelectorAll('.faq-item').forEach(item => {
    const question = item.querySelector('.faq-question');
    question.addEventListener('click', () => {
      const wasOpen = item.classList.contains('open');
      document.querySelectorAll('.faq-item.open').forEach(other => other.classList.remove('open'));
      if (!wasOpen) item.classList.add('open');
    });
  });
}

// ===== SUPPORT (bouton flottant + FAQ) =====
function contactSupportWhatsApp() {
  const message = encodeURIComponent(
    CURRENT_LANG === 'en'
      ? "Hello EMICO Informatique, I'd like some help from your support team."
      : "Bonjour EMICO Informatique, j'aimerais être aidé(e) par le support."
  );
  window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${message}`, '_blank');
}

// ===== INIT =====
document.addEventListener('DOMContentLoaded', function () {
  showPage('accueil');
  loadProducts();
  setupContactForm();
  setupFAQ();
  updateCartUI();
  applyLanguage(CURRENT_LANG);

  // Langue
  const langToggle = document.getElementById('langToggle');
  if (langToggle) langToggle.addEventListener('click', () => applyLanguage(CURRENT_LANG === 'fr' ? 'en' : 'fr'));

  // Support
  const supportFab = document.getElementById('supportFab');
  if (supportFab) supportFab.addEventListener('click', (e) => { e.preventDefault(); contactSupportWhatsApp(); });
  const faqSupportBtn = document.getElementById('faqSupportBtn');
  if (faqSupportBtn) faqSupportBtn.addEventListener('click', (e) => { e.preventDefault(); contactSupportWhatsApp(); });

  // Panier
  const cartToggle = document.getElementById('cartToggle');
  if (cartToggle) cartToggle.addEventListener('click', openCart);
  const cartClose = document.getElementById('cartClose');
  if (cartClose) cartClose.addEventListener('click', closeCart);
  const cartOverlay = document.getElementById('cartOverlay');
  if (cartOverlay) cartOverlay.addEventListener('click', (e) => { if (e.target === cartOverlay) closeCart(); });
  const cartOrderBtn = document.getElementById('cartOrderBtn');
  if (cartOrderBtn) cartOrderBtn.addEventListener('click', orderCartViaWhatsApp);

  // Lightbox
  const lightboxOverlay = document.getElementById('lightboxOverlay');
  if (lightboxOverlay) lightboxOverlay.addEventListener('click', (e) => { if (e.target === lightboxOverlay) closeLightbox(); });
  const lightboxClose = document.getElementById('lightboxClose');
  if (lightboxClose) lightboxClose.addEventListener('click', closeLightbox);
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape') { closeLightbox(); closeCart(); } });
});
