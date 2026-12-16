/* =========================================================
   INDIAHOMEZ — Interactions & Data
   ========================================================= */

/* ---------- Property data ---------- */
const PROPERTIES = [
  {
    id: 1, title: "Casagrand Ventra", type: "Apartments", tag: "Featured",
    location: "Kattupakkam, Chennai", city: "Chennai",
    price: "₹3.20 Cr", rate: "₹7,399/sqft", bhk: "3 & 4 BHK",
    area: "3,913 sqft", builder: "Casagrand Builder",
    img: "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=900&q=80",
    featured: true, status: "Ready to Move",
    desc: "Premium luxury apartments in Kattupakkam, Chennai. Designed for modern living with spacious layouts, premium fixtures, and world-class amenities.",
    amenities: ["Swimming Pool", "Gymnasium", "Club House", "Landscaped Garden", "Power Backup", "24/7 Security", "Children's Play Area", "Multipurpose Hall"],
    agent: "Aarav Sharma", agentRole: "Senior Property Advisor"
  },
  {
    id: 2, title: "G Square Lavender", type: "Plots", tag: "New",
    location: "Kovilpalayam, Coimbatore", city: "Coimbatore",
    price: "₹31.67 Lac", rate: "₹2,731/sqft", bhk: "Plot",
    area: "1,159 sqft", builder: "G Square Housing",
    img: "https://images.unsplash.com/photo-1564013799919-ab600027ffc6?auto=format&fit=crop&w=900&q=80",
    featured: false, status: "Under Construction",
    desc: "Premium residential plots in the serene locale of Kovilpalayam, Coimbatore. A perfect investment opportunity for your dream home.",
    amenities: ["Secured Gated", "Road Access", "Power Backup", "Water Supply", "Boundary Wall"],
    agent: "Priya Iyer", agentRole: "Area Specialist"
  },
  {
    id: 3, title: "Casagrand Osaka", type: "Apartments", tag: "Featured",
    location: "Porur, Chennai", city: "Chennai",
    price: "₹1.51 Cr", rate: "₹5,996/sqft", bhk: "3 & 4 BHK",
    area: "2,518 sqft", builder: "Casagrand Builder",
    img: "https://images.unsplash.com/photo-1600585154526-990dced4b0c3?auto=format&fit=crop&w=900&q=80",
    featured: true, status: "Ready to Move",
    desc: "Japanese-inspired luxury apartments in Porur, Chennai. Embrace zen-inspired living with refined interiors and premium amenities.",
    amenities: ["Swimming Pool", "Gymnasium", "Club House", "Landscaped Garden", "Power Backup", "24/7 Security", "Jogging Track", "Meditation Zone"],
    agent: "Aarav Sharma", agentRole: "Senior Property Advisor"
  },
  {
    id: 4, title: "G Square Amar Garden", type: "Plots", tag: "New",
    location: "Sulur, Coimbatore", city: "Coimbatore",
    price: "₹37.66 Lac", rate: "₹2,871/sqft", bhk: "Plot",
    area: "1,312 sqft", builder: "G Square Housing",
    img: "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=900&q=80",
    featured: false, status: "Under Construction",
    desc: "Discover your dream home at G Square Amar Garden — premium residential plots in Sulur, Coimbatore with excellent connectivity.",
    amenities: ["Secured Gated", "Road Access", "Power Backup", "Water Supply", "Boundary Wall"],
    agent: "Priya Iyer", agentRole: "Area Specialist"
  },
  {
    id: 5, title: "Casagrand Elysium", type: "Apartments", tag: "Offers",
    location: "Manapakkam, Chennai", city: "Chennai",
    price: "₹72 Lac", rate: "₹5,674/sqft", bhk: "2 & 3 BHK",
    area: "1,269 sqft", builder: "Casagrand Builder",
    img: "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=900&q=80",
    featured: false, status: "Ready to Move",
    desc: "Premium 2 & 3 BHK apartments for sale in Manapakkam, Chennai. Thoughtfully designed spaces with modern amenities.",
    amenities: ["Swimming Pool", "Gymnasium", "Club House", "Landscaped Garden", "Power Backup", "24/7 Security", "Children's Play Area"],
    agent: "Aarav Sharma", agentRole: "Senior Property Advisor"
  },
  {
    id: 6, title: "Casagrand Aquagrove", type: "Apartments", tag: "Featured",
    location: "Madhavaram, Chennai", city: "Chennai",
    price: "₹90 Lac", rate: "₹6,880/sqft", bhk: "2 & 3 BHK",
    area: "1,307 sqft", builder: "Casagrand Builder",
    img: "https://images.unsplash.com/photo-1568605114967-8130f3a36994?auto=format&fit=crop&w=900&q=80",
    featured: true, status: "Ready to Move",
    desc: "Luxury waterfront apartments in Madhavaram near Puzhal Lake, Chennai. Wake up to serene lake views every morning.",
    amenities: ["Swimming Pool", "Gymnasium", "Club House", "Landscaped Garden", "Power Backup", "24/7 Security", "Lake View", "Jogging Track"],
    agent: "Aarav Sharma", agentRole: "Senior Property Advisor"
  },
  {
    id: 7, title: "Casagrand Zodiac", type: "Apartments", tag: "New",
    location: "Mogappair, Chennai", city: "Chennai",
    price: "₹70 Lac", rate: "₹6,620/sqft", bhk: "2 & 3 BHK",
    area: "1,057 sqft", builder: "Casagrand Builder",
    img: "https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?auto=format&fit=crop&w=900&q=80",
    featured: false, status: "Ready to Move",
    desc: "Premium luxury apartments for sale in West Mogappair, Chennai. Spacious layouts with premium finishes.",
    amenities: ["Swimming Pool", "Gymnasium", "Club House", "Landscaped Garden", "Power Backup", "24/7 Security"],
    agent: "Priya Iyer", agentRole: "Area Specialist"
  },
  {
    id: 8, title: "Casagrand Mercury", type: "Apartments", tag: "Offers",
    location: "Perambur, Chennai", city: "Chennai",
    price: "₹1.07 Cr", rate: "₹8,991/sqft", bhk: "2 BHK",
    area: "1,190 sqft", builder: "Casagrand Builder",
    img: "https://images.unsplash.com/photo-1600047509807-ba8f99d2cdde?auto=format&fit=crop&w=900&q=80",
    featured: false, status: "Ready to Move",
    desc: "Premium luxury apartments for sale in Perambur, Chennai. Well-connected location with excellent amenities.",
    amenities: ["Swimming Pool", "Gymnasium", "Club House", "Power Backup", "24/7 Security", "Children's Play Area"],
    agent: "Aarav Sharma", agentRole: "Senior Property Advisor"
  },
  {
    id: 9, title: "Vestas Dimensions", type: "Apartments", tag: "New",
    location: "Puzhuthivakkam, Chennai", city: "Chennai",
    price: "₹68 Lac", rate: "₹5,270/sqft", bhk: "2 & 3 BHK",
    area: "1,290 sqft", builder: "Vesta Builders",
    img: "https://images.unsplash.com/photo-1600573472591-ee6b68d14c68?auto=format&fit=crop&w=900&q=80",
    featured: false, status: "Under Construction",
    desc: "Upcoming housing society in Puzhuthivakkam, Chennai. Crafted by Vesta Builders with contemporary design.",
    amenities: ["Swimming Pool", "Gymnasium", "Landscaped Garden", "Power Backup", "24/7 Security", "Multipurpose Hall"],
    agent: "Priya Iyer", agentRole: "Area Specialist"
  },
  {
    id: 10, title: "Skyview Towers", type: "Apartments", tag: "Featured",
    location: "Tambaram, Chennai", city: "Chennai",
    price: "₹1.85 Cr", rate: "₹8,150/sqft", bhk: "3 BHK",
    area: "2,270 sqft", builder: "Skyview Estates",
    img: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=900&q=80",
    featured: true, status: "Ready to Move",
    desc: "Sky-high luxury residences in Tambaram, Chennai. Panoramic city views with premium interiors and amenities.",
    amenities: ["Swimming Pool", "Gymnasium", "Club House", "Landscaped Terrace", "Power Backup", "24/7 Security", "Sky Lounge"],
    agent: "Aarav Sharma", agentRole: "Senior Property Advisor"
  },
  {
    id: 11, title: "Green Valley Villas", type: "Villas", tag: "New",
    location: "Velachery, Chennai", city: "Chennai",
    price: "₹4.50 Cr", rate: "₹9,200/sqft", bhk: "4 BHK",
    area: "4,890 sqft", builder: "Green Valley Developers",
    img: "https://images.unsplash.com/photo-1613490493576-7fde63acd811?auto=format&fit=crop&w=900&q=80",
    featured: false, status: "Ready to Move",
    desc: "Spacious independent villas in Velachery, Chennai. Private gardens, premium finishes, and serene surroundings.",
    amenities: ["Private Garden", "Swimming Pool", "Parking", "Power Backup", "24/7 Security", "Pet Friendly"],
    agent: "Priya Iyer", agentRole: "Area Specialist"
  },
  {
    id: 12, title: "Sunrise Plots", type: "Plots", tag: "Offers",
    location: "Oragadam, Chennai", city: "Chennai",
    price: "₹24 Lac", rate: "₹2,000/sqft", bhk: "Plot",
    area: "1,200 sqft", builder: "Sunrise Land Ventures",
    img: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=900&q=80",
    featured: false, status: "Approved",
    desc: "Approved residential plots in Oragadam, Chennai. An ideal investment near the industrial corridor with great growth potential.",
    amenities: ["Secured Gated", "Road Access", "Power Backup", "Water Supply", "Boundary Wall"],
    agent: "Aarav Sharma", agentRole: "Senior Property Advisor"
  }
];

const CITIES = ["Chennai", "Coimbatore"];
const TYPES = ["Apartments", "Plots", "Villas"];
const BEDROOMS = ["1 BHK", "2 BHK", "3 BHK", "4 BHK", "Plot"];

/* ---------- Icon helpers ---------- */
const ICON = {
  loc: '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0118 0z"/><circle cx="12" cy="10" r="3"/></svg>',
  bed: '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M2 4v16M2 8h18a2 2 0 012 2v10M2 17h22M6 8v9"/></svg>',
  area: '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="3" width="18" height="18" rx="2"/><path d="M3 9h18M9 3v18"/></svg>',
  builder: '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 21h18M5 21V7l7-4 7 4v14M9 21v-4h6v4"/></svg>',
  heart: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#001C66" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M20.84 4.61a5.5 5.5 0 00-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 00-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 000-7.78z"/></svg>',
  check: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12"/></svg>',
  arrow: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><line x1="5" y1="12" x2="19" y2="12"/><polyline points="12 5 19 12 12 19"/></svg>',
  phone: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07 19.5 19.5 0 01-6-6 19.79 19.79 0 01-3.07-8.67A2 2 0 014.11 2h3a2 2 0 012 1.72c.13.96.36 1.9.7 2.81a2 2 0 01-.45 2.11L8.09 9.91a16 16 0 006 6l1.27-1.27a2 2 0 012.11-.45c.91.34 1.85.57 2.81.7A2 2 0 0122 16.92z"/></svg>',
  mail: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/><polyline points="22,6 12,13 2,6"/></svg>',
  pin: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0118 0z"/><circle cx="12" cy="10" r="3"/></svg>',
  shield: '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg>',
  search: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/></svg>',
  star: '<svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg>',
  sliders: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="4" y1="21" x2="4" y2="14"/><line x1="4" y1="10" x2="4" y2="3"/><line x1="12" y1="21" x2="12" y2="12"/><line x1="12" y1="8" x2="12" y2="3"/><line x1="20" y1="21" x2="20" y2="16"/><line x1="20" y1="12" x2="20" y2="3"/><line x1="1" y1="14" x2="7" y2="14"/><line x1="9" y1="8" x2="15" y2="8"/><line x1="17" y1="16" x2="23" y2="16"/></svg>',
  fb: '<svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><path d="M22 12c0-5.52-4.48-10-10-10S2 6.48 2 12c0 4.84 3.44 8.87 8 9.8V15H8v-3h2V9.5C10 7.57 11.57 6 13.5 6H16v3h-2c-.55 0-1 .45-1 1v2h3v3h-3v6.95c5.05-.5 9-4.76 9-9.95z"/></svg>',
  ig: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="2" y="2" width="20" height="20" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.5" r="1.2" fill="currentColor"/></svg>',
  wa: '<svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2a10 10 0 00-8.5 15.2L2 22l4.9-1.5A10 10 0 1012 2zm0 18a8 8 0 01-4.1-1.2l-.3-.2-2.9.9.9-2.8-.2-.3A8 8 0 1112 20zm4.5-6.2c-.2-.1-1.4-.7-1.6-.8-.2-.1-.4-.1-.5.1-.2.2-.6.8-.8 1-.1.2-.3.2-.5.1-.2-.1-1-.4-1.9-1.2-.7-.6-1.2-1.4-1.3-1.6-.1-.2 0-.4.1-.5l.4-.5c.1-.2.1-.4 0-.5-.1-.2-.8-1.9-1.1-2.6-.3-.7-.5-.5-.6-.5h-.5c-.2 0-.4.1-.6.3-.2.2-.8.8-.8 1.9s.8 2.2.9 2.4c.1.2 1.6 2.4 4 3.3.6.2 1 .3 1.3.4.6.2 1.2.2 1.6.1.5-.1 1.4-.6 1.6-1.1.2-.5.2-1 .1-1.1-.1-.1-.2-.2-.4-.3z"/></svg>',
  tree: '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 2L4 10h4v10h8V10h4z"/><path d="M12 22v-8"/></svg>',
  hand: '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M18 11V6a2 2 0 00-4 0v5M14 10V4a2 2 0 00-4 0v6M10 10.5V6a2 2 0 00-4 0v8M18 8a2 2 0 110 4 2 2 0 010-4z"/></svg>',
  key: '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 2l-2 2m-7.61 7.61a5.5 5.5 0 11-7.778 7.778 5.5 5.5 0 017.778-7.778zm0 0L15.5 7.5m0 0l3 3L22 7l-3-3"/></svg>',
  doc: '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M14 2H6a2 2 0 00-2 2v16a2 2 0 002 2h12a2 2 0 002-2V8z"/><polyline points="14 2 14 8 20 8"/></svg>',
  sparkle: '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3l1.9 5.8L20 10l-6.1 1.2L12 17l-1.9-5.8L4 10l6.1-1.2L12 3z"/></svg>',
};

/* ---------- Header (shared) ---------- */
function renderHeader(active = "") {
  const links = [
    ["index.html", "Home"],
    ["listings.html", "Properties"],
    ["index.html#categories", "Categories"],
    ["index.html#process", "How It Works"],
    ["about.html", "About"],
    ["contact.html", "Contact"],
  ];
  const navLinks = links.map(([href, label]) =>
    `<a href="${href}" class="${active === label ? "active" : ""}">${label}</a>`
  ).join("");
  return `
  <header class="site-header" id="siteHeader">
    <div class="container header-inner">
      <a href="index.html" class="brand">
        <img src="images/logo.png" alt="IndiaHomez">
        <span class="brand-text"><b>IndiaHomez</b><span>Premium Living</span></span>
      </a>
      <nav class="nav" id="mainNav">
        ${navLinks}
        <a href="contact.html" class="btn btn-accent">Add Listing</a>
      </nav>
      <button class="nav-toggle" id="navToggle" aria-label="Menu"><span></span><span></span><span></span></button>
    </div>
  </header>`;
}

function renderFooter() {
  const yr = new Date().getFullYear();
  return `
  <footer class="site-footer">
    <div class="container">
      <div class="footer-grid">
        <div class="footer-brand">
          <a href="index.html" class="brand">
            <img src="images/logo.png" alt="IndiaHomez" style="height:40px">
            <span class="brand-text"><b style="color:#fff">IndiaHomez</b><span>Premium Living</span></span>
          </a>
          <p>India's trusted destination to discover, buy, and sell premium residential properties. Verified listings, transparent dealings, and expert guidance — all in one place.</p>
          <div class="footer-social">
            <a href="#" aria-label="Facebook">${ICON.fb}</a>
            <a href="#" aria-label="Instagram">${ICON.ig}</a>
            <a href="#" aria-label="WhatsApp">${ICON.wa}</a>
          </div>
        </div>
        <div class="footer-col">
          <h4>Explore</h4>
          <ul>
            <li><a href="listings.html?type=Apartments">Apartments</a></li>
            <li><a href="listings.html?type=Plots">Plots</a></li>
            <li><a href="listings.html?type=Villas">Villas</a></li>
            <li><a href="listings.html">All Properties</a></li>
            <li><a href="about.html">About Us</a></li>
          </ul>
        </div>
        <div class="footer-col">
          <h4>Company</h4>
          <ul>
            <li><a href="about.html">About IndiaHomez</a></li>
            <li><a href="index.html#process">How It Works</a></li>
            <li><a href="contact.html">Add a Listing</a></li>
            <li><a href="contact.html">Contact Us</a></li>
            <li><a href="#">Careers</a></li>
          </ul>
        </div>
        <div class="footer-col">
          <h4>Get in Touch</h4>
          <ul class="footer-contact">
            <li>${ICON.pin}<div><span style="display:block;color:#fff;font-weight:600">Chennai, India</span>Owner: Abdul · IndiaHomez</div></li>
            <li>${ICON.phone}<div><a href="tel:+919884431911">+91 98844 31911</a></div></li>
            <li>${ICON.mail}<div>hello@indiahomez.com</div></li>
          </ul>
        </div>
      </div>
      <div class="footer-bottom">
        <span>© ${yr} IndiaHomez · Abdul. All rights reserved.</span>
        <span><a href="#">Privacy Policy</a> · <a href="#">Terms of Use</a> · <a href="#">Sitemap</a></span>
      </div>
    </div>
  </footer>`;
}

/* ---------- Property card ---------- */
function propertyCard(p) {
  return `
  <article class="prop-card reveal">
    <div class="prop-media">
      <img src="${p.img}" alt="${p.title}" loading="lazy">
      <span class="prop-tag ${p.featured ? 'featured' : ''}">${p.tag}</span>
      <button class="prop-fav" data-fav="${p.id}" aria-label="Save property">${ICON.heart}</button>
    </div>
    <div class="prop-body">
      <div class="prop-loc">${ICON.loc} ${p.location}</div>
      <h3 class="prop-title"><a href="property.html?id=${p.id}">${p.title}</a></h3>
      <div class="prop-specs">
        <span class="spec">${ICON.bed} ${p.bhk}</span>
        <span class="spec">${ICON.area} ${p.area}</span>
      </div>
      <div class="prop-foot">
        <div class="prop-price">${p.price} <small>${p.rate}</small></div>
        <span class="prop-rate">${p.status}</span>
      </div>
    </div>
  </article>`;
}

/* ---------- Render featured on home ---------- */
function renderFeatured() {
  const grid = document.getElementById('featuredGrid');
  if (grid) {
    const items = PROPERTIES.filter(p => p.featured).slice(0, 6);
    grid.innerHTML = items.map(propertyCard).join('');
  }
}

/* ---------- Hero search ---------- */
function initHeroSearch() {
  const form = document.getElementById('heroSearch');
  if (!form) return;
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const type = form.querySelector('[name=type]').value;
    const city = form.querySelector('[name=city]').value;
    const bhk = form.querySelector('[name=bhk]').value;
    let url = 'listings.html?';
    const params = [];
    if (type) params.push('type=' + encodeURIComponent(type));
    if (city) params.push('city=' + encodeURIComponent(city));
    if (bhk) params.push('bhk=' + encodeURIComponent(bhk));
    if (params.length) url += params.join('&');
    window.location.href = url;
  });
}

/* ---------- Header scroll + nav toggle ---------- */
function initHeader() {
  const header = document.getElementById('siteHeader');
  const toggle = document.getElementById('navToggle');
  const nav = document.getElementById('mainNav');
  if (header) {
    let lastY = window.scrollY;
    let ticking = false;
    const onScroll = () => {
      const y = window.scrollY;
      header.classList.toggle('scrolled', y > 10);
      if (y > 240 && y > lastY + 4) header.classList.add('header-hidden');
      else if (y < lastY - 4 || y < 240) header.classList.remove('header-hidden');
      lastY = y;
      ticking = false;
    };
    window.addEventListener('scroll', () => {
      if (!ticking) { ticking = true; requestAnimationFrame(onScroll); }
    }, { passive: true });
    onScroll();
  }
  if (toggle && nav) {
    toggle.addEventListener('click', () => {
      toggle.classList.toggle('open');
      nav.classList.toggle('open');
    });
    nav.querySelectorAll('a').forEach(a => a.addEventListener('click', () => {
      toggle.classList.remove('open'); nav.classList.remove('open');
    }));
  }
}

/* ---------- Reveal on scroll ---------- */
function initReveal() {
  const els = document.querySelectorAll('.reveal:not(.in)');
  if (!els.length) return;
  if (!('IntersectionObserver' in window)) { els.forEach(e => e.classList.add('in')); return; }
  const obs = new IntersectionObserver((entries) => {
    entries.forEach(en => { if (en.isIntersecting) { en.target.classList.add('in'); obs.unobserve(en.target); } });
  }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });
  els.forEach(e => {
    // Stagger siblings that enter together (cards in a grid, columns in a row)
    const sibs = e.parentElement ? [...e.parentElement.children].filter(c => c.classList.contains('reveal') && !c.classList.contains('in')) : [];
    const idx = sibs.indexOf(e);
    if (idx > 0 && !e.style.transitionDelay) e.style.transitionDelay = `${Math.min(idx, 10) * 70}ms`;
    obs.observe(e);
  });
}

/* ---------- Favorites (localStorage) ---------- */
function getFavs() { try { return JSON.parse(localStorage.getItem('ihz_favs') || '[]'); } catch(e){ return []; } }
function setFavs(arr) { localStorage.setItem('ihz_favs', JSON.stringify(arr)); }
function initFavs() {
  const favs = getFavs();
  document.querySelectorAll('.prop-fav').forEach(btn => {
    const id = +btn.dataset.fav;
    if (favs.includes(id)) btn.classList.add('active');
  });
  document.addEventListener('click', (e) => {
    const btn = e.target.closest('.prop-fav');
    if (!btn) return;
    e.preventDefault();
    const id = +btn.dataset.fav;
    const favs = getFavs();
    if (favs.includes(id)) { btn.classList.remove('active'); setFavs(favs.filter(x => x !== id)); toast('Removed from saved properties'); }
    else { btn.classList.add('active'); setFavs([...favs, id]); toast('Saved to your shortlist'); }
  });
}

/* ---------- Toast ---------- */
let toastTimer;
function toast(msg) {
  let el = document.getElementById('toast');
  if (!el) {
    el = document.createElement('div');
    el.id = 'toast'; el.className = 'toast';
    el.innerHTML = `${ICON.check} <span></span>`;
    document.body.appendChild(el);
  }
  el.querySelector('span').textContent = msg;
  requestAnimationFrame(() => el.classList.add('show'));
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => el.classList.remove('show'), 2600);
}

/* ---------- Stats counter ---------- */
function initCounters() {
  const nums = document.querySelectorAll('[data-count]');
  if (!nums.length) return;
  const animate = (el) => {
    const target = +el.dataset.count;
    const suffix = el.dataset.suffix || '';
    const dur = 1600, start = performance.now();
    const step = (now) => {
      const p = Math.min((now - start) / dur, 1);
      const val = Math.floor(target * (1 - Math.pow(1 - p, 3)));
      el.textContent = val + suffix;
      if (p < 1) requestAnimationFrame(step);
      else el.textContent = target + suffix;
    };
    requestAnimationFrame(step);
  };
  if (!('IntersectionObserver' in window)) { nums.forEach(animate); return; }
  const obs = new IntersectionObserver((entries) => {
    entries.forEach(en => { if (en.isIntersecting) { animate(en.target); obs.unobserve(en.target); } });
  }, { threshold: 0.4 });
  nums.forEach(n => obs.observe(n));
}

/* ---------- Listings page ---------- */
let listingsState = { type: '', city: '', bhk: '', sort: 'default', page: 1, perPage: 6 };

function readListingsParams() {
  const p = new URLSearchParams(window.location.search);
  listingsState.type = p.get('type') || '';
  listingsState.city = p.get('city') || '';
  listingsState.bhk = p.get('bhk') || '';
}

function filteredProperties() {
  let list = PROPERTIES.slice();
  if (listingsState.type) list = list.filter(p => p.type === listingsState.type);
  if (listingsState.city) list = list.filter(p => p.city === listingsState.city);
  if (listingsState.bhk) {
    if (listingsState.bhk === 'Plot') list = list.filter(p => p.bhk === 'Plot');
    else {
      const num = listingsState.bhk.split(' ')[0];
      list = list.filter(p => {
        const m = p.bhk.match(/(\d)/);
        return m && +m[1] === +num;
      });
    }
  }
  switch (listingsState.sort) {
    case 'low': list.sort((a, b) => priceNum(a.price) - priceNum(b.price)); break;
    case 'high': list.sort((a, b) => priceNum(b.price) - priceNum(a.price)); break;
    case 'name': list.sort((a, b) => a.title.localeCompare(b.title)); break;
  }
  return list;
}

function priceNum(str) {
  const s = str.replace(/[₹,CrLac\s]/g, '');
  let val = parseFloat(s);
  if (str.includes('Cr')) val *= 100;
  return val;
}

function renderListings() {
  const grid = document.getElementById('listingsGrid');
  const count = document.getElementById('listingsCount');
  const empty = document.getElementById('listingsEmpty');
  if (!grid) return;
  const list = filteredProperties();
  if (count) count.textContent = `${list.length} ${list.length === 1 ? 'property' : 'properties'} found`;
  if (!list.length) {
    grid.innerHTML = '';
    if (empty) empty.style.display = 'block';
    renderPagination(0);
    return;
  }
  if (empty) empty.style.display = 'none';
  const total = Math.ceil(list.length / listingsState.perPage);
  if (listingsState.page > total) listingsState.page = total;
  const start = (listingsState.page - 1) * listingsState.perPage;
  const pageItems = list.slice(start, start + listingsState.perPage);
  grid.innerHTML = pageItems.map(propertyCard).join('');
  renderPagination(total);
  initReveal();
}

function renderPagination(total) {
  const wrap = document.getElementById('listingsPagination');
  if (!wrap) return;
  if (total <= 1) { wrap.innerHTML = ''; return; }
  let html = '';
  html += `<button data-page="${listingsState.page - 1}" ${listingsState.page === 1 ? 'disabled style="opacity:.4;cursor:default"' : ''}>‹</button>`;
  for (let i = 1; i <= total; i++) {
    html += `<button class="${i === listingsState.page ? 'active' : ''}" data-page="${i}">${i}</button>`;
  }
  html += `<button data-page="${listingsState.page + 1}" ${listingsState.page === total ? 'disabled style="opacity:.4;cursor:default"' : ''}>›</button>`;
  wrap.innerHTML = html;
  wrap.querySelectorAll('button[data-page]:not([disabled])').forEach(b => {
    b.addEventListener('click', () => { listingsState.page = +b.dataset.page; renderListings(); window.scrollTo({ top: document.querySelector('.listings-layout').offsetTop - 90, behavior: 'smooth' }); });
  });
}

function initListings() {
  if (!document.getElementById('listingsGrid')) return;
  readListingsParams();
  // Apply URL params to filter radio buttons
  function setRadio(name, val) {
    document.querySelectorAll(`input[name="${name}"]`).forEach(r => { r.checked = (r.value === val); });
  }
  setRadio('ftype', listingsState.type);
  setRadio('fcity', listingsState.city);
  setRadio('fbhk', listingsState.bhk);

  document.querySelectorAll('[data-filter]').forEach(el => {
    el.addEventListener('change', () => {
      const key = el.dataset.filter;
      if (el.type === 'radio' && !el.checked) return;
      listingsState[key] = el.value;
      listingsState.page = 1;
      renderListings();
    });
  });
  document.getElementById('sortSelect')?.addEventListener('change', (e) => {
    listingsState.sort = e.target.value;
    listingsState.page = 1;
    renderListings();
  });
  document.getElementById('clearFilters')?.addEventListener('click', () => {
    listingsState = { type: '', city: '', bhk: '', sort: 'default', page: 1, perPage: 6 };
    setRadio('ftype', '');
    setRadio('fcity', '');
    setRadio('fbhk', '');
    document.getElementById('sortSelect').value = 'default';
    renderListings();
    toast('Filters cleared');
  });
  renderListings();
}

/* ---------- Property detail ---------- */
function initPropertyDetail() {
  const wrap = document.getElementById('detailWrap');
  if (!wrap) return;
  const p = new URLSearchParams(window.location.search);
  const id = +p.get('id') || 1;
  const prop = PROPERTIES.find(x => x.id === id) || PROPERTIES[0];
  document.title = `${prop.title} — ${prop.location} | IndiaHomez`;

  const gallery = [
    prop.img,
    'https://images.unsplash.com/photo-1600585154526-990dced4b0c3?auto=format&fit=crop&w=1200&q=80',
    'https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?auto=format&fit=crop&w=1200&q=80',
    'https://images.unsplash.com/photo-1600047509807-ba8f99d2cdde?auto=format&fit=crop&w=1200&q=80',
  ];

  document.getElementById('detailContent').innerHTML = `
    <div class="detail-back" onclick="history.back()">← Back to listings</div>
    <div class="detail-hero">
      <img id="detailHeroImg" src="${prop.img}" alt="${prop.title}">
      <div class="gallery-nav">
        <button id="detailPrev" aria-label="Previous">‹</button>
        <button id="detailNext" aria-label="Next">›</button>
      </div>
    </div>
    <div id="detailThumbs" style="display:flex;gap:10px;margin-bottom:30px;flex-wrap:wrap"></div>
    <div class="detail-grid">
      <div class="detail-main">
        <span class="prop-tag ${prop.featured?'featured':''}" style="position:static;display:inline-block;margin-bottom:14px">${prop.tag} · ${prop.status}</span>
        <h1>${prop.title}</h1>
        <div class="detail-loc">${ICON.loc} ${prop.location} · ${prop.builder}</div>
        <div class="detail-specs">
          <div class="detail-spec">${ICON.bed}<b>${prop.bhk}</b><span>Configuration</span></div>
          <div class="detail-spec">${ICON.area}<b>${prop.area}</b><span>Built-up Area</span></div>
          <div class="detail-spec">${ICON.builder}<b>${prop.builder}</b><span>Developer</span></div>
          <div class="detail-spec">${ICON.star}<b>${prop.rate}</b><span>Price/Sqft</span></div>
        </div>
        <div class="detail-section">
          <h3>Overview</h3>
          <p>${prop.desc}</p>
          <p>Located in the prime area of ${prop.location}, ${prop.title} offers excellent connectivity to major landmarks, workplaces, and social infrastructure. Thoughtfully planned to blend comfort, privacy, and modern living, this property is a perfect choice for discerning home seekers and investors alike.</p>
        </div>
        <div class="detail-section">
          <h3>Amenities</h3>
          <div class="detail-amenities">
            ${prop.amenities.map(a => `<div class="amenity">${ICON.check} ${a}</div>`).join('')}
          </div>
        </div>
      </div>
      <aside class="detail-side">
        <div class="price-card">
          <div class="price">${prop.price} <small>${prop.rate}</small></div>
          <div class="rate">Approx. ${prop.bhk} · ${prop.area} built-up</div>
          <div class="divider"></div>
          <ul>
            <li>${ICON.check} Verified & Trusted Developer</li>
            <li>${ICON.check} Transparent Pricing, No Hidden Costs</li>
            <li>${ICON.check} Flexible Possession Timelines</li>
            <li>${ICON.check} Expert Advisor Support</li>
          </ul>
          <a href="contact.html" class="btn btn-accent btn-block">Enquire Now</a>
          <button class="btn btn-outline btn-block" style="margin-top:10px" data-fav="${prop.id}">${ICON.heart.replace('width="18"','width="16"').replace('height="18"','height="16"')} Save Property</button>
        </div>
        <div class="agent-card">
          <div class="agent-avatar">${prop.agent.charAt(0)}</div>
          <div><b>${prop.agent}</b><span>${prop.agentRole} · IndiaHomez</span></div>
        </div>
      </aside>
    </div>
  `;

  /* Gallery wiring (must run after the markup above exists) */
  let idx = 0;
  const heroImg = document.getElementById('detailHeroImg');
  const heroThumbs = document.getElementById('detailThumbs');
  const setImg = (i) => {
    idx = i;
    if (heroImg) heroImg.src = gallery[i];
    heroThumbs?.querySelectorAll('button').forEach((b, j) => {
      b.classList.toggle('active', j === i);
      b.style.borderWidth = j === i ? '2px' : '1px';
      b.style.borderColor = j === i ? 'var(--navy)' : 'var(--line)';
    });
  };
  if (heroThumbs) {
    heroThumbs.innerHTML = gallery.map((g, i) => `<button data-i="${i}" class="${i === 0 ? 'active' : ''}" style="border:1px solid var(--line);border-radius:4px;padding:0;background:none;cursor:pointer;${i === 0 ? 'border-color:var(--navy);border-width:2px' : ''}"><img src="${g}" style="width:64px;height:48px;object-fit:cover;border-radius:3px;display:block" alt=""></button>`).join('');
    heroThumbs.querySelectorAll('button').forEach(b => b.addEventListener('click', () => setImg(+b.dataset.i)));
  }
  document.getElementById('detailNext')?.addEventListener('click', () => setImg((idx + 1) % gallery.length));
  document.getElementById('detailPrev')?.addEventListener('click', () => setImg((idx - 1 + gallery.length) % gallery.length));
}

/* ---------- Contact form ---------- */
function initContactForm() {
  const form = document.getElementById('contactForm');
  if (!form) return;
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const btn = form.querySelector('[type=submit]');
    const original = btn.textContent;
    btn.textContent = 'Sending…'; btn.disabled = true;
    setTimeout(() => {
      btn.textContent = original; btn.disabled = false;
      form.reset();
      toast("Your enquiry has been sent. We'll get back to you shortly.");
    }, 900);
  });
}

/* =========================================================
   MOTION & SCROLL FX
   ========================================================= */
const REDUCED_MOTION = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const FINE_POINTER = window.matchMedia('(pointer: fine)').matches;
const MOTION_OK = !REDUCED_MOTION;
const lerp = (a, b, t) => a + (b - a) * t;

/* ---------- Inertia smooth scrolling (wheel, desktop only) ---------- */
function initSmoothScroll() {
  if (!MOTION_OK || !FINE_POINTER) return;
  const maxScroll = () => document.documentElement.scrollHeight - window.innerHeight;
  const clamp = (v) => Math.max(0, Math.min(v, maxScroll()));
  let target = window.scrollY;
  let current = target;
  let raf = null;

  const tick = () => {
    current = lerp(current, target, 0.11);
    if (Math.abs(target - current) < 0.6) {
      window.scrollTo(0, target);
      raf = null;
      return;
    }
    window.scrollTo(0, current);
    raf = requestAnimationFrame(tick);
  };

  window.addEventListener('wheel', (e) => {
    if (e.ctrlKey) return; // keep pinch-zoom
    if (Math.abs(e.deltaX) > Math.abs(e.deltaY)) return; // horizontal gesture
    // Let genuinely scrollable panels handle their own wheel
    let el = e.target;
    while (el && el !== document.body && el !== document.documentElement) {
      const st = getComputedStyle(el);
      if (/(auto|scroll)/.test(st.overflowY) && el.scrollHeight > el.clientHeight + 1) return;
      el = el.parentElement;
    }
    e.preventDefault();
    const dy = e.deltaMode === 1 ? e.deltaY * 18 : e.deltaY;
    target = clamp(target + dy);
    if (raf === null) { current = window.scrollY; raf = requestAnimationFrame(tick); }
  }, { passive: false });

  // Stay in sync with native scrolling (scrollbar, keyboard, anchors)
  window.addEventListener('scroll', () => {
    if (raf === null) { target = window.scrollY; current = target; }
  }, { passive: true });
}

/* ---------- Scroll progress bar ---------- */
function initScrollProgress() {
  const bar = document.createElement('div');
  bar.className = 'scroll-progress';
  document.body.appendChild(bar);
  let ticking = false;
  const update = () => {
    const max = document.documentElement.scrollHeight - window.innerHeight;
    const p = max > 0 ? window.scrollY / max : 0;
    bar.style.transform = `scaleX(${p})`;
    ticking = false;
  };
  window.addEventListener('scroll', () => {
    if (!ticking) { ticking = true; requestAnimationFrame(update); }
  }, { passive: true });
  update();
}

/* ---------- Back to top ---------- */
function initToTop() {
  const btn = document.createElement('button');
  btn.className = 'to-top';
  btn.setAttribute('aria-label', 'Back to top');
  btn.innerHTML = `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><line x1="12" y1="19" x2="12" y2="5"/><polyline points="5 12 12 5 19 12"/></svg><svg class="ring" viewBox="0 0 44 44"><circle cx="22" cy="22" r="20"/></svg>`;
  document.body.appendChild(btn);
  btn.addEventListener('click', () => window.scrollTo({ top: 0, behavior: MOTION_OK ? 'smooth' : 'auto' }));
  const circle = btn.querySelector('circle');
  const C = 2 * Math.PI * 20;
  circle.style.strokeDasharray = C;
  circle.style.strokeDashoffset = C;
  let ticking = false;
  window.addEventListener('scroll', () => {
    if (ticking) return;
    ticking = true;
    requestAnimationFrame(() => {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      const p = max > 0 ? window.scrollY / max : 0;
      btn.classList.toggle('show', window.scrollY > 500);
      circle.style.strokeDashoffset = C * (1 - p);
      ticking = false;
    });
  }, { passive: true });
}

/* ---------- Parallax plates ---------- */
function initParallax() {
  const els = [...document.querySelectorAll('[data-parallax]')];
  if (!els.length || !MOTION_OK) return;
  let ticking = false;
  const update = () => {
    const vh = window.innerHeight;
    els.forEach(el => {
      const speed = parseFloat(el.dataset.parallax) || 0.15;
      const scale = el.dataset.parallaxScale || 1;
      const r = el.getBoundingClientRect();
      if (r.bottom < -200 || r.top > vh + 200) return;
      const center = r.top + r.height / 2 - vh / 2;
      el.style.transform = `translate3d(0, ${(center * -speed).toFixed(2)}px, 0) scale(${scale})`;
    });
    ticking = false;
  };
  window.addEventListener('scroll', () => {
    if (!ticking) { ticking = true; requestAnimationFrame(update); }
  }, { passive: true });
  window.addEventListener('resize', update);
  update();
}

/* ---------- Magnetic buttons ---------- */
function initMagnetic() {
  if (!MOTION_OK || !FINE_POINTER) return;
  let cur = null;
  document.addEventListener('pointermove', (e) => {
    const el = e.target.closest('.btn');
    if (el !== cur) {
      if (cur) cur.style.transform = '';
      cur = el;
    }
    if (!el) return;
    const r = el.getBoundingClientRect();
    const x = e.clientX - (r.left + r.width / 2);
    const y = e.clientY - (r.top + r.height / 2);
    el.style.transform = `translate(${(x * 0.12).toFixed(1)}px, ${(y * 0.18).toFixed(1)}px)`;
  }, { passive: true });
  document.addEventListener('mouseleave', () => { if (cur) { cur.style.transform = ''; cur = null; } });
}

/* ---------- 3D tilt cards ---------- */
function initTilt() {
  if (!MOTION_OK || !FINE_POINTER) return;
  let cur = null;
  const reset = () => { if (cur) { cur.style.transform = ''; cur = null; } };
  document.addEventListener('pointermove', (e) => {
    const el = e.target.closest('.prop-card, .value-card');
    if (el !== cur) { reset(); cur = el; }
    if (!el) return;
    const r = el.getBoundingClientRect();
    const px = (e.clientX - r.left) / r.width - 0.5;
    const py = (e.clientY - r.top) / r.height - 0.5;
    el.style.transform = `perspective(900px) rotateX(${(-py * 5).toFixed(2)}deg) rotateY(${(px * 6).toFixed(2)}deg) translateY(-4px)`;
  }, { passive: true });
  document.addEventListener('mouseleave', reset);
}

/* ---------- Cursor glow ---------- */
function initCursorGlow() {
  if (!MOTION_OK || !FINE_POINTER) return;
  const glow = document.createElement('div');
  glow.className = 'cursor-glow';
  document.body.appendChild(glow);
  let tx = window.innerWidth / 2, ty = window.innerHeight / 2;
  let x = tx, y = ty;
  document.addEventListener('pointermove', (e) => { tx = e.clientX; ty = e.clientY; }, { passive: true });
  (function loop() {
    x = lerp(x, tx, 0.1);
    y = lerp(y, ty, 0.1);
    glow.style.transform = `translate3d(${(x - 190).toFixed(1)}px, ${(y - 190).toFixed(1)}px, 0)`;
    requestAnimationFrame(loop);
  })();
}

/* ---------- Word-by-word heading split ---------- */
function initTextSplit() {
  const split = (el) => {
    if (!el || el.dataset.split) return;
    el.dataset.split = '1';
    const frag = document.createDocumentFragment();
    let i = 0;
    const makeWord = (content) => {
      const w = document.createElement('span');
      w.className = 'word';
      w.style.setProperty('--i', i++);
      const inner = document.createElement('span');
      inner.className = 'word-inner';
      if (typeof content === 'string') inner.textContent = content;
      else inner.appendChild(content);
      w.appendChild(inner);
      return w;
    };
    [...el.childNodes].forEach((node) => {
      if (node.nodeType === 3) {
        node.textContent.split(/(\s+)/).forEach((part) => {
          if (!part) return;
          if (!part.trim()) { frag.appendChild(document.createTextNode(' ')); return; }
          frag.appendChild(makeWord(part));
        });
      } else if (node.nodeType === 1) {
        frag.appendChild(makeWord(node.cloneNode(true)));
      }
    });
    el.innerHTML = '';
    el.appendChild(frag);
  };
  split(document.querySelector('.hero h1'));
  document.querySelectorAll('.page-hero h1').forEach(split);
  document.querySelectorAll('.section-title').forEach(split);
}

/* ---------- Trust ribbon marquee ---------- */
function initMarquee() {
  const row = document.querySelector('.trust-row');
  if (!row || !MOTION_OK) return;
  const original = row.innerHTML;
  row.classList.add('marquee');
  row.innerHTML = original + original;
  let guard = 0;
  while (row.scrollWidth < window.innerWidth * 2 && guard++ < 4) row.innerHTML += original + original;
}

/* ---------- Init ---------- */
document.addEventListener('DOMContentLoaded', () => {
  initHeader();
  initTextSplit();
  renderFeatured();
  initHeroSearch();
  initFavs();
  initReveal();
  initCounters();
  initListings();
  initPropertyDetail();
  initContactForm();
  initSmoothScroll();
  initScrollProgress();
  initParallax();
  initMagnetic();
  initTilt();
  initCursorGlow();
  initMarquee();
  initToTop();
});
