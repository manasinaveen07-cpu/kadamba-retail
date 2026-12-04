const fs = require('fs');
const path = require('path');

const projectRoot = __dirname;
const stitchDir = path.join(projectRoot, 'stitch_kadamba_group_retail_redesign');

const routeMap = {
  'home': 'index.html',
  'supermart': 'supermart.html',
  'financial-services': 'financial-services.html',
  'suppliers': 'suppliers.html',
  'stores': 'stores.html',
  'about-us': 'about-us.html',
  'privacy-policy': 'privacy-policy.html'
};

const screens = [
  { folder: 'home_kadamba_supermarket_retail', target: 'index.html', currentPath: 'home', title: 'Kadamba Group | Retail Enterprise & Supermarket Sirsi' },
  { folder: 'supermart_11_000_products', target: 'supermart.html', currentPath: 'supermart', title: 'Kadamba Supermart | 11,000+ Groceries & Spices' },
  { folder: 'financial_services_kadamba_souharda', target: 'financial-services.html', currentPath: 'financial-services', title: 'Kadamba Souharda | Cooperative Banking & FD Schemes' },
  { folder: 'suppliers_fmcg_brand_partners', target: 'suppliers.html', currentPath: 'suppliers', title: 'Kadamba FMCG | B2B Brand Partners & Suppliers' },
  { folder: 'stores_neighborhood_locations', target: 'stores.html', currentPath: 'stores', title: 'Store Locations & Santhe Hubs | Kadamba Group' },
  { folder: 'about_us_heritage_cooperatives', target: 'about-us.html', currentPath: 'about-us', title: 'About Us | Heritage & Cooperative Leadership' }
];

// Curated, verified HTTP 200 Unsplash photography
const PHOTOS = {
  supermarketHero: 'https://images.unsplash.com/photo-1604719312566-8912e9227c6a?auto=format&fit=crop&w=1400&q=85',
  supermarketAisles: 'https://images.unsplash.com/photo-1578916171728-46686eac8d58?auto=format&fit=crop&w=1400&q=85',
  freshProduce: 'https://images.unsplash.com/photo-1542838132-92c53300491e?auto=format&fit=crop&w=1200&q=85',
  freshGreens: 'https://images.unsplash.com/photo-1512621776951-a57141f2eefd?auto=format&fit=crop&w=1200&q=85',
  mangoes: 'https://images.unsplash.com/photo-1553546895-531931aa1aa8?auto=format&fit=crop&w=1000&q=85',
  spices: 'https://images.unsplash.com/photo-1596040033229-a9821ebd058d?auto=format&fit=crop&w=1000&q=85',
  chilliesSpices: 'https://images.unsplash.com/photo-1532336414038-cf19250c5757?auto=format&fit=crop&w=1000&q=85',
  turmeric: 'https://images.unsplash.com/photo-1666818398897-381dd5eb9139?auto=format&fit=crop&w=1000&q=85',
  pantryGroceries: 'https://images.unsplash.com/photo-1604908176997-125f25cc6f3d?auto=format&fit=crop&w=1000&q=85',
  riceGrains: 'https://images.unsplash.com/photo-1586201375761-83865001e31c?auto=format&fit=crop&w=1000&q=85',
  dairyMilk: 'https://images.unsplash.com/photo-1550583724-b2692b85b150?auto=format&fit=crop&w=1000&q=85',
  honeyJaggery: 'https://images.unsplash.com/photo-1604908176997-125f25cc6f3d?auto=format&fit=crop&w=1000&q=85',
  coffee: 'https://images.unsplash.com/photo-1559056199-641a0ac8b55e?auto=format&fit=crop&w=1000&q=85',
  bakeryCookies: 'https://images.unsplash.com/photo-1509440159596-0249088772ff?auto=format&fit=crop&w=1000&q=85',
  personalCare: 'https://images.unsplash.com/photo-1608571423902-eed4a5ad8108?auto=format&fit=crop&w=1000&q=85',
  homeCare: 'https://images.unsplash.com/photo-1583947215259-38e31be8751f?auto=format&fit=crop&w=1000&q=85',
  warehouse: 'https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&w=1200&q=85',
  warehouseShelves: 'https://images.unsplash.com/photo-1553413077-190dd305871c?auto=format&fit=crop&w=1200&q=85',
  agriFields: 'https://images.unsplash.com/photo-1500382017468-9049fed747ef?auto=format&fit=crop&w=1200&q=85',
  financeGrowth: 'https://images.unsplash.com/photo-1579621970588-a35d0e7ab9b6?auto=format&fit=crop&w=1200&q=85',
  bankingDesk: 'https://images.unsplash.com/photo-1563013544-824ae1b704d3?auto=format&fit=crop&w=1200&q=85',
  retailStore: 'https://images.unsplash.com/photo-1597113366853-fea190b6cd82?auto=format&fit=crop&w=1200&q=85',
  groceryDelivery: 'https://images.unsplash.com/photo-1695654398992-125945541043?auto=format&fit=crop&w=1200&q=85',
  checkoutService: 'https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?auto=format&fit=crop&w=1200&q=85',
  communityAssembly: 'https://images.unsplash.com/photo-1511632765486-a01980e01a18?auto=format&fit=crop&w=1200&q=85'
};

function pickAuthenticPhoto(altText) {
  const t = (altText || '').toLowerCase();
  if (t.includes('family shopping') || t.includes('supermarket interior filled')) return PHOTOS.supermarketHero;
  if (t.includes('8000 square foot') || t.includes('main aisles') || t.includes('organized supermarket grocery aisles') || t.includes('wide angle architectural') || t.includes('modern spacious interior')) return PHOTOS.supermarketAisles;
  if (t.includes('checkout')) return PHOTOS.checkoutService;
  if (t.includes('warehouse') || t.includes('logistics') || t.includes('distribution')) return PHOTOS.warehouse;
  if (t.includes('bypass road') || t.includes('bulk yard')) return PHOTOS.warehouseShelves;
  if (t.includes('bank branch') || t.includes('bank teller')) return PHOTOS.bankingDesk;
  if (t.includes('multi-generational') || t.includes('farmer in traditional')) return PHOTOS.agriFields;
  if (t.includes('general body') || t.includes('gathering of respected')) return PHOTOS.communityAssembly;
  if (t.includes('agronomist') || t.includes('plantation') || t.includes('planters') || t.includes('archival') || t.includes('intake')) return PHOTOS.agriFields;
  if (t.includes('mango') || t.includes('appemidi')) return PHOTOS.mangoes;
  if (t.includes('ghee')) return PHOTOS.dairyMilk;
  if (t.includes('rice') || t.includes('sona masoori') || t.includes('wheat atta')) return PHOTOS.riceGrains;
  if (t.includes('coffee') || t.includes('levista')) return PHOTOS.coffee;
  if (t.includes('turmeric')) return PHOTOS.turmeric;
  if (t.includes('byadgi') || t.includes('chilli')) return PHOTOS.chilliesSpices;
  if (t.includes('jaggery') || t.includes('honey') || t.includes('chyawanprash')) return PHOTOS.honeyJaggery;
  if (t.includes('spice') || t.includes('cardamom') || t.includes('pepper') || t.includes('grading') || t.includes('areca')) return PHOTOS.spices;
  if (t.includes('cookie') || t.includes('unibic') || t.includes('snacks') || t.includes('noodles') || t.includes('wai wai') || t.includes('confectionery') || t.includes('lavian')) return PHOTOS.bakeryCookies;
  if (t.includes('milk') || t.includes('dairy') || t.includes('kwality')) return PHOTOS.dairyMilk;
  if (t.includes('soap') || t.includes('tooth powder') || t.includes('namboodiri')) return PHOTOS.personalCare;
  if (t.includes('cleaning')) return PHOTOS.homeCare;
  if (t.includes('vegetable') || t.includes('produce') || t.includes('greens') || t.includes('hamper')) return PHOTOS.freshProduce;
  if (t.includes('pickle') || t.includes('saras condiments')) return PHOTOS.pantryGroceries;
  if (t.includes('petcare') || t.includes('pedigree')) return PHOTOS.pantryGroceries;
  if (t.includes('express') || t.includes('storefront') || t.includes('entrance') || t.includes('college road')) return PHOTOS.retailStore;
  return PHOTOS.supermarketHero;
}

function replaceAiImagesWithAuthenticPhotos(html) {
  // Replace <img ... data-alt="..." src="https://lh3.googleusercontent.com/aida-public/...">
  html = html.replace(/<img\b([^>]*?)src="https:\/\/lh3\.googleusercontent\.com\/aida-public\/[^"]*"([^>]*)>/g, (match, pre, post) => {
    const combined = pre + post;
    const altMatch = combined.match(/data-alt="([^"]*)"/);
    const altText = altMatch ? altMatch[1] : '';
    const photo = pickAuthenticPhoto(altText);
    const hasAlt = /(?:^|\s)alt="/.test(combined);
    const shortAlt = altText ? altText.split('.')[0].slice(0, 120) : 'Kadamba Group Retail';
    const altAttr = hasAlt ? '' : ` alt="${shortAlt}"`;
    return `<img${pre}src="${photo}"${altAttr}${post}>`;
  });

  // Replace style="background-image: url('https://lh3.googleusercontent.com/aida-public/...')" with data-alt or data-location
  html = html.replace(/(?:data-alt|data-location)="([^"]*)"([^>]*?)style="background-image:\s*url\('https:\/\/lh3\.googleusercontent\.com\/aida-public\/[^']*'\)"/g, (match, altText, mid) => {
    const photo = pickAuthenticPhoto(altText);
    return `data-alt="${altText}"${mid}style="background-image: url('${photo}')"`;
  });

  // Fallback for any remaining aida-public URLs
  html = html.replace(/https:\/\/lh3\.googleusercontent\.com\/aida-public\/[^"')]+/g, PHOTOS.supermarketAisles);

  return html;
}


const corporateFontsAndTailwind = `<link href="https://fonts.googleapis.com/css2?family=Lora:wght@500;600;700&amp;family=Plus+Jakarta+Sans:wght@400;500;600;700&amp;display=swap" rel="stylesheet"/>
<link href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:opsz,wght,FILL,GRAD@20..48,300..600,0..1,-50..200" rel="stylesheet"/>
<style>@layer base{html,body{margin:0;padding:0;}body{overscroll-behavior:none;}main>:first-child{margin-top:0!important;}main>:last-child{margin-bottom:0!important;}}::-webkit-scrollbar{display:none;}</style>
<script src="https://cdn.tailwindcss.com"></script>
<script id="tailwind-config">tailwind.config={darkMode:"class",theme:{extend:{colors:{"primary-fixed":"#EAF0EC","surface-container-highest":"#E3DEC9","on-tertiary-fixed":"#3D3115","tertiary-fixed-dim":"#D7BE88","on-primary-fixed-variant":"#1B3A2C","on-surface":"#303B35","background":"#F7F5ED","surface-container-high":"#E7E3D4","tertiary-container":"#C5A66A","outline":"#7A857E","secondary-container":"#E6EDE9","on-secondary-container":"#244C3A","on-error-container":"#7A231D","surface-container":"#EAE6D7","inverse-surface":"#1C3B2D","on-tertiary-container":"#2D2410","surface-container-low":"#EFECE1","on-background":"#303B35","primary":"#244C3A","error-container":"#F9E4E2","on-primary-fixed":"#152E23","on-tertiary":"#FFFFFF","primary-container":"#244C3A","surface-bright":"#F7F5ED","on-primary":"#FFFFFF","surface-variant":"#E7E3D4","secondary-fixed-dim":"#B7CBBF","secondary":"#2E5A44","tertiary-fixed":"#F5EFE0","surface-container-lowest":"#FFFFFF","on-secondary-fixed-variant":"#1B3A2C","outline-variant":"#D7D3C4","surface-tint":"#244C3A","inverse-primary":"#C5A66A","on-tertiary-fixed-variant":"#5C4A24","secondary-fixed":"#DDE7E1","inverse-on-surface":"#F7F5ED","on-primary-container":"#FFFFFF","primary-fixed-dim":"#C7D6CE","error":"#9E332B","on-surface-variant":"#55625B","on-secondary-fixed":"#12261C","tertiary":"#8E7138","on-error":"#FFFFFF","surface":"#F7F5ED","surface-dim":"#DFDAC9","on-secondary":"#FFFFFF"},borderRadius:{"DEFAULT":"0.375rem","md":"0.375rem","lg":"0.5rem","xl":"0.5rem","2xl":"0.5rem","3xl":"0.5rem","full":"9999px"},spacing:{"space-md":"1rem","space-lg":"1.5rem","space-sm":"0.5rem","margin":"1rem","space-xl":"2.5rem","gutter-desktop":"1.5rem","margin-desktop":"3rem","margin-tablet":"2rem","gutter":"1rem","space-xs":"0.25rem"},fontFamily:{"label-sm":["Plus Jakarta Sans","sans-serif"],"headline-md":["Plus Jakarta Sans","sans-serif"],"headline-lg":["Lora","Georgia","serif"],"price-hero":["Plus Jakarta Sans","sans-serif"],"display-lg-mobile":["Lora","Georgia","serif"],"body-md":["Plus Jakarta Sans","sans-serif"],"label-lg":["Plus Jakarta Sans","sans-serif"],"body-sm":["Plus Jakarta Sans","sans-serif"],"body-lg":["Plus Jakarta Sans","sans-serif"],"headline-sm":["Plus Jakarta Sans","sans-serif"],"display-lg":["Lora","Georgia","serif"],"label-md":["Plus Jakarta Sans","sans-serif"],"display-md-mobile":["Lora","Georgia","serif"],"display-md":["Lora","Georgia","serif"],"price-strikethrough":["Plus Jakarta Sans","sans-serif"]},fontSize:{"label-sm":["11px",{"lineHeight":"14px","letterSpacing":"0.04em","fontWeight":"600"}],"headline-md":["22px",{"lineHeight":"28px","fontWeight":"600"}],"headline-lg":["28px",{"lineHeight":"36px","fontWeight":"600"}],"price-hero":["22px",{"lineHeight":"26px","fontWeight":"700"}],"display-lg-mobile":["30px",{"lineHeight":"38px","letterSpacing":"-0.01em","fontWeight":"600"}],"body-md":["15px",{"lineHeight":"24px","fontWeight":"400"}],"label-lg":["14px",{"lineHeight":"20px","letterSpacing":"0.01em","fontWeight":"600"}],"body-sm":["13px",{"lineHeight":"20px","fontWeight":"400"}],"body-lg":["17px",{"lineHeight":"27px","fontWeight":"400"}],"headline-sm":["17px",{"lineHeight":"24px","fontWeight":"600"}],"display-lg":["44px",{"lineHeight":"52px","letterSpacing":"-0.015em","fontWeight":"600"}],"label-md":["12px",{"lineHeight":"16px","letterSpacing":"0.02em","fontWeight":"600"}],"display-md-mobile":["24px",{"lineHeight":"32px","letterSpacing":"0em","fontWeight":"600"}],"display-md":["34px",{"lineHeight":"42px","letterSpacing":"-0.01em","fontWeight":"600"}],"price-strikethrough":["13px",{"lineHeight":"18px","fontWeight":"500"}]}}}}</script>`;

const sharedAssetsHead = `
  <!-- Kadamba Corporate Theme & App Engine -->
  <link rel="stylesheet" href="assets/css/kadamba-theme.css">
  <script src="assets/js/kadamba-app.js" defer></script>
`;

const navScript = `
<!-- Kadamba Universal Routing Script -->
<script>
  (function() {
    const routeMap = {
      'home': 'index.html',
      'supermart': 'supermart.html',
      'financial-services': 'financial-services.html',
      'suppliers': 'suppliers.html',
      'stores': 'stores.html',
      'about-us': 'about-us.html',
      'privacy-policy': 'privacy-policy.html'
    };

    document.addEventListener('click', function(e) {
      const link = e.target.closest('[data-path]');
      if (!link) return;
      const href = link.getAttribute('href') || '';
      if (href.includes('?')) return;
      const pathAttr = link.getAttribute('data-path');
      if (pathAttr && routeMap[pathAttr]) {
        e.preventDefault();
        window.location.href = routeMap[pathAttr];
      }
    });
  })();
</script>
`;

function buildUnifiedHeader(currentPath) {
  const navItems = [
    { key: 'home', label: 'Home', href: 'index.html', icon: 'home' },
    { key: 'supermart', label: 'Supermart', badge: '11k+ Items', href: 'supermart.html', icon: 'shopping_cart' },
    { key: 'financial-services', label: 'Financial Services', href: 'financial-services.html', icon: 'account_balance' },
    { key: 'suppliers', label: 'Suppliers', href: 'suppliers.html', icon: 'local_shipping' },
    { key: 'stores', label: 'Stores', href: 'stores.html', icon: 'store' },
    { key: 'about-us', label: 'About Us', href: 'about-us.html', icon: 'groups' },
    { key: 'privacy-policy', label: 'Privacy Policy', href: 'privacy-policy.html', icon: 'verified_user' }
  ];

  const desktopNavHtml = navItems.map((item) => {
    const active = item.key === currentPath;
    const cls = active
      ? 'px-2.5 lg:px-3.5 py-1.5 rounded-md bg-[#244C3A] text-white font-semibold text-[12px] lg:text-label-md shrink-0 flex items-center gap-1.5 transition-colors whitespace-nowrap'
      : 'px-2.5 lg:px-3.5 py-1.5 rounded-md text-[#303B35] hover:bg-[#EAE6D7] hover:text-[#244C3A] font-medium text-[12px] lg:text-label-md shrink-0 flex items-center gap-1.5 transition-colors whitespace-nowrap';
    const badgeHtml = item.badge
      ? `<span class="hidden lg:inline-block px-1.5 py-0.5 rounded text-[10px] font-semibold leading-none ${active ? 'bg-[#C5A66A] text-[#1C3B2D]' : 'bg-[#EFECE1] text-[#244C3A] border border-[#244C3A]/15'}">${item.badge}</span>`
      : '';
    return `<a${active ? ' aria-current="page"' : ''} class="${cls}" data-path="${item.key}" href="${item.href}"><span>${item.label}</span>${badgeHtml}</a>`;
  }).join('');

  const mobileDrawerLinks = navItems.map((item) => {
    const active = item.key === currentPath;
    const cls = active
      ? 'flex items-center justify-between px-3 py-2.5 rounded-md bg-[#244C3A] text-white font-semibold text-label-md'
      : 'flex items-center justify-between px-3 py-2.5 rounded-md text-[#303B35] hover:bg-[#F7F5ED] font-medium text-label-md';
    return `<a href="${item.href}" data-path="${item.key}" class="${cls}"><span class="flex items-center gap-2"><span class="material-symbols-outlined text-[18px]">${item.icon}</span><span>${item.label}</span></span>${item.badge ? `<span class="text-[11px] px-2 py-0.5 rounded bg-[#C5A66A]/25 text-current">${item.badge}</span>` : ''}</a>`;
  }).join('');

  return `<header class="sticky top-0 left-0 w-full z-50 bg-white shadow-sm border-b border-[#244C3A]/10">
  <div class="bg-[#244C3A] text-[#F7F5ED] border-b border-[#C5A66A]/30">
    <div class="max-w-[1360px] mx-auto px-margin md:px-margin-tablet lg:px-margin-desktop h-9 flex items-center justify-between text-[12px] font-medium">
      <div class="flex items-center gap-4">
        <span class="flex items-center gap-1.5">
          <span class="material-symbols-outlined text-[#C5A66A] text-[15px]">location_on</span>
          <span>Sirsi, Karnataka • Santhe Hub Delivery</span>
        </span>
        <span class="hidden lg:inline text-[#C5A66A]/40">|</span>
        <span class="hidden lg:flex items-center gap-1.5 text-[#E8E4D6]">
          <span class="material-symbols-outlined text-[15px] text-[#C5A66A]">schedule</span>
          <span>Daily 8:00 AM – 9:30 PM</span>
        </span>
        <span class="hidden xl:inline text-[#C5A66A]/40">|</span>
        <span class="hidden xl:flex items-center gap-1.5 text-[#E8E4D6]">
          <span class="material-symbols-outlined text-[15px] text-[#C5A66A]">call</span>
          <span>Helpline: 08384 - 222333</span>
        </span>
      </div>
      <div class="hidden sm:flex items-center gap-4">
        <a class="flex items-center gap-1.5 text-[#F7F5ED] hover:text-[#C5A66A] transition-colors" data-path="financial-services" href="financial-services.html">
          <span class="material-symbols-outlined text-[15px] text-[#C5A66A]">verified_user</span>
          <span>Member Co-op Portal</span>
        </a>
        <span class="text-[#C5A66A]/40">|</span>
        <span class="flex items-center gap-1 text-[#C5A66A] text-[11px] uppercase tracking-wider font-semibold">
          <span class="material-symbols-outlined text-[14px]">eco</span>
          <span>Malnad Certified</span>
        </span>
      </div>
    </div>
  </div>
  <div class="bg-white">
    <div class="max-w-[1360px] mx-auto px-margin md:px-margin-tablet lg:px-margin-desktop py-2.5 sm:py-3 flex items-center justify-between gap-2 sm:gap-4">
      <a class="flex items-center gap-2 sm:gap-3 shrink-0 min-w-0" data-path="home" href="index.html">
        <div class="w-9 h-9 sm:w-10 sm:h-10 rounded-md bg-[#244C3A] border border-[#C5A66A]/40 flex items-center justify-center text-[#F7F5ED] shrink-0">
          <span class="material-symbols-outlined text-[20px] sm:text-[22px] text-[#C5A66A]">storefront</span>
        </div>
        <div class="flex flex-col min-w-0">
          <div class="flex items-center gap-1.5 sm:gap-2">
            <span class="font-headline-lg text-[18px] sm:text-[22px] font-semibold text-[#244C3A] tracking-tight leading-none">KADAMBA</span>
            <span class="hidden sm:inline-block px-2 py-0.5 rounded bg-[#F5EFE0] text-[#5C4A24] border border-[#C5A66A]/40 text-[10px] font-semibold tracking-wide">Estd. Sirsi</span>
          </div>
          <span class="text-[9px] sm:text-[10px] text-[#55625B] uppercase tracking-[0.14em] sm:tracking-[0.16em] font-semibold mt-0.5 truncate">Retail Enterprise</span>
        </div>
      </a>
      <div class="hidden md:flex flex-1 max-w-lg items-center relative">
        <span class="material-symbols-outlined absolute left-3.5 text-[#55625B] text-[19px]">search</span>
        <input data-global-search class="w-full pl-10 pr-4 py-2 rounded-md bg-[#F7F5ED] border border-[#244C3A]/15 text-[#303B35] text-[13px] focus:outline-none focus:border-[#244C3A] placeholder:text-[#55625B]/75" placeholder="Search 11,000+ groceries, Malenadu spices, daily essentials..." type="text"/>
      </div>
      <div class="flex items-center gap-1.5 sm:gap-2.5 shrink-0">
        <a class="hidden xl:flex items-center gap-1.5 px-3.5 py-2 rounded-md border border-[#244C3A]/20 text-[#244C3A] hover:bg-[#F7F5ED] transition-colors text-[12px] font-semibold" data-path="stores" href="stores.html">
          <span class="material-symbols-outlined text-[17px]">store</span>
          <span>Store Locator</span>
        </a>
        <a class="hidden sm:flex items-center gap-1.5 px-3.5 py-2 rounded-md bg-[#244C3A] text-white hover:bg-[#1B3A2C] transition-colors text-[12px] font-semibold" href="https://wa.me/918384222333" target="_blank" rel="noopener">
          <span class="material-symbols-outlined text-[17px] text-[#C5A66A]">chat</span>
          <span>Santhe Quick Order</span>
        </a>
        <button type="button" data-basket-trigger aria-label="Open Santhe Basket" class="flex items-center gap-1.5 px-2.5 py-1.5 sm:px-3 sm:py-2 rounded-md bg-[#F7F5ED] border border-[#244C3A]/18 hover:border-[#244C3A]/40 transition-colors text-[#303B35] shrink-0">
          <span class="material-symbols-outlined text-[18px] sm:text-[19px] text-[#244C3A]">shopping_basket</span>
          <span class="text-[13px] font-semibold hidden sm:inline">Basket</span>
          <span data-basket-count class="min-w-[18px] sm:min-w-[20px] h-5 px-1 rounded bg-[#244C3A] text-white text-[11px] font-semibold flex items-center justify-center">0</span>
        </button>
        <a href="financial-services.html" data-path="financial-services" title="Member Co-op Portal" aria-label="Member Co-op Portal" class="hidden sm:flex w-9 h-9 rounded-md border border-[#244C3A]/20 text-[#244C3A] hover:bg-[#244C3A] hover:text-white transition-colors items-center justify-center shrink-0">
          <span class="material-symbols-outlined text-[19px]">person</span>
        </a>
        <button id="kadamba-mobile-search-btn" type="button" aria-label="Toggle search" class="md:hidden w-8 h-8 sm:w-9 sm:h-9 rounded-md bg-[#F7F5ED] border border-[#244C3A]/15 text-[#303B35] flex items-center justify-center shrink-0">
          <span class="material-symbols-outlined text-[19px]">search</span>
        </button>
        <button id="kadamba-mobile-menu-btn" type="button" aria-label="Toggle navigation menu" aria-expanded="false" class="md:hidden w-8 h-8 sm:w-9 sm:h-9 rounded-md bg-[#244C3A] text-white flex items-center justify-center shrink-0">
          <span class="material-symbols-outlined text-[19px]">menu</span>
        </button>
      </div>
    </div>
  </div>
  <div class="hidden md:block bg-[#F7F5ED] border-t border-[#244C3A]/10">
    <div class="max-w-[1360px] mx-auto px-margin md:px-margin-tablet lg:px-margin-desktop h-11 flex items-center">
      <nav class="flex items-center gap-1 lg:gap-1.5 overflow-x-auto no-scrollbar py-1 w-full" aria-label="Main navigation">
        ${desktopNavHtml}
      </nav>
    </div>
  </div>
  <div id="kadamba-mobile-search-wrap" class="hidden md:hidden bg-[#EFECE1] px-margin py-2.5 border-t border-[#244C3A]/10">
    <div class="relative flex items-center">
      <span class="material-symbols-outlined absolute left-3 text-[#55625B] text-[19px]">search</span>
      <input data-global-search type="text" placeholder="Search 11,000+ groceries, spices..." class="w-full pl-10 pr-4 py-2 rounded-md bg-white border border-[#244C3A]/20 text-[#303B35] text-[13px] focus:outline-none focus:border-[#244C3A]" />
    </div>
  </div>
  <div id="kadamba-mobile-drawer" class="hidden md:hidden bg-white border-t border-[#244C3A]/15 px-margin py-3 shadow-lg max-h-0 opacity-0 overflow-y-auto transition-all duration-300">
    <div class="grid grid-cols-1 gap-1">${mobileDrawerLinks}</div>
    <div class="mt-3 pt-3 border-t border-[#244C3A]/10 flex items-center justify-between gap-2">
      <a href="https://wa.me/918384222333" target="_blank" rel="noopener" class="flex-1 py-2 px-3 rounded-md bg-[#244C3A] text-white text-[12px] font-semibold flex items-center justify-center gap-1.5">
        <span class="material-symbols-outlined text-[16px] text-[#C5A66A]">chat</span>
        <span>Santhe Quick Order</span>
      </a>
      <a href="stores.html" data-path="stores" class="py-2 px-3 rounded-md bg-[#F7F5ED] border border-[#244C3A]/20 text-[#244C3A] text-[12px] font-semibold flex items-center gap-1">
        <span class="material-symbols-outlined text-[16px]">store</span>
        <span>Stores</span>
      </a>
    </div>
  </div>
</header>`;
}

const currentYear = new Date().getFullYear();

const unifiedFooter = `<footer class="w-full bg-[#1C3B2D] text-[#F7F5ED] mt-space-xl border-t-2 border-[#C5A66A]">
  <div class="max-w-[1360px] mx-auto px-margin md:px-margin-tablet lg:px-margin-desktop pt-space-xl pb-space-lg">
    <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-space-xl pb-space-xl border-b border-[#F7F5ED]/15">
      <div class="lg:col-span-2 flex flex-col gap-space-md">
        <div class="flex items-center gap-3">
          <div class="w-10 h-10 rounded-md bg-[#244C3A] border border-[#C5A66A]/50 flex items-center justify-center text-[#C5A66A]">
            <span class="material-symbols-outlined text-[22px]">storefront</span>
          </div>
          <span class="font-headline-lg text-[20px] font-semibold text-white tracking-tight">KADAMBA GROUP</span>
        </div>
        <p class="text-[13px] leading-relaxed text-[#D8D5C7] max-w-sm">
          Pioneering agricultural cooperative retail, pure Malenadu spices, cold-pressed oils, and comprehensive community financial services rooted in Sirsi, Uttara Kannada since inception.
        </p>
        <div class="flex flex-col gap-2 text-[13px] text-[#E6E3D5]">
          <div class="flex items-start gap-2">
            <span class="material-symbols-outlined text-[#C5A66A] text-[18px] mt-0.5 shrink-0">location_on</span>
            <span>Flagship Complex, College Road, Kasturba Nagar, Sirsi – 581401, Karnataka</span>
          </div>
          <div class="flex items-center gap-2">
            <span class="material-symbols-outlined text-[#C5A66A] text-[18px] shrink-0">call</span>
            <span>Retail Helpline: <a class="hover:text-[#C5A66A] transition-colors" href="tel:+918384222333">08384 - 222333</a> / <a class="hover:text-[#C5A66A] transition-colors" href="tel:+918384222334">222334</a></span>
          </div>
          <div class="flex items-center gap-2">
            <span class="material-symbols-outlined text-[#C5A66A] text-[18px] shrink-0">mail</span>
            <a class="hover:text-[#C5A66A] transition-colors" href="mailto:customercare@kadambagroup.coop">customercare@kadambagroup.coop</a>
          </div>
          <div class="flex items-center gap-2">
            <span class="material-symbols-outlined text-[#C5A66A] text-[18px] shrink-0">chat</span>
            <a class="hover:text-[#C5A66A] transition-colors" href="https://wa.me/918384222333" target="_blank" rel="noopener noreferrer">Official WhatsApp Santhe Desk</a>
          </div>
        </div>
      </div>
      <div class="flex flex-col gap-3">
        <span class="text-[12px] uppercase tracking-wider text-[#C5A66A] font-semibold">Enterprise Verticals</span>
        <ul class="flex flex-col gap-2 text-[13px] text-[#D8D5C7]">
          <li><a class="hover:text-white transition-colors" data-path="supermart" href="supermart.html">Supermart Catalog</a></li>
          <li><a class="hover:text-white transition-colors" data-path="financial-services" href="financial-services.html">Co-operative Credit Bank</a></li>
          <li><a class="hover:text-white transition-colors" data-path="financial-services" href="financial-services.html">Farmer Dividend Schemes</a></li>
          <li><a class="hover:text-white transition-colors" data-path="suppliers" href="suppliers.html">FMCG Brand Partners</a></li>
          <li><a class="hover:text-white transition-colors" data-path="stores" href="stores.html">Sirsi Flagship &amp; Hubs</a></li>
        </ul>
      </div>
      <div class="flex flex-col gap-3">
        <span class="text-[12px] uppercase tracking-wider text-[#C5A66A] font-semibold">Quick Links</span>
        <ul class="flex flex-col gap-2 text-[13px] text-[#D8D5C7]">
          <li><a class="hover:text-white transition-colors" data-path="home" href="index.html">Home Overview</a></li>
          <li><a class="hover:text-white transition-colors" data-path="about-us" href="about-us.html">Heritage &amp; Board</a></li>
          <li><a class="hover:text-white transition-colors" data-path="stores" href="stores.html">Store Locations</a></li>
          <li><a class="hover:text-white transition-colors" data-path="privacy-policy" href="privacy-policy.html">Privacy Policy</a></li>
          <li><a class="hover:text-white transition-colors" data-path="suppliers" href="suppliers.html">Suppliers Portal</a></li>
        </ul>
      </div>
      <div class="flex flex-col gap-3">
        <span class="text-[12px] uppercase tracking-wider text-[#C5A66A] font-semibold">Weekly Santhe Bulletin</span>
        <p class="text-[13px] text-[#D8D5C7]">Get seasonal Malnad harvests, spice arrivals, and special member dividend announcements directly.</p>
        <form class="kadamba-newsletter-form flex flex-col gap-2" novalidate>
          <label class="sr-only" for="footer-newsletter-email">Email address for Weekly Santhe Bulletin</label>
          <input id="footer-newsletter-email" name="email" autocomplete="email" class="px-3.5 py-2.5 rounded-md bg-white text-[#303B35] text-[13px] border border-[#C5A66A]/30 focus:outline-none focus:border-[#C5A66A] placeholder:text-[#55625B]" placeholder="Enter your email address" type="email" required/>
          <button class="px-4 py-2.5 rounded-md bg-[#C5A66A] text-[#1C3B2D] font-semibold text-[13px] hover:bg-[#D5B982] disabled:opacity-60 transition-colors flex items-center justify-center gap-1.5" type="submit">
            <span class="material-symbols-outlined text-[16px]">send</span>
            <span>Subscribe</span>
          </button>
          <div class="newsletter-error hidden p-2.5 rounded-md bg-red-950/60 border border-red-400/50 text-red-100 text-[12px] items-start gap-1.5" role="alert">
            <span class="material-symbols-outlined text-[15px] mt-0.5 shrink-0 text-red-300">error</span>
            <span class="newsletter-error-text">Please enter a valid email address.</span>
          </div>
          <div class="newsletter-success hidden p-2.5 rounded-md bg-[#244C3A] border border-[#C5A66A]/60 text-[#F7F5ED] text-[12px] items-start gap-1.5" role="status">
            <span class="material-symbols-outlined text-[15px] mt-0.5 shrink-0 text-[#C5A66A]">check_circle</span>
            <span class="newsletter-success-text">Subscribed to Weekly Santhe Bulletin!</span>
          </div>
        </form>
      </div>
    </div>
    <div class="pt-space-lg flex flex-col md:flex-row items-center justify-between gap-space-md text-[12px] text-[#C9C6B8]">
      <div class="flex flex-col sm:flex-row items-center gap-2 text-center sm:text-left">
        <span>Co-operative Reg No: KBL/RCS/044/1998</span>
        <span class="hidden sm:inline text-[#C5A66A]">•</span>
        <span>APMC Market Yard Lic: SIR-784</span>
        <span class="hidden sm:inline text-[#C5A66A]">•</span>
        <span>FSSAI Lic: 11221334000412</span>
      </div>
      <div class="text-center md:text-right">© <span class="kadamba-copyright-year">${currentYear}</span> Kadamba Group Retail Enterprise. All Rights Reserved.</div>
    </div>
  </div>
</footer>`;

function applyCorporateDesignTokens(html, currentPath, pageTitle) {
  // Strip any stale relative routeMap scripts
  html = html.replace(/<script>\s*\(function\(\)\s*\{\s*const routeMap\s*=\s*\{\s*"home"\s*:\s*"\.\.\/home_kadamba_supermarket_retail\/code\.html"[\s\S]*?<\/script>/g, '');

  // Replace head fonts & tailwind config uniformly (including the <script id="tailwind-config"> block)
  html = html.replace(
    /<link href="https:\/\/fonts\.googleapis\.com\/css2\?family=Outfit[\s\S]*?<script id="tailwind-config">[\s\S]*?<\/script>/,
    corporateFontsAndTailwind
  );

  if (!html.includes('<title>')) {
    html = html.replace('<head>', `<head><title>${pageTitle}</title>`);
  }

  if (!html.includes('assets/js/kadamba-app.js')) {
    html = html.replace('</head>', `${sharedAssetsHead}\n</head>`);
  }

  // Responsive container padding and main top spacing (before injecting header/footer which already have responsive classes)
  html = html.replace(/px-margin-desktop/g, 'px-margin md:px-margin-tablet lg:px-margin-desktop');
  html = html.replace('<main class="w-full pt-44 bg-surface">', '<main class="w-full kadamba-main bg-surface">');

  // Replace entire <header>...</header> and <footer>...</footer> with unified corporate shell
  html = html.replace(/<header[\s\S]*?<\/header>/, buildUnifiedHeader(currentPath));
  html = html.replace(/<footer[\s\S]*?<\/footer>/, unifiedFooter);

  // Replace all AI-generated aida-public image links with verified authentic Unsplash photography
  html = replaceAiImagesWithAuthenticPhotos(html);

  // Update href="#" on all data-path elements
  for (const [key, dest] of Object.entries(routeMap)) {
    const regex1 = new RegExp(`href="#"\\s+data-path="${key}"`, 'g');
    const regex2 = new RegExp(`data-path="${key}"\\s+href="#"`, 'g');
    html = html.replace(regex1, `href="${dest}" data-path="${key}"`);
    html = html.replace(regex2, `data-path="${key}" href="${dest}"`);
  }

  // Remove AI-like decorative elements & excessive rounding / animations
  html = html.replace(/\s*decoration-wavy\s*/g, ' ');
  html = html.replace(/\s*decoration-2\s*/g, ' ');
  html = html.replace(/\s*animate-pulse\s*/g, ' ');
  html = html.replace(/<div class="[^"]*blur-[23]xl[^"]*"><\/div>\s*/g, '');
  html = html.replace(/focus:shadow-\[0_0_0_2px_#f36b35\]/g, 'focus:shadow-[0_0_0_2px_#244C3A]');
  html = html.replace(/focus-within:shadow-\[0_0_0_2px_#f36b35\]/g, 'focus-within:shadow-[0_0_0_2px_#244C3A]');
  html = html.replace(/bg-surface-container-lowest rounded-xl/g, 'bg-surface-container-lowest rounded-lg border border-[#244C3A]/12');
  html = html.replace(/bg-surface-container-lowest rounded-2xl/g, 'bg-surface-container-lowest rounded-lg border border-[#244C3A]/12');
  html = html.replace(/rounded-2xl bg-surface-container-lowest/g, 'rounded-lg bg-surface-container-lowest border border-[#244C3A]/12');
  html = html.replace(/rounded-xl bg-surface-container-lowest/g, 'rounded-lg bg-surface-container-lowest border border-[#244C3A]/12');

  // Insert universal nav script before </body>
  if (html.includes('</body>')) {
    html = html.replace('</body>', `${navScript}\n</body>`);
  } else {
    html += navScript;
  }

  return html;
}


function enhanceHomePage(html) {
  // Refine Hero frame & headline tone (remove bright underline, add crisp champagne gold accent rule & border)
  html = html.replace(
    '<section class="relative w-full rounded-2xl overflow-hidden bg-surface-container-high shadow-lg">',
    '<section class="relative w-full rounded-lg overflow-hidden bg-white border border-[#244C3A]/15 shadow-sm">'
  );
  html = html.replace(
    '<div class="grid grid-cols-1 lg:grid-cols-12 min-h-[580px]">',
    '<div class="grid grid-cols-1 lg:grid-cols-12 lg:min-h-[520px] items-stretch">'
  );
  html = html.replace(
    /class="text-primary underline decoration-tertiary-container\s*">All in One Place\.<\/span>/,
    'class="text-[#244C3A]">All in One Place.</span>'
  );
  html = html.replace(
    '<div class="inline-flex items-center gap-space-xs px-3.5 py-1.5 rounded-full bg-tertiary-fixed text-on-tertiary-fixed shadow-sm">',
    '<div class="inline-flex items-center gap-2 px-3 py-1 rounded bg-[#F5EFE0] text-[#5C4A24] border border-[#C5A66A]/45">'
  );
  html = html.replace(
    '<a class="inline-flex items-center gap-space-xs px-space-lg py-3.5 rounded-full bg-primary-container text-on-primary font-label-lg text-label-lg hover:bg-primary shadow-md transition-all"',
    '<a class="inline-flex items-center gap-2 px-6 py-3 rounded-md bg-[#244C3A] border border-transparent text-white font-semibold text-[14px] hover:bg-[#1B3A2C] transition-colors"'
  );
  html = html.replace(
    '<a class="inline-flex items-center gap-space-xs px-space-lg py-3.5 rounded-full bg-surface-container-lowest text-on-surface hover:bg-surface-container-highest font-label-lg text-label-lg shadow-sm transition-all"',
    '<a class="inline-flex items-center gap-2 px-6 py-3 rounded-md bg-[#F7F5ED] text-[#244C3A] border border-[#244C3A]/25 hover:bg-[#EFECE1] font-semibold text-[14px] transition-colors"'
  );
  html = html.replace(
    'class="flex flex-col bg-surface-container-lowest/80 backdrop-blur-sm p-3 rounded-xl shadow-sm"',
    'class="flex flex-col bg-[#F7F5ED] border border-[#244C3A]/12 p-3 rounded-md"'
  );
  // Make sure all 4 metric boxes get the same refined border
  html = html.replace(
    /class="flex flex-col bg-surface-container-lowest\/80 backdrop-blur-sm p-3 rounded-xl shadow-sm"/g,
    'class="flex flex-col bg-[#F7F5ED] border border-[#244C3A]/12 p-3 rounded-md"'
  );
  // Align right hero image column padding & container height cleanly with the left editorial column
  html = html.replace(
    '<div class="lg:col-span-5 relative flex items-center justify-center p-space-md lg:p-space-lg">',
    '<div class="lg:col-span-5 relative flex items-stretch p-space-lg md:p-space-xl pt-0 lg:pt-space-xl lg:pl-0">'
  );
  html = html.replace(
    '<div class="relative w-full h-[360px] lg:h-full max-h-[500px] rounded-xl overflow-hidden shadow-xl">',
    '<div class="relative w-full h-[340px] sm:h-[400px] lg:h-full rounded-lg overflow-hidden border border-[#244C3A]/15 shadow-sm bg-[#EFECE1]">'
  );
  html = html.replace(
    '<div class="absolute bottom-4 left-4 right-4 bg-surface-container-lowest/95 backdrop-blur-md p-space-md rounded-xl shadow-lg flex items-center justify-between">',
    '<div class="absolute bottom-3 left-3 right-3 bg-white/95 backdrop-blur-sm px-4 py-3 rounded-md border border-[#244C3A]/12 shadow-sm flex items-center justify-between gap-2">'
  );

  // Refine Section 3: Santhe Flash Steals (preserving all product details, prices, discounts & availability)
  const refinedFlashSteals = `<!-- ==================== 3. TODAY'S SUPER DEALS & FLASH DISCOUNTS ==================== -->
<section class="mt-space-xl p-space-lg md:p-space-xl rounded-lg bg-[#EFECE1] border border-[#244C3A]/12" id="flash-steals">
  <div class="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-space-lg border-b border-[#244C3A]/10">
    <div>
      <div class="flex flex-wrap items-center gap-2.5">
        <span class="w-5 h-[2px] bg-[#C5A66A]"></span>
        <h2 class="font-display-md text-[26px] md:text-[30px] text-[#244C3A] leading-tight">Santhe Flash Steals</h2>
        <span class="px-2 py-0.5 rounded bg-[#F5EFE0] text-[#5C4A24] border border-[#C5A66A]/60 text-[10px] font-semibold uppercase tracking-wider">Limited Stock</span>
      </div>
      <p class="text-[13px] text-[#55625B] mt-1.5">Handpicked wholesale direct discounts valid until 9:30 PM today.</p>
    </div>
    <!-- Understated Countdown Display -->
    <div class="inline-flex items-center gap-2.5 bg-white border border-[#244C3A]/15 px-3.5 py-2 rounded-md self-start sm:self-auto shrink-0">
      <span class="material-symbols-outlined text-[#C5A66A] text-[17px]">schedule</span>
      <span class="text-[11px] font-semibold text-[#55625B] uppercase tracking-wider">Ends In</span>
      <div class="flex items-center gap-1 text-[13px] font-semibold text-[#244C3A] tabular-nums">
        <span class="bg-[#F7F5ED] border border-[#244C3A]/10 px-1.5 py-0.5 rounded">05</span>
        <span class="text-[#7A857E]">:</span>
        <span class="bg-[#F7F5ED] border border-[#244C3A]/10 px-1.5 py-0.5 rounded">42</span>
        <span class="text-[#7A857E]">:</span>
        <span class="bg-[#F7F5ED] border border-[#244C3A]/10 px-1.5 py-0.5 rounded" id="timer-sec">18</span>
      </div>
    </div>
  </div>
  <!-- Deals Grid (4 Standardized Product Cards) -->
  <div class="mt-space-lg grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-5 items-stretch">
    <!-- Deal Item 1: Alphonso Mango Box -->
    <article class="flash-deal-card group h-full bg-white rounded-lg border border-[#244C3A]/12 overflow-hidden flex flex-col justify-between shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:border-[#244C3A]/35 hover:shadow-md">
      <div class="relative w-full aspect-[4/3] bg-[#F7F5ED] overflow-hidden border-b border-[#244C3A]/10 shrink-0">
        <img class="w-full h-full object-cover object-center transition-transform duration-300 group-hover:scale-[1.03]" src="${PHOTOS.mangoes}" alt="Alphonso Mango Box (1 Dozen) - Naturally ripened from Dharwad orchards"/>
        <span class="absolute top-3 left-3 px-2.5 py-0.5 rounded bg-[#F5EFE0] text-[#5C4A24] border border-[#C5A66A]/65 text-[11px] font-semibold shadow-sm">Save ₹50</span>
      </div>
      <div class="p-4 flex-1 flex flex-col justify-between gap-4">
        <div class="flex flex-col gap-1">
          <span class="text-[11px] font-semibold text-[#2E5A44] uppercase tracking-[0.08em]">Seasonal Farm Harvest</span>
          <h4 class="font-sans text-[15px] font-semibold text-[#303B35] leading-snug line-clamp-1">Alphonso Mango Box (1 Dozen)</h4>
          <p class="text-[13px] text-[#55625B] leading-snug line-clamp-2">Naturally ripened, Dharwad orchards</p>
        </div>
        <div class="pt-3 border-t border-[#244C3A]/10 flex items-end justify-between gap-2 mt-auto">
          <div class="flex flex-col">
            <span class="font-price-hero text-[21px] font-bold text-[#244C3A] leading-none tabular-nums">₹149</span>
            <div class="flex items-baseline gap-1 mt-1">
              <span class="text-[10px] uppercase tracking-wider text-[#7A857E] font-medium">MRP</span>
              <span class="text-[13px] font-medium text-[#7A857E] line-through tabular-nums">₹199</span>
            </div>
          </div>
          <div class="flash-deal-cta shrink-0">
            <button type="button" class="px-3.5 py-2 rounded-md bg-[#244C3A] text-white text-[12px] font-semibold hover:bg-[#1B3A2C] transition-colors inline-flex items-center gap-1" onclick="handleAddToCart(this)">
              <span class="material-symbols-outlined text-[15px]">add</span>
              <span>ADD</span>
            </button>
          </div>
        </div>
      </div>
    </article>
    <!-- Deal Item 2: Saras Pure Cow Ghee -->
    <article class="flash-deal-card group h-full bg-white rounded-lg border border-[#244C3A]/12 overflow-hidden flex flex-col justify-between shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:border-[#244C3A]/35 hover:shadow-md">
      <div class="relative w-full aspect-[4/3] bg-[#F7F5ED] overflow-hidden border-b border-[#244C3A]/10 shrink-0">
        <img class="w-full h-full object-cover object-center transition-transform duration-300 group-hover:scale-[1.03]" src="${PHOTOS.dairyMilk}" alt="Saras Pure Cow Ghee 1 Litre - Aromatic traditional bilona style"/>
        <span class="absolute top-3 left-3 px-2.5 py-0.5 rounded bg-[#244C3A] text-white border border-[#C5A66A]/40 text-[11px] font-semibold shadow-sm">22% OFF</span>
      </div>
      <div class="p-4 flex-1 flex flex-col justify-between gap-4">
        <div class="flex flex-col gap-1">
          <span class="text-[11px] font-semibold text-[#2E5A44] uppercase tracking-[0.08em]">Dairy Essential</span>
          <h4 class="font-sans text-[15px] font-semibold text-[#303B35] leading-snug line-clamp-1">Saras Pure Cow Ghee • 1 Litre</h4>
          <p class="text-[13px] text-[#55625B] leading-snug line-clamp-2">Aromatic, traditional bilona style</p>
        </div>
        <div class="pt-3 border-t border-[#244C3A]/10 flex items-end justify-between gap-2 mt-auto">
          <div class="flex flex-col">
            <span class="font-price-hero text-[21px] font-bold text-[#244C3A] leading-none tabular-nums">₹580</span>
            <div class="flex items-baseline gap-1 mt-1">
              <span class="text-[10px] uppercase tracking-wider text-[#7A857E] font-medium">MRP</span>
              <span class="text-[13px] font-medium text-[#7A857E] line-through tabular-nums">₹745</span>
            </div>
          </div>
          <div class="flash-deal-cta shrink-0">
            <button type="button" class="px-3.5 py-2 rounded-md bg-[#244C3A] text-white text-[12px] font-semibold hover:bg-[#1B3A2C] transition-colors inline-flex items-center gap-1" onclick="handleAddToCart(this)">
              <span class="material-symbols-outlined text-[15px]">add</span>
              <span>ADD</span>
            </button>
          </div>
        </div>
      </div>
    </article>
    <!-- Deal Item 3: Sona Masoori 10kg -->
    <article class="flash-deal-card group h-full bg-white rounded-lg border border-[#244C3A]/12 overflow-hidden flex flex-col justify-between shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:border-[#244C3A]/35 hover:shadow-md">
      <div class="relative w-full aspect-[4/3] bg-[#F7F5ED] overflow-hidden border-b border-[#244C3A]/10 shrink-0">
        <img class="w-full h-full object-cover object-center transition-transform duration-300 group-hover:scale-[1.03]" src="${PHOTOS.riceGrains}" alt="Sona Masoori Rice 10 kg - 12-month aged non-sticky grains"/>
        <span class="absolute top-3 left-3 px-2.5 py-0.5 rounded bg-[#E6EDE9] text-[#244C3A] border border-[#244C3A]/20 text-[11px] font-semibold shadow-sm">Best Value</span>
      </div>
      <div class="p-4 flex-1 flex flex-col justify-between gap-4">
        <div class="flex flex-col gap-1">
          <span class="text-[11px] font-semibold text-[#2E5A44] uppercase tracking-[0.08em]">Staple Rice</span>
          <h4 class="font-sans text-[15px] font-semibold text-[#303B35] leading-snug line-clamp-1">Sona Masoori Rice (10 kg)</h4>
          <p class="text-[13px] text-[#55625B] leading-snug line-clamp-2">12-month aged, non-sticky grains</p>
        </div>
        <div class="pt-3 border-t border-[#244C3A]/10 flex items-end justify-between gap-2 mt-auto">
          <div class="flex flex-col">
            <span class="font-price-hero text-[21px] font-bold text-[#244C3A] leading-none tabular-nums">₹599</span>
            <div class="flex items-baseline gap-1 mt-1">
              <span class="text-[10px] uppercase tracking-wider text-[#7A857E] font-medium">MRP</span>
              <span class="text-[13px] font-medium text-[#7A857E] line-through tabular-nums">₹720</span>
            </div>
          </div>
          <div class="flash-deal-cta shrink-0">
            <button type="button" class="px-3.5 py-2 rounded-md bg-[#244C3A] text-white text-[12px] font-semibold hover:bg-[#1B3A2C] transition-colors inline-flex items-center gap-1" onclick="handleAddToCart(this)">
              <span class="material-symbols-outlined text-[15px]">add</span>
              <span>ADD</span>
            </button>
          </div>
        </div>
      </div>
    </article>
    <!-- Deal Item 4: Wai Wai Instant Noodles -->
    <article class="flash-deal-card group h-full bg-white rounded-lg border border-[#244C3A]/12 overflow-hidden flex flex-col justify-between shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:border-[#244C3A]/35 hover:shadow-md">
      <div class="relative w-full aspect-[4/3] bg-[#F7F5ED] overflow-hidden border-b border-[#244C3A]/10 shrink-0">
        <img class="w-full h-full object-cover object-center transition-transform duration-300 group-hover:scale-[1.03]" src="${PHOTOS.pantryGroceries}" alt="Wai Wai Masala 12-Pack - Ready to eat signature Malnad favorite"/>
        <span class="absolute top-3 left-3 px-2.5 py-0.5 rounded bg-[#F5EFE0] text-[#5C4A24] border border-[#C5A66A]/65 text-[11px] font-semibold shadow-sm">Snack Special</span>
      </div>
      <div class="p-4 flex-1 flex flex-col justify-between gap-4">
        <div class="flex flex-col gap-1">
          <span class="text-[11px] font-semibold text-[#2E5A44] uppercase tracking-[0.08em]">Packaged Bites</span>
          <h4 class="font-sans text-[15px] font-semibold text-[#303B35] leading-snug line-clamp-1">Wai Wai Masala 12-Pack</h4>
          <p class="text-[13px] text-[#55625B] leading-snug line-clamp-2">Ready to eat, signature Malnad fav</p>
        </div>
        <div class="pt-3 border-t border-[#244C3A]/10 flex items-end justify-between gap-2 mt-auto">
          <div class="flex flex-col">
            <span class="font-price-hero text-[21px] font-bold text-[#244C3A] leading-none tabular-nums">₹99</span>
            <div class="flex items-baseline gap-1 mt-1">
              <span class="text-[10px] uppercase tracking-wider text-[#7A857E] font-medium">MRP</span>
              <span class="text-[13px] font-medium text-[#7A857E] line-through tabular-nums">₹130</span>
            </div>
          </div>
          <div class="flash-deal-cta shrink-0">
            <button type="button" class="px-3.5 py-2 rounded-md bg-[#244C3A] text-white text-[12px] font-semibold hover:bg-[#1B3A2C] transition-colors inline-flex items-center gap-1" onclick="handleAddToCart(this)">
              <span class="material-symbols-outlined text-[15px]">add</span>
              <span>ADD</span>
            </button>
          </div>
        </div>
      </div>
    </article>
  </div>
</section>`;

  html = html.replace(
    /<!-- ==================== 3\. TODAY'S SUPER DEALS & FLASH DISCOUNTS ==================== -->[\s\S]*?<!-- ==================== 4\. SHOP BY SANTHE CATEGORY ==================== -->/,
    `${refinedFlashSteals}\n<!-- ==================== 4. SHOP BY SANTHE CATEGORY ==================== -->`
  );

  // Refine Section 4: Shop by Santhe Category (unique images, deep-links to departments, subtle hover)
  const refinedCategorySection = `<!-- ==================== 4. SHOP BY SANTHE CATEGORY ==================== -->
<section class="mt-space-xl" id="santhe-categories">
  <div class="flex flex-col sm:flex-row sm:items-end justify-between gap-3 mb-space-lg">
    <div>
      <div class="flex items-center gap-2 text-[#2E5A44] text-[11px] font-semibold uppercase tracking-[0.14em]">
        <span class="w-5 h-[2px] bg-[#C5A66A]"></span>
        <span>Departmental Shelves</span>
      </div>
      <h2 class="font-headline-lg text-headline-lg text-[#244C3A] mt-1">Shop by Santhe Category</h2>
    </div>
    <a class="inline-flex items-center gap-1 text-[13px] font-semibold text-[#244C3A] hover:text-[#1B3A2C] border-b border-[#C5A66A] pb-0.5 self-start sm:self-auto transition-colors" data-path="supermart" href="supermart.html">
      <span>View all 24 departments</span>
      <span class="material-symbols-outlined text-[17px]">chevron_right</span>
    </a>
  </div>
  <!-- 6 Category Cards -->
  <div class="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-space-md items-stretch">
    <a class="category-card group h-full flex flex-col items-center justify-between bg-white p-4 sm:p-5 rounded-lg border border-[#244C3A]/12 shadow-sm hover:-translate-y-0.5 hover:border-[#244C3A]/35 hover:shadow-md transition-all duration-200 text-center" href="supermart.html?cat=fresh">
      <div class="w-20 h-20 rounded-full overflow-hidden mb-3 bg-[#F7F5ED] border border-[#C5A66A]/45 shrink-0">
        <img class="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-300" src="${PHOTOS.freshProduce}" alt="Fresh Veggies - Daily 6 AM arrivals"/>
      </div>
      <div class="flex flex-col items-center">
        <span class="text-[14px] font-semibold text-[#303B35] group-hover:text-[#244C3A] transition-colors leading-snug">Fresh Veggies</span>
        <span class="text-[12px] text-[#55625B] mt-0.5">Daily 6 AM arrivals</span>
      </div>
    </a>
    <a class="category-card group h-full flex flex-col items-center justify-between bg-white p-4 sm:p-5 rounded-lg border border-[#244C3A]/12 shadow-sm hover:-translate-y-0.5 hover:border-[#244C3A]/35 hover:shadow-md transition-all duration-200 text-center" href="supermart.html?cat=spices">
      <div class="w-20 h-20 rounded-full overflow-hidden mb-3 bg-[#F7F5ED] border border-[#C5A66A]/45 shrink-0">
        <img class="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-300" src="${PHOTOS.spices}" alt="Spices &amp; Dals - Estate grade Malnad"/>
      </div>
      <div class="flex flex-col items-center">
        <span class="text-[14px] font-semibold text-[#303B35] group-hover:text-[#244C3A] transition-colors leading-snug">Spices &amp; Dals</span>
        <span class="text-[12px] text-[#55625B] mt-0.5">Estate grade Malnad</span>
      </div>
    </a>
    <a class="category-card group h-full flex flex-col items-center justify-between bg-white p-4 sm:p-5 rounded-lg border border-[#244C3A]/12 shadow-sm hover:-translate-y-0.5 hover:border-[#244C3A]/35 hover:shadow-md transition-all duration-200 text-center" href="supermart.html?cat=dairy">
      <div class="w-20 h-20 rounded-full overflow-hidden mb-3 bg-[#F7F5ED] border border-[#C5A66A]/45 shrink-0">
        <img class="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-300" src="${PHOTOS.dairyMilk}" alt="Dairy &amp; Ghee - Saras &amp; Nandini"/>
      </div>
      <div class="flex flex-col items-center">
        <span class="text-[14px] font-semibold text-[#303B35] group-hover:text-[#244C3A] transition-colors leading-snug">Dairy &amp; Ghee</span>
        <span class="text-[12px] text-[#55625B] mt-0.5">Saras &amp; Nandini</span>
      </div>
    </a>
    <a class="category-card group h-full flex flex-col items-center justify-between bg-white p-4 sm:p-5 rounded-lg border border-[#244C3A]/12 shadow-sm hover:-translate-y-0.5 hover:border-[#244C3A]/35 hover:shadow-md transition-all duration-200 text-center" href="supermart.html?cat=snacks">
      <div class="w-20 h-20 rounded-full overflow-hidden mb-3 bg-[#F7F5ED] border border-[#C5A66A]/45 shrink-0">
        <img class="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-300" src="${PHOTOS.bakeryCookies}" alt="Packaged Snacks - Malenadu crunch"/>
      </div>
      <div class="flex flex-col items-center">
        <span class="text-[14px] font-semibold text-[#303B35] group-hover:text-[#244C3A] transition-colors leading-snug">Packaged Snacks</span>
        <span class="text-[12px] text-[#55625B] mt-0.5">Malenadu crunch</span>
      </div>
    </a>
    <a class="category-card group h-full flex flex-col items-center justify-between bg-white p-4 sm:p-5 rounded-lg border border-[#244C3A]/12 shadow-sm hover:-translate-y-0.5 hover:border-[#244C3A]/35 hover:shadow-md transition-all duration-200 text-center" href="supermart.html?cat=wellness">
      <div class="w-20 h-20 rounded-full overflow-hidden mb-3 bg-[#F7F5ED] border border-[#C5A66A]/45 shrink-0">
        <img class="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-300" src="${PHOTOS.turmeric}" alt="Ayurvedic Health - Herbal &amp; wild honey"/>
      </div>
      <div class="flex flex-col items-center">
        <span class="text-[14px] font-semibold text-[#303B35] group-hover:text-[#244C3A] transition-colors leading-snug">Ayurvedic Health</span>
        <span class="text-[12px] text-[#55625B] mt-0.5">Herbal &amp; wild honey</span>
      </div>
    </a>
    <a class="category-card group h-full flex flex-col items-center justify-between bg-white p-4 sm:p-5 rounded-lg border border-[#244C3A]/12 shadow-sm hover:-translate-y-0.5 hover:border-[#244C3A]/35 hover:shadow-md transition-all duration-200 text-center" href="supermart.html?cat=essentials">
      <div class="w-20 h-20 rounded-full overflow-hidden mb-3 bg-[#F7F5ED] border border-[#C5A66A]/45 shrink-0">
        <img class="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-300" src="${PHOTOS.homeCare}" alt="Cleaners &amp; Care - Daily hygiene"/>
      </div>
      <div class="flex flex-col items-center">
        <span class="text-[14px] font-semibold text-[#303B35] group-hover:text-[#244C3A] transition-colors leading-snug">Cleaners &amp; Care</span>
        <span class="text-[12px] text-[#55625B] mt-0.5">Daily hygiene</span>
      </div>
    </a>
  </div>
</section>
<!-- ==================== 5. OFFICIAL BRAND PARTNERS MARQUEE ==================== -->`;

  html = html.replace(
    /<!-- ==================== 4\. SHOP BY SANTHE CATEGORY ==================== -->[\s\S]*?<!-- ==================== 5\. OFFICIAL BRAND PARTNERS MARQUEE ==================== -->/,
    refinedCategorySection
  );

  // Refine Section 5: Authorized Distribution & Retail FMCG Partners
  const partnerBrands = [
    { name: 'WAI WAI', sub: 'Snacks & Noodles' },
    { name: 'Pedigree', sub: 'Pet Nutrition' },
    { name: 'LEVISTA', sub: 'Coorg Coffee' },
    { name: 'Shree Masala', sub: 'Flours & Spices' },
    { name: 'UNIBIC', sub: 'Bakery & Biscuits' },
    { name: 'Kwality', sub: 'Dairy & Cereals' },
    { name: 'SARAS GHEE', sub: 'Pure Cow Ghee' },
    { name: 'GRB', sub: 'Dairy & Mixes' },
    { name: 'K.P. Namboodiri’s', sub: 'Herbal Oral Care' },
    { name: 'LAVIAN', sub: 'Confectionery' }
  ];

  const renderPartnerCards = (isClone) => partnerBrands.map((b) =>
    `<a href="suppliers.html" data-path="suppliers"${isClone ? ' tabindex="-1"' : ''} class="partner-brand-tile w-[176px] h-[74px] px-4 py-3 rounded-md bg-[#F7F5ED] border border-[#244C3A]/12 hover:bg-white hover:border-[#C5A66A] transition-colors flex flex-col items-center justify-center text-center shrink-0">
      <span class="font-headline-sm text-[15px] font-semibold text-[#244C3A] tracking-wide leading-tight whitespace-nowrap">${b.name}</span>
      <span class="text-[10px] uppercase tracking-[0.12em] text-[#55625B] mt-1 whitespace-nowrap">${b.sub}</span>
    </a>`
  ).join('');

  const refinedPartnersSection = `<!-- ==================== 5. OFFICIAL BRAND PARTNERS MARQUEE ==================== -->
<section class="mt-space-xl py-space-lg bg-white rounded-lg border border-[#244C3A]/12 shadow-sm overflow-hidden" id="fmcg-partners">
  <div class="px-space-lg mb-space-md pb-3 border-b border-[#244C3A]/10 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
    <div class="flex items-center gap-2">
      <span class="w-4 h-[2px] bg-[#C5A66A]"></span>
      <span class="text-[11px] text-[#303B35] uppercase tracking-[0.14em] font-semibold">Authorized Distribution &amp; Retail FMCG Partners</span>
    </div>
    <div class="flex items-center gap-4">
      <span class="text-[12px] text-[#2E5A44] font-semibold flex items-center gap-1">
        <span class="material-symbols-outlined text-[15px] text-[#C5A66A]">verified</span> Direct Factory Sourced
      </span>
      <a href="suppliers.html" data-path="suppliers" class="text-[12px] font-semibold text-[#244C3A] hover:underline flex items-center gap-0.5">
        <span>All Partners</span>
        <span class="material-symbols-outlined text-[15px]">chevron_right</span>
      </a>
    </div>
  </div>
  <!-- Smooth Horizontal Partner Strip -->
  <div class="partner-marquee-viewport px-space-lg py-2">
    <div class="partner-marquee-track">
      <div class="flex items-center gap-4">${renderPartnerCards(false)}</div>
      <div class="partner-marquee-clone flex items-center gap-4" aria-hidden="true">${renderPartnerCards(true)}</div>
    </div>
  </div>
</section>
<!-- ==================== 6. THE MALENADU ADVANTAGE ==================== -->`;

  html = html.replace(
    /<!-- ==================== 5\. OFFICIAL BRAND PARTNERS MARQUEE ==================== -->[\s\S]*?<!-- ==================== 6\. THE MALENADU ADVANTAGE ==================== -->/,
    refinedPartnersSection
  );

  // Refine Section 6: The Kadamba Promise (4-card corporate layout, consistent icons/heights, subtle hover)
  const refinedPromiseSection = `<!-- ==================== 6. THE MALENADU ADVANTAGE ==================== -->
<section class="mt-space-xl" id="kadamba-promise">
  <div class="text-center max-w-2xl mx-auto mb-space-xl">
    <div class="inline-flex items-center gap-2.5 text-[#2E5A44] text-[11px] font-semibold uppercase tracking-[0.14em]">
      <span class="w-5 h-[2px] bg-[#C5A66A]"></span>
      <span>The Kadamba Promise</span>
      <span class="w-5 h-[2px] bg-[#C5A66A]"></span>
    </div>
    <h2 class="font-headline-lg text-headline-lg text-[#244C3A] mt-2">Why Sirsi Families Trust Us Since Day One</h2>
    <p class="font-body-md text-body-md text-[#55625B] mt-2">
      Rooted in Uttara Kannada’s cooperative soil, we marry regional farmers’ hard work with fair prices and strict grocery quality checks.
    </p>
  </div>
  <!-- 4 Feature Blocks -->
  <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-space-md items-stretch">
    <!-- Feature 1 -->
    <article class="promise-card group h-full p-space-lg rounded-lg bg-white border border-[#244C3A]/12 flex flex-col justify-between shadow-sm hover:-translate-y-0.5 hover:border-[#244C3A]/35 hover:shadow-md transition-all duration-200">
      <div>
        <div class="w-11 h-11 rounded-md bg-[#E6EDE9] border border-[#C5A66A]/45 text-[#244C3A] group-hover:bg-[#244C3A] group-hover:text-[#F7F5ED] transition-colors flex items-center justify-center mb-space-md shrink-0">
          <span class="material-symbols-outlined text-[22px]">agriculture</span>
        </div>
        <h3 class="font-headline-sm text-headline-sm text-[#244C3A] leading-snug">100% Direct Farm Fresh</h3>
        <p class="font-body-sm text-body-sm text-[#55625B] mt-2 leading-relaxed">
          Vegetables, fruits, and arecanut produce procured directly from registered Sirsi APMC farmers at guaranteed remunerative rates.
        </p>
      </div>
      <div class="mt-space-md pt-3 border-t border-[#244C3A]/10 flex items-center justify-between gap-2">
        <span class="text-[11px] font-semibold text-[#2E5A44] uppercase tracking-[0.08em]">Zero Middlemen</span>
        <span class="w-4 h-[2px] bg-[#C5A66A]"></span>
      </div>
    </article>
    <!-- Feature 2 -->
    <article class="promise-card group h-full p-space-lg rounded-lg bg-white border border-[#244C3A]/12 flex flex-col justify-between shadow-sm hover:-translate-y-0.5 hover:border-[#244C3A]/35 hover:shadow-md transition-all duration-200">
      <div>
        <div class="w-11 h-11 rounded-md bg-[#E6EDE9] border border-[#C5A66A]/45 text-[#244C3A] group-hover:bg-[#244C3A] group-hover:text-[#F7F5ED] transition-colors flex items-center justify-center mb-space-md shrink-0">
          <span class="material-symbols-outlined text-[22px]">inventory_2</span>
        </div>
        <h3 class="font-headline-sm text-headline-sm text-[#244C3A] leading-snug">11,000+ Items Under 1 Roof</h3>
        <p class="font-body-sm text-body-sm text-[#55625B] mt-2 leading-relaxed">
          From daily dairy and Malenadu whole black pepper to branded home appliances, cosmetics, and seasonal gifting hampers.
        </p>
      </div>
      <div class="mt-space-md pt-3 border-t border-[#244C3A]/10 flex items-center justify-between gap-2">
        <span class="text-[11px] font-semibold text-[#2E5A44] uppercase tracking-[0.08em]">Largest Catalog in Town</span>
        <span class="w-4 h-[2px] bg-[#C5A66A]"></span>
      </div>
    </article>
    <!-- Feature 3 -->
    <article class="promise-card group h-full p-space-lg rounded-lg bg-white border border-[#244C3A]/12 flex flex-col justify-between shadow-sm hover:-translate-y-0.5 hover:border-[#244C3A]/35 hover:shadow-md transition-all duration-200">
      <div>
        <div class="w-11 h-11 rounded-md bg-[#E6EDE9] border border-[#C5A66A]/45 text-[#244C3A] group-hover:bg-[#244C3A] group-hover:text-[#F7F5ED] transition-colors flex items-center justify-center mb-space-md shrink-0">
          <span class="material-symbols-outlined text-[22px]">shield_person</span>
        </div>
        <h3 class="font-headline-sm text-headline-sm text-[#244C3A] leading-snug">Co-operative Transparency</h3>
        <p class="font-body-sm text-body-sm text-[#55625B] mt-2 leading-relaxed">
          Governed under Karnataka Souharda Sahakari Act. Member deposits are safeguarded with statutory reserves and regular audits.
        </p>
      </div>
      <div class="mt-space-md pt-3 border-t border-[#244C3A]/10 flex items-center justify-between gap-2">
        <span class="text-[11px] font-semibold text-[#2E5A44] uppercase tracking-[0.08em]">12,000+ Active Members</span>
        <span class="w-4 h-[2px] bg-[#C5A66A]"></span>
      </div>
    </article>
    <!-- Feature 4 -->
    <article class="promise-card group h-full p-space-lg rounded-lg bg-white border border-[#244C3A]/12 flex flex-col justify-between shadow-sm hover:-translate-y-0.5 hover:border-[#244C3A]/35 hover:shadow-md transition-all duration-200">
      <div>
        <div class="w-11 h-11 rounded-md bg-[#E6EDE9] border border-[#C5A66A]/45 text-[#244C3A] group-hover:bg-[#244C3A] group-hover:text-[#F7F5ED] transition-colors flex items-center justify-center mb-space-md shrink-0">
          <span class="material-symbols-outlined text-[22px]">price_check</span>
        </div>
        <h3 class="font-headline-sm text-headline-sm text-[#244C3A] leading-snug">Fair Wholesale Pricing</h3>
        <p class="font-body-sm text-body-sm text-[#55625B] mt-2 leading-relaxed">
          We purchase in bulk trainloads and pass volume discounts directly to both everyday walk-in households and rural kirana shops.
        </p>
      </div>
      <div class="mt-space-md pt-3 border-t border-[#244C3A]/10 flex items-center justify-between gap-2">
        <span class="text-[11px] font-semibold text-[#2E5A44] uppercase tracking-[0.08em]">Community Dividends</span>
        <span class="w-4 h-[2px] bg-[#C5A66A]"></span>
      </div>
    </article>
  </div>
</section>
<!-- ==================== 7. FLAGSHIP STORE SNAPSHOT & WHATSAPP SANTHE ==================== -->`;

  html = html.replace(
    /<!-- ==================== 6\. THE MALENADU ADVANTAGE ==================== -->[\s\S]*?<!-- ==================== 7\. FLAGSHIP STORE SNAPSHOT & WHATSAPP SANTHE ==================== -->/,
    refinedPromiseSection
  );

  // Replace Section 7 wooden-texture image with authentic grocery delivery photograph while preserving layout, dimensions & overlay
  html = html.replace(
    /<div class="w-full h-full bg-cover bg-center" data-alt="Kadamba Supermart, College Road, Sirsi, Karnataka" style="background-image: url\('[^']*photo-1597113366853-fea190b6cd82[^']*'\)"\s*><\/div>\s*<div class="absolute inset-0 bg-gradient-to-t from-inverse-surface\/80 via-transparent to-transparent flex flex-col justify-end p-space-md text-inverse-on-surface">/,
    `<img class="w-full h-full object-cover object-center" src="${PHOTOS.groceryDelivery}" alt="Kadamba Supermart grocery packing and home delivery in Sirsi"/>
<div class="absolute inset-0 bg-gradient-to-t from-[#1C3B2D]/90 via-[#1C3B2D]/25 to-transparent flex flex-col justify-end p-space-md text-white">`
  );

  // Fix inline Flash Steals cart script so it only swaps .flash-deal-cta (never wiping out prices)
  html = html.replace(
    /function handleAddToCart\(btn\) \{[\s\S]*?function changeQty\(btn, delta\) \{[\s\S]*?\n  \}/,
    `function handleAddToCart(btn) {
    const slot = btn.closest('.flash-deal-cta') || btn.parentElement;
    slot.innerHTML = \`
      <div class="inline-flex items-center gap-1.5 bg-[#F7F5ED] border border-[#244C3A]/25 px-1.5 py-1 rounded-md">
        <button type="button" aria-label="Decrease quantity" onclick="changeQty(this, -1)" class="w-6 h-6 rounded bg-white text-[#244C3A] border border-[#244C3A]/15 flex items-center justify-center font-semibold text-sm hover:bg-[#244C3A] hover:text-white transition-colors">&minus;</button>
        <span class="text-[13px] font-semibold text-[#303B35] px-1.5 tabular-nums">1</span>
        <button type="button" aria-label="Increase quantity" onclick="changeQty(this, 1)" class="w-6 h-6 rounded bg-white text-[#244C3A] border border-[#244C3A]/15 flex items-center justify-center font-semibold text-sm hover:bg-[#244C3A] hover:text-white transition-colors">&plus;</button>
      </div>
    \`;
  }

  function changeQty(btn, delta) {
    const container = btn.parentElement;
    const span = container.querySelector('span');
    const val = parseInt(span.textContent, 10) + delta;
    if (val <= 0) {
      const slot = container.closest('.flash-deal-cta') || container.parentElement;
      slot.innerHTML = \`
        <button type="button" onclick="handleAddToCart(this)" class="px-3.5 py-2 rounded-md bg-[#244C3A] text-white text-[12px] font-semibold hover:bg-[#1B3A2C] transition-colors inline-flex items-center gap-1">
          <span class="material-symbols-outlined text-[15px]">add</span>
          <span>ADD</span>
        </button>
      \`;
    } else {
      span.textContent = val;
    }
  }`
  );

  // Add "Get in Touch" section using only verified existing Kadamba contacts
  const getInTouchSection = `
<!-- ==================== 8. GET IN TOUCH ==================== -->
<section class="mt-space-xl rounded-lg bg-white p-space-lg md:p-space-xl border border-[#244C3A]/15 shadow-sm" id="contact">
  <div class="grid grid-cols-1 lg:grid-cols-12 gap-space-xl items-start">
    <div class="lg:col-span-5 flex flex-col gap-space-md">
      <div>
        <div class="inline-flex items-center gap-2 text-[#244C3A] text-[11px] font-semibold uppercase tracking-[0.14em]">
          <span class="w-6 h-[2px] bg-[#C5A66A]"></span>
          <span>Get in Touch</span>
        </div>
        <h2 class="font-display-md text-display-md text-[#244C3A] mt-2">Connect With Kadamba Group</h2>
        <p class="font-body-md text-body-md text-[#55625B] mt-2">
          Reach out to our Sirsi desks for retail groceries, Souharda deposit inquiries, or wholesale distribution support.
        </p>
      </div>
      <div class="flex flex-col gap-2.5">
        <div class="p-3.5 rounded-md bg-[#F7F5ED] border border-[#244C3A]/10 flex items-start gap-3">
          <span class="material-symbols-outlined text-[#244C3A] text-[20px] mt-0.5">call</span>
          <div class="flex flex-col">
            <span class="text-[11px] text-[#55625B] uppercase tracking-wider font-semibold">Retail &amp; Supermart Helpline</span>
            <span class="text-[15px] font-semibold text-[#303B35]">08384 - 222333 / 222334</span>
          </div>
        </div>
        <div class="p-3.5 rounded-md bg-[#F7F5ED] border border-[#244C3A]/10 flex items-start gap-3">
          <span class="material-symbols-outlined text-[#244C3A] text-[20px] mt-0.5">account_balance</span>
          <div class="flex flex-col">
            <span class="text-[11px] text-[#55625B] uppercase tracking-wider font-semibold">Direct Banking Desk (Mon–Sat)</span>
            <span class="text-[15px] font-semibold text-[#303B35]">08384 - 224455</span>
          </div>
        </div>
        <div class="p-3.5 rounded-md bg-[#F7F5ED] border border-[#244C3A]/10 flex items-start gap-3">
          <span class="material-symbols-outlined text-[#244C3A] text-[20px] mt-0.5">local_shipping</span>
          <div class="flex flex-col">
            <span class="text-[11px] text-[#55625B] uppercase tracking-wider font-semibold">Wholesale &amp; Bulk Desk</span>
            <span class="text-[15px] font-semibold text-[#303B35]">08384 - 222335 / +91 94812 77889</span>
          </div>
        </div>
        <div class="p-3.5 rounded-md bg-[#F7F5ED] border border-[#244C3A]/10 flex items-start gap-3">
          <span class="material-symbols-outlined text-[#244C3A] text-[20px] mt-0.5">location_on</span>
          <div class="flex flex-col">
            <span class="text-[11px] text-[#55625B] uppercase tracking-wider font-semibold">Flagship Complex</span>
            <span class="text-[13px] font-semibold text-[#303B35]">College Road, Kasturba Nagar, Sirsi – 581401, Karnataka</span>
            <span class="text-[13px] text-[#55625B]">customercare@kadambagroup.coop</span>
          </div>
        </div>
      </div>
    </div>
    <div class="lg:col-span-7 bg-[#F7F5ED] border border-[#244C3A]/12 p-space-lg md:p-space-xl rounded-lg">
      <h3 class="font-headline-md text-headline-md text-[#244C3A] mb-1">Send Us an Enquiry</h3>
      <p class="text-[13px] text-[#55625B] mb-space-md">Have a question about products, bulk orders, or cooperative schemes? Send us a message.</p>
      <form id="home-inquiry-form" class="flex flex-col gap-space-md">
        <div class="grid grid-cols-1 sm:grid-cols-2 gap-space-md">
          <div class="flex flex-col gap-1">
            <label for="home-inq-name" class="text-[12px] font-semibold text-[#303B35]">Your Name *</label>
            <input id="home-inq-name" name="name" type="text" required minlength="2" maxlength="120" placeholder="Enter your full name" class="w-full px-3.5 py-2.5 rounded-md bg-white text-[#303B35] text-[13px] border border-[#244C3A]/20 focus:outline-none focus:border-[#244C3A]" />
          </div>
          <div class="flex flex-col gap-1">
            <label for="home-inq-email" class="text-[12px] font-semibold text-[#303B35]">Email or Phone *</label>
            <input id="home-inq-email" name="contact" type="text" required placeholder="you@example.com or 10-digit phone" class="w-full px-3.5 py-2.5 rounded-md bg-white text-[#303B35] text-[13px] border border-[#244C3A]/20 focus:outline-none focus:border-[#244C3A]" />
          </div>
        </div>
        <div class="flex flex-col gap-1">
          <label for="home-inq-dept" class="text-[12px] font-semibold text-[#303B35]">Department *</label>
          <select id="home-inq-dept" name="department" required class="w-full px-3.5 py-2.5 rounded-md bg-white text-[#303B35] text-[13px] border border-[#244C3A]/20 focus:outline-none focus:border-[#244C3A]">
            <option value="supermart">Kadamba Supermart &amp; Home Delivery</option>
            <option value="financial">Kadamba Souharda Financial Services</option>
            <option value="suppliers">FMCG Wholesale &amp; Suppliers</option>
            <option value="stores">Neighborhood Stores &amp; General</option>
          </select>
        </div>
        <div class="flex flex-col gap-1">
          <label for="home-inq-msg" class="text-[12px] font-semibold text-[#303B35]">Your Message *</label>
          <textarea id="home-inq-msg" name="message" rows="3" required minlength="5" maxlength="2000" placeholder="How can our Sirsi team assist you?" class="w-full px-3.5 py-2.5 rounded-md bg-white text-[#303B35] text-[13px] border border-[#244C3A]/20 focus:outline-none focus:border-[#244C3A]"></textarea>
        </div>
        <button id="home-inq-submit" type="submit" class="w-full sm:w-auto self-start px-6 py-3 rounded-md bg-[#244C3A] text-white font-semibold text-[14px] hover:bg-[#1B3A2C] disabled:opacity-60 transition-colors flex items-center justify-center gap-2">
          <span class="material-symbols-outlined text-[18px] text-[#C5A66A]">send</span>
          <span>Submit Your Inquiry</span>
        </button>
        <div id="home-inquiry-error" role="alert" class="hidden p-3.5 rounded-md bg-red-50 text-red-900 border border-red-200 text-[13px] font-medium items-center gap-2">
          <span class="material-symbols-outlined text-[20px] shrink-0">error</span>
          <span id="home-inquiry-error-text">Unable to submit your enquiry. Please check all required fields.</span>
        </div>
        <div id="home-inquiry-success" role="status" class="hidden p-3.5 rounded-md bg-[#E6EDE9] text-[#244C3A] border border-[#244C3A]/20 text-[13px] font-semibold items-center gap-2">
          <span class="material-symbols-outlined text-[20px] shrink-0">check_circle</span>
          <span id="home-inquiry-success-text">Thank you! Your inquiry has been received by our Sirsi customer desk.</span>
        </div>
      </form>
    </div>
  </div>
</section>
`;
  if (!html.includes('id="home-inquiry-form"')) {
    html = html.replace('</div>\n<!-- Micro-interaction script', `${getInTouchSection}\n</div>\n<!-- Micro-interaction script`);
  }
  return html;
}


function enhanceSupermartPage(html) {
  // Refine Section 1: Supermart Hero, Hierarchy, Search Bar & Department Filters
  const refinedSupermartHero = `<!-- Section 1: Supermart Hero & Command Filter Console -->
<section class="relative w-full rounded-xl bg-[#1C3B2D] border border-[#C5A66A]/25 shadow-md mb-space-xl" id="supermart-hero">
  <div class="absolute inset-0 z-0 rounded-xl overflow-hidden">
    <img class="w-full h-full object-cover object-center brightness-[0.55]" src="${PHOTOS.supermarketAisles}" alt="Kadamba Supermart wide well-lit cooperative supermarket aisles in Sirsi"/>
    <div class="absolute inset-0 bg-gradient-to-r from-[#1C3B2D]/94 via-[#1C3B2D]/82 to-[#1C3B2D]/58"></div>
  </div>
  <div class="relative z-10 px-6 py-9 sm:px-10 sm:py-12 lg:px-14 lg:py-14 max-w-4xl flex flex-col gap-5 text-white">
    <div class="flex items-center gap-2.5 flex-wrap">
      <span class="px-3 py-1 rounded bg-[#244C3A] border border-[#C5A66A]/60 text-[#F7F5ED] text-[11px] font-semibold uppercase tracking-[0.1em] inline-flex items-center gap-1.5">
        <span class="material-symbols-outlined text-[14px] text-[#C5A66A]">eco</span>
        <span>Sirsi's Largest Co-Op Supermart</span>
      </span>
      <span class="px-3 py-1 rounded bg-white/10 backdrop-blur-sm border border-[#F7F5ED]/25 text-[#F7F5ED] text-[11px] font-medium tracking-wide">
        8,000 Sq. Ft. Air-Conditioned Floor
      </span>
    </div>
    <div class="flex flex-col gap-3">
      <h1 class="font-display-lg text-[30px] sm:text-[38px] lg:text-[44px] text-white tracking-tight leading-[1.14]">
        Kadamba Supermart — <span class="text-[#E4C98B]">11,000+ Products</span> Under One Roof
      </h1>
      <p class="text-[15px] sm:text-[17px] leading-relaxed text-[#EAE6D8] max-w-2xl">
        Experience seamless retail blending modern aisle convenience with ancestral Malenadu authenticity. Daily fresh harvest from local agriculturists, heritage farm provisions, and branded household daily goods.
      </p>
    </div>
    <!-- Integrated Search & Filter Controls -->
    <div class="pt-1 w-full max-w-3xl flex flex-col gap-3.5">
      <div class="relative w-full">
        <div class="flex flex-col sm:flex-row items-stretch sm:items-center gap-1.5 bg-white p-1.5 rounded-lg border border-[#244C3A]/15 shadow-lg focus-within:border-[#C5A66A] transition-colors">
          <div class="flex-1 flex items-center pl-3 pr-1 gap-2.5 min-w-0">
            <span class="material-symbols-outlined text-[#244C3A] text-[22px] shrink-0">search</span>
            <input id="product-search-input" type="text" autocomplete="off" aria-label="Search by crop, brand, ghee, or grocery SKU" aria-controls="supermart-search-suggestions" aria-expanded="false" placeholder="Search by crop, brand, ghee, or grocery SKU..." class="w-full bg-transparent py-2 text-[#303B35] text-[14px] focus:outline-none placeholder:text-[#55625B]/75"/>
            <button id="supermart-search-clear" type="button" aria-label="Clear product search" class="hidden w-7 h-7 rounded-md text-[#55625B] hover:text-[#244C3A] hover:bg-[#F7F5ED] flex items-center justify-center shrink-0 transition-colors">
              <span class="material-symbols-outlined text-[18px]">close</span>
            </button>
          </div>
          <button id="explore-aisle-btn" type="button" class="px-5 py-2.5 rounded-md bg-[#244C3A] hover:bg-[#1B3A2C] text-white font-semibold text-[13px] transition-colors shadow-sm flex items-center justify-center gap-2 shrink-0">
            <span>Explore Aisle</span>
            <span class="material-symbols-outlined text-[17px] text-[#C5A66A]">arrow_forward</span>
          </button>
        </div>
        <!-- Live Product Suggestions Dropdown -->
        <div id="supermart-search-suggestions" role="listbox" aria-label="Suggested products and departments" class="hidden absolute left-0 right-0 top-full mt-1.5 z-30 bg-white rounded-lg border border-[#244C3A]/20 shadow-xl overflow-hidden max-h-72 overflow-y-auto"></div>
      </div>
      <!-- Filter Categories Tabs -->
      <div class="flex flex-wrap items-center gap-2 py-1" role="tablist" aria-label="Department Filters">
        <button type="button" class="cat-pill active shrink-0 px-3.5 py-1.5 rounded-full bg-[#C5A66A] text-[#1C3B2D] border border-[#C5A66A] font-semibold text-[12px] hover:bg-[#D5B982] transition-all duration-150 shadow-sm" data-category="all">
          All Departments
        </button>
        <button type="button" class="cat-pill shrink-0 px-3.5 py-1.5 rounded-full bg-white/95 text-[#244C3A] border border-white/40 hover:bg-[#F7F5ED] hover:border-[#C5A66A] hover:-translate-y-0.5 font-medium text-[12px] transition-all duration-150 shadow-sm" data-category="fresh">
          Fresh Groceries &amp; Veggies
        </button>
        <button type="button" class="cat-pill shrink-0 px-3.5 py-1.5 rounded-full bg-white/95 text-[#244C3A] border border-white/40 hover:bg-[#F7F5ED] hover:border-[#C5A66A] hover:-translate-y-0.5 font-medium text-[12px] transition-all duration-150 shadow-sm" data-category="spices">
          Malenadu Spices &amp; Areca
        </button>
        <button type="button" class="cat-pill shrink-0 px-3.5 py-1.5 rounded-full bg-white/95 text-[#244C3A] border border-white/40 hover:bg-[#F7F5ED] hover:border-[#C5A66A] hover:-translate-y-0.5 font-medium text-[12px] transition-all duration-150 shadow-sm" data-category="dairy">
          Dairy &amp; Ghee
        </button>
        <button type="button" class="cat-pill shrink-0 px-3.5 py-1.5 rounded-full bg-white/95 text-[#244C3A] border border-white/40 hover:bg-[#F7F5ED] hover:border-[#C5A66A] hover:-translate-y-0.5 font-medium text-[12px] transition-all duration-150 shadow-sm" data-category="wellness">
          Ayurvedic &amp; Wellness
        </button>
        <button type="button" class="cat-pill shrink-0 px-3.5 py-1.5 rounded-full bg-white/95 text-[#244C3A] border border-white/40 hover:bg-[#F7F5ED] hover:border-[#C5A66A] hover:-translate-y-0.5 font-medium text-[12px] transition-all duration-150 shadow-sm" data-category="essentials">
          Household Essentials
        </button>
        <button type="button" class="cat-pill shrink-0 px-3.5 py-1.5 rounded-full bg-white/95 text-[#244C3A] border border-white/40 hover:bg-[#F7F5ED] hover:border-[#C5A66A] hover:-translate-y-0.5 font-medium text-[12px] transition-all duration-150 shadow-sm" data-category="snacks">
          Snacks &amp; Beverages
        </button>
      </div>
    </div>
  </div>
</section>
<!-- Section 2: Featured Malenadu Shelf (Local Heritage Groceries) -->`;

  html = html.replace(
    /<!-- Section 1: Supermart Hero & Command Filter Console -->[\s\S]*?<!-- Section 2: Featured Malenadu Shelf \(Local Heritage Groceries\) -->/,
    refinedSupermartHero
  );

  html = html.replace(
    '<section class="flex flex-col gap-space-lg mb-space-xl">',
    '<section id="featured-shelf" class="scroll-mt-36 flex flex-col gap-space-lg mb-space-xl">'
  );

  html = html.replace(
    '<span class="font-label-md text-label-md text-on-surface-variant">Showing 8 priority member staples</span>',
    '<span id="supermart-count-label" class="font-label-md text-label-md text-on-surface-variant">Showing 8 of 8 priority member staples</span>'
  );

  // Remove legacy inline filter/search listeners that conflict with KadambaApp.initSupermartFeatures()
  html = html.replace(
    /\/\/ Category Tabs Switching Logic[\s\S]*?\/\/ Cart Toast Notification/,
    '// Category filtering, live product search & suggestions are handled by kadamba-app.js\n    // Cart Toast Notification'
  );

  const productCategories = [
    { marker: '<!-- Product 1 -->', cat: 'spices' },
    { marker: '<!-- Product 2 -->', cat: 'spices' },
    { marker: '<!-- Product 3 -->', cat: 'dairy' },
    { marker: '<!-- Product 4 -->', cat: 'snacks' },
    { marker: '<!-- Product 5 -->', cat: 'wellness' },
    { marker: '<!-- Product 6 -->', cat: 'snacks' },
    { marker: '<!-- Product 7 -->', cat: 'fresh' },
    { marker: '<!-- Product 8 -->', cat: 'essentials' }
  ];

  for (const pc of productCategories) {
    const target = `${pc.marker}\n<div class="group flex flex-col rounded-lg bg-surface-container-lowest border border-[#244C3A]/12 shadow-sm hover:shadow-xl transition-all duration-300 relative overflow-hidden">`;
    const fallbackTarget = `${pc.marker}\n<div class="group flex flex-col rounded-2xl bg-surface-container-lowest shadow-sm hover:shadow-xl transition-all duration-300 relative overflow-hidden">`;
    const repl = `${pc.marker}\n<div data-category="${pc.cat}" class="group flex flex-col rounded-lg bg-white border border-[#244C3A]/12 shadow-sm hover:border-[#244C3A]/35 hover:shadow-md transition-all duration-200 relative overflow-hidden">`;
    if (html.includes(target)) html = html.replace(target, repl);
    else html = html.replace(fallbackTarget, repl);
  }

  // Add comprehensive E-Commerce Catalogue Section (Shop by Department + Featured Products) before Bulk Grocery Orders
  const catalogueProductsData = [
    {
      name: 'Farm Fresh Organic Jaggery',
      meta: 'Pantry • 1 kg Block',
      cat: 'spices',
      catLabel: 'Spices & Staples',
      badge: '19% OFF',
      price: 85,
      mrp: 105,
      savings: 'Save ₹20',
      desc: 'Authentic chemical-free Sirsi bella, mineral-dense, slow-boiled in open copper pans.',
      image: PHOTOS.honeyJaggery,
      alt: 'Farm Fresh Organic Jaggery 1 kg block from Sirsi'
    },
    {
      name: 'Malenadu Byadgi Chillies',
      meta: 'Spices • 500g Pack',
      cat: 'spices',
      catLabel: 'Spices & Staples',
      badge: '14% OFF',
      price: 210,
      mrp: 245,
      savings: 'Save ₹35',
      desc: 'Lustrous natural deep red color with mild, aromatic warmth. Sun-dried in coastal Malnad.',
      image: PHOTOS.chilliesSpices,
      alt: 'Malenadu Byadgi Chillies 500g pack'
    },
    {
      name: 'Saras Pure Cow Ghee',
      meta: 'Dairy • 500ml Glass Jar',
      cat: 'dairy',
      catLabel: 'Dairy & Ghee',
      badge: 'Bestseller',
      price: 320,
      mrp: 350,
      savings: 'Save ₹30',
      desc: 'Slow-churned, rich granulated texture with unmatched sweet nutty aroma.',
      image: PHOTOS.dairyMilk,
      alt: 'Saras Pure Cow Ghee 500ml glass jar'
    },
    {
      name: 'Levista Premium Coffee',
      meta: 'Beverages • 200g Tin',
      cat: 'snacks',
      catLabel: 'Snacks & Coffee',
      badge: '15% OFF',
      price: 145,
      mrp: 170,
      savings: 'Save ₹25',
      desc: 'Roasted plantation Arabica and Robusta beans from the foothills of the Western Ghats.',
      image: PHOTOS.coffee,
      alt: 'Levista Premium Coffee 200g tin'
    },
    {
      name: 'Organic Turmeric Pack',
      meta: 'Wellness • 250g Jar',
      cat: 'wellness',
      catLabel: 'Ayurvedic Care',
      badge: 'Curcumin 5.2%',
      price: 120,
      mrp: 140,
      savings: 'Save ₹20',
      desc: 'High-curcumin heirloom rhizomes grown under shade in Sirsi betel nut orchards.',
      image: PHOTOS.turmeric,
      alt: 'Organic Turmeric Pack 250g jar'
    },
    {
      name: 'Unibic Choco Chip Cookies',
      meta: 'Biscuits • 300g Box',
      cat: 'snacks',
      catLabel: 'Snacks & Coffee',
      badge: '18% OFF',
      price: 90,
      mrp: 110,
      savings: 'Save ₹20',
      desc: 'Crispy oven-baked cookies loaded with rich chocolate drops. Crisp family carton.',
      image: PHOTOS.bakeryCookies,
      alt: 'Unibic Choco Chip Cookies 300g box'
    },
    {
      name: 'Local Farm Greens & Veggies',
      meta: 'Produce • 4.5 kg Hamper',
      cat: 'fresh',
      catLabel: 'Fresh Produce',
      badge: 'Santhe Pick',
      price: 180,
      mrp: 220,
      savings: 'Save ₹40',
      desc: 'Crisp native palak, coriander, ginger root, drumsticks & seasonal country gourds.',
      image: PHOTOS.freshProduce,
      alt: 'Local Farm Greens and Veggies 4.5 kg hamper'
    },
    {
      name: 'Godrej No.1 Herbal Soap',
      meta: 'Personal Care • 4 x 100g',
      cat: 'essentials',
      catLabel: 'Home & Care',
      badge: 'Multipack Value',
      price: 115,
      mrp: 130,
      savings: 'Save ₹15',
      desc: 'Formulated with natural oils, neem, and sacred sandalwood for gentle skin cleanliness.',
      image: PHOTOS.personalCare,
      alt: 'Godrej No.1 Herbal Soap 4 x 100g pack'
    },
    {
      name: 'Alphonso Mango Box (1 Dozen)',
      meta: 'Seasonal Farm Harvest',
      cat: 'fresh',
      catLabel: 'Fresh Produce',
      badge: 'Save ₹50',
      price: 149,
      mrp: 199,
      savings: 'Save ₹50',
      desc: 'Naturally ripened, Dharwad orchards.',
      image: PHOTOS.mangoes,
      alt: 'Alphonso Mango Box 1 dozen from Dharwad orchards'
    },
    {
      name: 'Saras Pure Cow Ghee • 1 Litre',
      meta: 'Dairy Essential • 1 Litre',
      cat: 'dairy',
      catLabel: 'Dairy & Ghee',
      badge: '22% OFF',
      price: 580,
      mrp: 745,
      savings: 'Save ₹165',
      desc: 'Aromatic, traditional bilona style.',
      image: PHOTOS.dairyMilk,
      alt: 'Saras Pure Cow Ghee 1 Litre'
    },
    {
      name: 'Sona Masoori Rice (10 kg)',
      meta: 'Staple Rice • 10 kg',
      cat: 'spices',
      catLabel: 'Spices & Staples',
      badge: 'Best Value',
      price: 599,
      mrp: 720,
      savings: 'Save ₹121',
      desc: '12-month aged, non-sticky grains.',
      image: PHOTOS.riceGrains,
      alt: 'Sona Masoori Rice 10 kg bag'
    },
    {
      name: 'Wai Wai Masala 12-Pack',
      meta: 'Packaged Bites • 12-Pack',
      cat: 'snacks',
      catLabel: 'Snacks & Coffee',
      badge: 'Snack Special',
      price: 99,
      mrp: 130,
      savings: 'Save ₹31',
      desc: 'Ready to eat, signature Malnad favorite.',
      image: PHOTOS.pantryGroceries,
      alt: 'Wai Wai Masala 12-pack'
    }
  ];

  const catalogueDepartments = [
    { key: 'fresh', title: 'Fresh Produce', sub: '2 Items • Daily Harvest', image: PHOTOS.freshProduce },
    { key: 'spices', title: 'Spices & Staples', sub: '3 Items • Rice & Jaggery', image: PHOTOS.spices },
    { key: 'dairy', title: 'Dairy & Ghee', sub: '2 Items • Pure Cow Ghee', image: PHOTOS.dairyMilk },
    { key: 'snacks', title: 'Snacks & Coffee', sub: '3 Items • Tea-Time Picks', image: PHOTOS.bakeryCookies },
    { key: 'wellness', title: 'Ayurvedic Care', sub: '1 Item • Heirloom Turmeric', image: PHOTOS.turmeric },
    { key: 'essentials', title: 'Home & Care', sub: '1 Item • Personal Hygiene', image: PHOTOS.personalCare }
  ];

  const deptCardsHtml = catalogueDepartments.map((d) => `
    <button type="button" data-catalogue-dept="${d.key}" class="catalogue-dept-card group h-full min-h-[154px] text-center p-4 rounded-lg bg-white border border-[#244C3A]/12 shadow-sm hover:-translate-y-0.5 hover:border-[#244C3A]/40 hover:shadow-md transition-all duration-200 flex flex-col items-center justify-between gap-2.5">
      <div class="w-16 h-16 rounded-full overflow-hidden bg-[#F7F5ED] border border-[#C5A66A]/45 shrink-0">
        <img class="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-300" src="${d.image}" alt="${d.title}"/>
      </div>
      <div class="flex flex-col items-center">
        <span class="text-[13px] font-semibold text-[#244C3A] leading-snug">${d.title}</span>
        <span class="text-[11px] text-[#55625B] mt-0.5">${d.sub}</span>
      </div>
    </button>`).join('');

  const catalogueCardsHtml = catalogueProductsData.map((p, idx) => {
    const discountAmount = p.mrp - p.price;
    return `
    <article class="catalogue-card group h-full bg-white rounded-lg border border-[#244C3A]/12 overflow-hidden flex flex-col justify-between shadow-sm hover:-translate-y-0.5 hover:border-[#244C3A]/35 hover:shadow-md transition-all duration-200${idx >= 8 ? ' hidden' : ''}" data-order="${idx}" data-category="${p.cat}" data-price="${p.price}" data-mrp="${p.mrp}" data-discount="${discountAmount}" data-name="${p.name.replace(/"/g, '&quot;')}" data-meta="${p.meta.replace(/"/g, '&quot;')}" data-image="${p.image}">
      <div class="relative w-full aspect-[4/3] bg-[#F7F5ED] overflow-hidden border-b border-[#244C3A]/10 shrink-0">
        <img class="w-full h-full object-cover object-center transition-transform duration-300 group-hover:scale-[1.03]" src="${p.image}" alt="${p.alt}"/>
        <span class="absolute top-3 left-3 px-2.5 py-0.5 rounded bg-[#F5EFE0] text-[#5C4A24] border border-[#C5A66A]/65 text-[11px] font-semibold shadow-sm">${p.badge}</span>
      </div>
      <div class="p-4 flex-1 flex flex-col justify-between gap-4">
        <div class="flex flex-col gap-1">
          <span class="text-[11px] font-semibold text-[#2E5A44] uppercase tracking-[0.08em]">${p.meta}</span>
          <h3 class="font-sans text-[15px] font-semibold text-[#303B35] group-hover:text-[#244C3A] transition-colors leading-snug line-clamp-1">${p.name}</h3>
          <p class="text-[13px] text-[#55625B] leading-snug line-clamp-2 min-h-[2.4rem]">${p.desc}</p>
        </div>
        <div class="pt-3 border-t border-[#244C3A]/10 flex items-end justify-between gap-2 mt-auto">
          <div class="flex flex-col">
            <span class="font-price-hero text-[21px] font-bold text-[#244C3A] leading-none tabular-nums">₹${p.price}</span>
            <div class="flex items-baseline gap-1.5 mt-1">
              <span class="text-[11px] text-[#7A857E] line-through tabular-nums">₹${p.mrp}</span>
              <span class="text-[11px] font-semibold text-[#2E5A44]">${p.savings}</span>
            </div>
          </div>
          <button type="button" class="catalogue-add-btn shrink-0 px-3 py-2 rounded-md bg-[#244C3A] text-white text-[12px] font-semibold hover:bg-[#1B3A2C] transition-colors inline-flex items-center gap-1.5 shadow-sm">
            <span class="material-symbols-outlined text-[16px] text-[#C5A66A]">shopping_basket</span>
            <span>Add to Basket</span>
          </button>
        </div>
      </div>
    </article>`;
  }).join('');

  const supermartCatalogueSection = `
<!-- Section 4B: Supermart Product Catalogue (Shop by Department + Featured Products) -->
<section id="supermart-catalogue" class="scroll-mt-36 mb-space-xl flex flex-col gap-space-xl">
  <!-- Part 1: Shop by Department -->
  <div id="catalogue-departments" class="flex flex-col gap-space-md">
    <div class="flex flex-col sm:flex-row sm:items-end justify-between gap-3">
      <div>
        <div class="flex items-center gap-2 text-[#2E5A44] text-[11px] font-semibold uppercase tracking-[0.14em]">
          <span class="w-5 h-[2px] bg-[#C5A66A]"></span>
          <span>Departmental Directory</span>
        </div>
        <h2 class="font-headline-lg text-headline-lg text-[#244C3A] mt-1">Shop by Department</h2>
        <p class="font-body-sm text-body-sm text-[#55625B] mt-1">Select a grocery department to filter the catalogue below.</p>
      </div>
      <button type="button" id="catalogue-view-all-top" class="inline-flex items-center gap-1.5 text-[13px] font-semibold text-[#244C3A] hover:text-[#1B3A2C] border-b border-[#C5A66A] pb-0.5 self-start sm:self-auto transition-colors">
        <span>View All Products</span>
        <span class="material-symbols-outlined text-[17px]">chevron_right</span>
      </button>
    </div>
    <div class="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-space-md items-stretch">
      ${deptCardsHtml}
    </div>
  </div>

  <!-- Part 2: Featured Products Catalogue -->
  <div id="catalogue-products" class="scroll-mt-36 flex flex-col gap-space-md">
    <div class="flex flex-col md:flex-row md:items-end justify-between gap-3">
      <div>
        <div class="flex items-center gap-2 text-[#2E5A44] text-[11px] font-semibold uppercase tracking-[0.14em]">
          <span class="w-5 h-[2px] bg-[#C5A66A]"></span>
          <span>Verified Store Inventory</span>
        </div>
        <h2 class="font-headline-lg text-headline-lg text-[#244C3A] mt-1">Featured Products</h2>
      </div>
      <span id="catalogue-count-label" class="text-[13px] font-medium text-[#55625B]">Showing 8 of 12 products</span>
    </div>

    <!-- Filter, Search & Sort Controls Bar -->
    <div class="bg-white border border-[#244C3A]/15 rounded-lg p-3.5 sm:p-4 shadow-sm flex flex-col lg:flex-row lg:items-center justify-between gap-3">
      <div class="relative flex-1 min-w-0 flex items-center bg-[#F7F5ED] border border-[#244C3A]/15 rounded-md px-3 focus-within:border-[#244C3A] transition-colors">
        <span class="material-symbols-outlined text-[#244C3A] text-[19px] mr-2 shrink-0">search</span>
        <input id="catalogue-search-input" type="text" autocomplete="off" aria-label="Search Supermart catalogue products" placeholder="Search products by name, grain, spice, or pack size..." class="w-full py-2 bg-transparent text-[13px] text-[#303B35] focus:outline-none placeholder:text-[#55625B]/75"/>
        <button id="catalogue-search-clear" type="button" aria-label="Clear catalogue search" class="hidden w-6 h-6 rounded text-[#55625B] hover:text-[#244C3A] flex items-center justify-center shrink-0">
          <span class="material-symbols-outlined text-[16px]">close</span>
        </button>
      </div>
      <div class="flex flex-col sm:flex-row items-stretch sm:items-center gap-2.5 shrink-0">
        <div class="flex items-center gap-2">
          <label for="catalogue-dept-select" class="sr-only">Filter by Department</label>
          <select id="catalogue-dept-select" class="w-full sm:w-auto px-3 py-2 rounded-md bg-[#F7F5ED] border border-[#244C3A]/15 text-[13px] font-medium text-[#303B35] focus:outline-none focus:border-[#244C3A]">
            <option value="all">All Departments (12)</option>
            <option value="fresh">Fresh Produce (2)</option>
            <option value="spices">Spices &amp; Staples (3)</option>
            <option value="dairy">Dairy &amp; Ghee (2)</option>
            <option value="snacks">Snacks &amp; Coffee (3)</option>
            <option value="wellness">Ayurvedic Care (1)</option>
            <option value="essentials">Home &amp; Care (1)</option>
          </select>
        </div>
        <div class="flex items-center gap-2">
          <label for="catalogue-sort-select" class="sr-only">Sort products</label>
          <select id="catalogue-sort-select" class="w-full sm:w-auto px-3 py-2 rounded-md bg-[#F7F5ED] border border-[#244C3A]/15 text-[13px] font-medium text-[#303B35] focus:outline-none focus:border-[#244C3A]">
            <option value="featured">Sort: Featured Order</option>
            <option value="price-asc">Price: Low to High</option>
            <option value="price-desc">Price: High to Low</option>
            <option value="discount-desc">Savings: High to Low</option>
            <option value="name-asc">Name: A to Z</option>
          </select>
        </div>
        <button id="catalogue-view-all-btn" type="button" class="px-4 py-2 rounded-md border border-[#244C3A]/30 bg-white text-[#244C3A] hover:bg-[#244C3A] hover:text-white text-[13px] font-semibold transition-colors whitespace-nowrap">
          View All Products (12)
        </button>
      </div>
    </div>

    <!-- Catalogue Grid -->
    <div id="catalogue-grid" class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 items-stretch">
      ${catalogueCardsHtml}
      <div id="catalogue-empty-state" class="hidden col-span-full p-8 rounded-lg bg-[#F7F5ED] border border-[#244C3A]/15 text-center flex flex-col items-center gap-3">
        <span class="material-symbols-outlined text-[34px] text-[#244C3A]">inventory_2</span>
        <h3 class="font-headline-sm text-headline-sm text-[#244C3A]">No matching catalogue items</h3>
        <p class="text-[13px] text-[#55625B]">Try a different search term or reset filters to browse all 12 products.</p>
        <button type="button" id="catalogue-reset-btn" class="px-4 py-2 rounded-md bg-[#244C3A] text-white text-[13px] font-semibold hover:bg-[#1B3A2C] transition-colors">
          View All Products
        </button>
      </div>
    </div>

    <!-- Bottom Expand CTA -->
    <div id="catalogue-expand-wrap" class="flex justify-center pt-1">
      <button id="catalogue-expand-btn" type="button" class="px-6 py-2.5 rounded-md bg-[#244C3A] text-white hover:bg-[#1B3A2C] border border-[#C5A66A]/40 text-[13px] font-semibold transition-colors inline-flex items-center gap-2 shadow-sm">
        <span>View All 12 Products</span>
        <span class="material-symbols-outlined text-[18px] text-[#C5A66A]">expand_more</span>
      </button>
    </div>
  </div>
</section>
<!-- Section 5: Party, Wedding & Bulk Grocery Order Enquiry Form -->`;

  html = html.replace(
    '<!-- Section 5: Party, Wedding & Bulk Grocery Order Enquiry Form -->',
    supermartCatalogueSection
  );

  return html;
}


function enhanceFinancialPage(html) {
  // Attach page-specific stylesheet strictly to financial-services.html
  if (!html.includes('assets/css/financial-services.css')) {
    html = html.replace(
      '<link rel="stylesheet" href="assets/css/kadamba-theme.css">',
      '<link rel="stylesheet" href="assets/css/kadamba-theme.css">\n  <link rel="stylesheet" href="assets/css/financial-services.css">'
    );
  }

  const redesignedFinancialMain = `<div class="fin-page-root flex flex-col w-full gap-10 lg:gap-12">
<!-- SECTION 1: HERO, REGULATORY CREDENTIALS & FINANCIAL BENEFITS -->
<section id="fin-hero" class="relative w-full rounded-lg overflow-hidden bg-white border border-[#204C3B]/15 border-t-[3px] border-t-[#B89A5E] shadow-sm">
  <div class="grid grid-cols-1 lg:grid-cols-12 min-h-[500px]">
    <!-- Left Editorial Column -->
    <div class="lg:col-span-7 p-6 sm:p-8 lg:p-12 flex flex-col justify-between gap-7">
      <div class="flex flex-col gap-5">
        <!-- Refined Registration & Compliance Badge -->
        <div class="inline-flex items-center gap-2 self-start px-3.5 py-1.5 rounded bg-[#F7F5ED] border border-[#B89A5E]/60 text-[#193C30]">
          <span class="material-symbols-outlined text-[16px] text-[#B89A5E]" style="font-variation-settings: 'FILL' 1;">verified</span>
          <span class="text-[11px] font-semibold uppercase tracking-[0.06em]">Reg No: AR-32/RSR/2015-16 • Karnataka Souharda Act Compliant • 100% Safe</span>
        </div>

        <div class="flex flex-col gap-2.5">
          <div class="flex items-center gap-2.5 text-[#204C3B] text-[11px] font-semibold uppercase tracking-[0.16em]">
            <span class="w-6 h-[2px] bg-[#B89A5E]"></span>
            <span>Kadamba Sahakari Nidhi</span>
          </div>
          <h1 class="fin-serif text-[28px] sm:text-[36px] lg:text-[42px] font-semibold text-[#193C30] leading-[1.18] tracking-tight">
            Kadamba Souharda Co-operative — Empowering Sirsi &amp; Karnataka Families Since 2015
          </h1>
        </div>

        <p class="text-[16px] leading-[1.68] text-[#45524A] max-w-2xl">
          Rooted in agrarian honesty, owned by 12,000+ member-families. We channel community savings into high-yield deposits, ethical agricultural loans, and transparent family wealth preservation across Uttara Kannada.
        </p>

        <div class="flex flex-wrap items-center gap-3 pt-1">
          <a href="#calculator" class="px-5 py-2.5 rounded-md bg-[#193C30] hover:bg-[#204C3B] text-white text-[13px] font-semibold transition-colors inline-flex items-center gap-2 shadow-sm">
            <span class="material-symbols-outlined text-[17px] text-[#B89A5E]">calculate</span>
            <span>Simulate Deposit Return</span>
          </a>
          <a href="#callback-form" class="px-5 py-2.5 rounded-md bg-[#F7F5ED] hover:bg-[#EEEBDD] text-[#193C30] border border-[#204C3B]/25 text-[13px] font-semibold transition-colors inline-flex items-center gap-2">
            <span>Book Deposit Consultation</span>
            <span class="material-symbols-outlined text-[16px]">arrow_forward</span>
          </a>
        </div>
      </div>

      <!-- Financial Benefits Cards (Equal height, refined icons & subtle borders) -->
      <div class="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-6 border-t border-[#EEEBDD] items-stretch">
        <div class="fin-card-hover h-full p-4 rounded-lg bg-[#F7F5ED] border border-[#204C3B]/15 flex items-start gap-3.5">
          <div class="w-11 h-11 rounded-md bg-[#193C30] border border-[#B89A5E]/50 text-[#B89A5E] flex items-center justify-center shrink-0">
            <span class="material-symbols-outlined text-[22px]">elderly</span>
          </div>
          <div class="flex flex-col gap-1">
            <span class="text-[14px] font-semibold text-[#193C30] leading-snug">Senior Citizen Advantage</span>
            <span class="text-[13px] text-[#45524A] leading-relaxed">Additional +0.50% p.a. guaranteed bonus yield for 60+ and differently-abled members.</span>
          </div>
        </div>
        <div class="fin-card-hover h-full p-4 rounded-lg bg-[#F7F5ED] border border-[#204C3B]/15 flex items-start gap-3.5">
          <div class="w-11 h-11 rounded-md bg-[#193C30] border border-[#B89A5E]/50 text-[#B89A5E] flex items-center justify-center shrink-0">
            <span class="material-symbols-outlined text-[22px]">account_balance</span>
          </div>
          <div class="flex flex-col gap-1">
            <span class="text-[14px] font-semibold text-[#193C30] leading-snug">Co-op Security Vault</span>
            <span class="text-[13px] text-[#45524A] leading-relaxed">Zero speculative trading. 100% community asset-backed collateral lending.</span>
          </div>
        </div>
      </div>
    </div>

    <!-- Right Visual Column: Cooperative Financial Advisory Photography -->
    <div class="lg:col-span-5 relative min-h-[340px] lg:min-h-full bg-[#193C30] border-t lg:border-t-0 lg:border-l border-[#204C3B]/15">
      <img class="w-full h-full object-cover object-center" src="https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?auto=format&fit=crop&w=1200&q=85" alt="Kadamba Souharda Co-operative financial planning desk and member advisory"/>
      <div class="absolute inset-0 bg-gradient-to-t from-[#193C30]/85 via-[#193C30]/20 to-transparent"></div>
      <!-- Institutional Stat Plaque -->
      <div class="absolute bottom-5 left-5 right-5 sm:left-auto sm:right-6 sm:bottom-6 p-4 rounded-lg bg-white/95 backdrop-blur-sm border border-[#B89A5E]/65 shadow-md sm:max-w-[248px] flex flex-col gap-1">
        <div class="flex items-center gap-1.5 text-[#204C3B]">
          <span class="material-symbols-outlined text-[18px] text-[#B89A5E]">workspace_premium</span>
          <span class="text-[11px] font-semibold uppercase tracking-[0.08em]">Grade-A Audit Rating</span>
        </div>
        <span class="fin-serif text-[26px] font-semibold text-[#193C30] leading-tight tabular-nums">₹142.8 Cr</span>
        <span class="text-[12px] text-[#45524A]">Member Deposits Safeguarded</span>
      </div>
    </div>
  </div>
</section>

<!-- SECTION 2: TRANSPARENT DEPOSIT RATES (Q2 FY 2024-25) -->
<section id="deposit-schemes" class="w-full flex flex-col gap-6 scroll-mt-36">
  <div class="flex flex-col lg:flex-row lg:items-end justify-between gap-4">
    <div class="flex flex-col gap-1.5">
      <div class="flex items-center gap-2 text-[#204C3B] text-[11px] font-semibold uppercase tracking-[0.14em]">
        <span class="w-5 h-[2px] bg-[#B89A5E]"></span>
        <span>Verified Co-operative Returns</span>
      </div>
      <h2 class="fin-serif text-[26px] sm:text-[32px] font-semibold text-[#193C30] tracking-tight leading-tight">
        Fixed &amp; Recurring Deposit Schedule
      </h2>
      <p class="text-[14px] text-[#45524A]">
        Published under Karnataka Souharda Sahakari Act guidelines • Effective Q2 FY 2024–25. Non-speculative compounding.
      </p>
    </div>
    <div class="flex flex-wrap items-center gap-2 shrink-0">
      <span class="px-3 py-1.5 rounded bg-[#EEEBDD] border border-[#204C3B]/15 text-[#193C30] text-[12px] font-medium inline-flex items-center gap-1.5">
        <span class="material-symbols-outlined text-[15px] text-[#B89A5E]">calendar_today</span> Quarterly Compounding
      </span>
      <span class="px-3 py-1.5 rounded bg-[#EEEBDD] border border-[#204C3B]/15 text-[#193C30] text-[12px] font-medium inline-flex items-center gap-1.5">
        <span class="material-symbols-outlined text-[15px] text-[#B89A5E]">lock_clock</span> Premature Closure Protection
      </span>
    </div>
  </div>

  <!-- 5 Deposit Scheme Cards -->
  <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4 items-stretch">
    <!-- 1 Year -->
    <div class="fin-card-hover h-full flex flex-col p-5 rounded-lg bg-white border border-[#204C3B]/15 shadow-sm justify-between gap-4">
      <div class="flex flex-col gap-2">
        <div class="flex justify-between items-center">
          <span class="text-[11px] uppercase tracking-[0.08em] text-[#55625B] font-semibold">Tenure</span>
          <span class="px-2 py-0.5 rounded bg-[#EEEBDD] text-[#193C30] text-[11px] font-semibold">12 Mo</span>
        </div>
        <h3 class="fin-serif text-[19px] font-semibold text-[#193C30]">1 Year Term</h3>
        <p class="text-[13px] text-[#45524A] leading-relaxed">Ideal for seasonal crop income parkings &amp; small retail surpluses.</p>
      </div>
      <div class="p-3.5 rounded-md bg-[#F7F5ED] border border-[#204C3B]/10 flex flex-col gap-1.5">
        <div class="flex justify-between items-baseline">
          <span class="text-[12px] text-[#45524A]">General:</span>
          <span class="text-[20px] font-bold text-[#193C30] tabular-nums">8.25%</span>
        </div>
        <div class="flex justify-between items-baseline pt-1 border-t border-[#EEEBDD]">
          <span class="text-[12px] text-[#204C3B] font-semibold">Senior 60+:</span>
          <span class="text-[16px] font-bold text-[#204C3B] tabular-nums">8.75%</span>
        </div>
      </div>
      <button type="button" onclick="presetCalculator(12, 50000)" class="w-full py-2.5 rounded-md bg-[#EEEBDD] hover:bg-[#193C30] hover:text-white text-[#193C30] font-semibold text-[13px] transition-colors flex items-center justify-center gap-1.5">
        <span>Simulate Return</span>
        <span class="material-symbols-outlined text-[16px]">arrow_forward</span>
      </button>
    </div>

    <!-- 2 Years -->
    <div class="fin-card-hover h-full flex flex-col p-5 rounded-lg bg-white border border-[#204C3B]/15 shadow-sm justify-between gap-4">
      <div class="flex flex-col gap-2">
        <div class="flex justify-between items-center">
          <span class="text-[11px] uppercase tracking-[0.08em] text-[#55625B] font-semibold">Tenure</span>
          <span class="px-2 py-0.5 rounded bg-[#EEEBDD] text-[#193C30] text-[11px] font-semibold">24 Mo</span>
        </div>
        <h3 class="fin-serif text-[19px] font-semibold text-[#193C30]">2 Year Term</h3>
        <p class="text-[13px] text-[#45524A] leading-relaxed">Consistent medium-term yields with flexible half-yearly payouts.</p>
      </div>
      <div class="p-3.5 rounded-md bg-[#F7F5ED] border border-[#204C3B]/10 flex flex-col gap-1.5">
        <div class="flex justify-between items-baseline">
          <span class="text-[12px] text-[#45524A]">General:</span>
          <span class="text-[20px] font-bold text-[#193C30] tabular-nums">8.75%</span>
        </div>
        <div class="flex justify-between items-baseline pt-1 border-t border-[#EEEBDD]">
          <span class="text-[12px] text-[#204C3B] font-semibold">Senior 60+:</span>
          <span class="text-[16px] font-bold text-[#204C3B] tabular-nums">9.25%</span>
        </div>
      </div>
      <button type="button" onclick="presetCalculator(24, 100000)" class="w-full py-2.5 rounded-md bg-[#EEEBDD] hover:bg-[#193C30] hover:text-white text-[#193C30] font-semibold text-[13px] transition-colors flex items-center justify-center gap-1.5">
        <span>Simulate Return</span>
        <span class="material-symbols-outlined text-[16px]">arrow_forward</span>
      </button>
    </div>

    <!-- 3 Years -->
    <div class="fin-card-hover h-full flex flex-col p-5 rounded-lg bg-white border border-[#204C3B]/15 shadow-sm justify-between gap-4">
      <div class="flex flex-col gap-2">
        <div class="flex justify-between items-center">
          <span class="text-[11px] uppercase tracking-[0.08em] text-[#55625B] font-semibold">Tenure</span>
          <span class="px-2 py-0.5 rounded bg-[#EEEBDD] text-[#193C30] text-[11px] font-semibold">36 Mo</span>
        </div>
        <h3 class="fin-serif text-[19px] font-semibold text-[#193C30]">3 Year Term</h3>
        <p class="text-[13px] text-[#45524A] leading-relaxed">Optimized for child education milestones and wedding funds.</p>
      </div>
      <div class="p-3.5 rounded-md bg-[#F7F5ED] border border-[#204C3B]/10 flex flex-col gap-1.5">
        <div class="flex justify-between items-baseline">
          <span class="text-[12px] text-[#45524A]">General:</span>
          <span class="text-[20px] font-bold text-[#193C30] tabular-nums">9.25%</span>
        </div>
        <div class="flex justify-between items-baseline pt-1 border-t border-[#EEEBDD]">
          <span class="text-[12px] text-[#204C3B] font-semibold">Senior 60+:</span>
          <span class="text-[16px] font-bold text-[#204C3B] tabular-nums">9.75%</span>
        </div>
      </div>
      <button type="button" onclick="presetCalculator(36, 100000)" class="w-full py-2.5 rounded-md bg-[#EEEBDD] hover:bg-[#193C30] hover:text-white text-[#193C30] font-semibold text-[13px] transition-colors flex items-center justify-center gap-1.5">
        <span>Simulate Return</span>
        <span class="material-symbols-outlined text-[16px]">arrow_forward</span>
      </button>
    </div>

    <!-- 5 Years (Kadamba Samruddhi Star Scheme) -->
    <div class="fin-card-hover h-full flex flex-col p-5 rounded-lg bg-[#193C30] text-[#F7F5ED] border-2 border-[#B89A5E] shadow-md justify-between gap-4">
      <div class="flex flex-col gap-2">
        <div class="flex justify-between items-center gap-2">
          <span class="px-2.5 py-0.5 rounded bg-[#B89A5E] text-[#193C30] text-[10px] font-bold uppercase tracking-wider">STAR SCHEME</span>
          <span class="text-[11px] uppercase tracking-[0.08em] text-[#E3CFA1] font-semibold">Flagship 60 Mo</span>
        </div>
        <h3 class="fin-serif text-[19px] font-semibold text-white">Kadamba Samruddhi</h3>
        <p class="text-[13px] text-[#DCE4DF] leading-relaxed">Our highest tier compounding asset. Maximum wealth acceleration.</p>
      </div>
      <div class="p-3.5 rounded-md bg-[#204C3B] border border-[#B89A5E]/40 flex flex-col gap-1.5">
        <div class="flex justify-between items-baseline">
          <span class="text-[12px] text-[#DCE4DF]">General:</span>
          <span class="text-[20px] font-bold text-white tabular-nums">9.50%</span>
        </div>
        <div class="flex justify-between items-baseline pt-1 border-t border-white/15">
          <span class="text-[12px] text-[#E3CFA1] font-semibold">Senior 60+:</span>
          <span class="text-[18px] font-bold text-[#E3CFA1] tabular-nums">10.00%</span>
        </div>
      </div>
      <button type="button" onclick="presetCalculator(60, 200000)" class="w-full py-2.5 rounded-md bg-[#B89A5E] hover:bg-[#CAAE74] text-[#193C30] font-semibold text-[13px] transition-colors flex items-center justify-center gap-1.5 shadow-sm">
        <span>Calculate 10% Yield</span>
        <span class="material-symbols-outlined text-[16px]">stars</span>
      </button>
    </div>

    <!-- Recurring Scheme (RD) -->
    <div class="fin-card-hover h-full flex flex-col p-5 rounded-lg bg-white border border-[#204C3B]/15 shadow-sm justify-between gap-4">
      <div class="flex flex-col gap-2">
        <div class="flex justify-between items-center">
          <span class="text-[11px] uppercase tracking-[0.08em] text-[#204C3B] font-semibold">Monthly Thrift</span>
          <span class="px-2 py-0.5 rounded bg-[#E6EDE9] text-[#193C30] text-[11px] font-semibold">Flexi RD</span>
        </div>
        <h3 class="fin-serif text-[19px] font-semibold text-[#193C30]">Kadamba Sanchaya RD</h3>
        <p class="text-[13px] text-[#45524A] leading-relaxed">Discipline-building monthly deposits from just ₹500/month.</p>
      </div>
      <div class="p-3.5 rounded-md bg-[#F7F5ED] border border-[#204C3B]/10 flex flex-col gap-1.5">
        <div class="flex justify-between items-baseline">
          <span class="text-[12px] text-[#45524A]">Min Installment:</span>
          <span class="text-[16px] font-bold text-[#193C30] tabular-nums">₹500 /mo</span>
        </div>
        <div class="flex justify-between items-baseline pt-1 border-t border-[#EEEBDD]">
          <span class="text-[12px] text-[#45524A]">RD Interest Rate:</span>
          <span class="text-[16px] font-bold text-[#204C3B] tabular-nums">Up to 9.00%</span>
        </div>
      </div>
      <a href="#callback-form" data-scheme-preset="rd-sanchaya" class="w-full py-2.5 rounded-md bg-[#EEEBDD] hover:bg-[#193C30] hover:text-white text-[#193C30] font-semibold text-[13px] transition-colors flex items-center justify-center gap-1.5">
        <span>Start Monthly RD</span>
        <span class="material-symbols-outlined text-[16px]">savings</span>
      </a>
    </div>
  </div>

  <!-- Structured Deposit Rate Comparison Table -->
  <div class="bg-white border border-[#204C3B]/15 rounded-lg shadow-sm overflow-hidden">
    <div class="px-5 py-3.5 bg-[#F7F5ED] border-b border-[#204C3B]/10 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
      <span class="text-[13px] font-semibold text-[#193C30]">Q2 FY 2024–25 Deposit Rate Schedule Summary</span>
      <span class="text-[12px] text-[#55625B]">Non-speculative compounding • Karnataka Souharda Sahakari Act compliant</span>
    </div>
    <div class="overflow-x-auto">
      <table class="fin-table w-full text-left border-collapse min-w-[640px]">
        <thead>
          <tr>
            <th class="px-5 py-3">Scheme / Term</th>
            <th class="px-5 py-3">Category</th>
            <th class="px-5 py-3">General Interest Rate</th>
            <th class="px-5 py-3">Senior Citizen (60+)</th>
            <th class="px-5 py-3">Key Terms &amp; Payout</th>
          </tr>
        </thead>
        <tbody class="divide-y divide-[#EEEBDD] text-[13px] text-[#303D35]">
          <tr>
            <td class="px-5 py-3 font-semibold text-[#193C30]">1 Year Term (12 Mo)</td>
            <td class="px-5 py-3 text-[#45524A]">Fixed Deposit</td>
            <td class="px-5 py-3 font-bold text-[#193C30] tabular-nums">8.25% p.a.</td>
            <td class="px-5 py-3 font-bold text-[#204C3B] tabular-nums">8.75% p.a.</td>
            <td class="px-5 py-3 text-[#45524A]">Quarterly compounding • Seasonal surpluses</td>
          </tr>
          <tr>
            <td class="px-5 py-3 font-semibold text-[#193C30]">2 Year Term (24 Mo)</td>
            <td class="px-5 py-3 text-[#45524A]">Fixed Deposit</td>
            <td class="px-5 py-3 font-bold text-[#193C30] tabular-nums">8.75% p.a.</td>
            <td class="px-5 py-3 font-bold text-[#204C3B] tabular-nums">9.25% p.a.</td>
            <td class="px-5 py-3 text-[#45524A]">Quarterly compounding • Half-yearly payout option</td>
          </tr>
          <tr>
            <td class="px-5 py-3 font-semibold text-[#193C30]">3 Year Term (36 Mo)</td>
            <td class="px-5 py-3 text-[#45524A]">Fixed Deposit</td>
            <td class="px-5 py-3 font-bold text-[#193C30] tabular-nums">9.25% p.a.</td>
            <td class="px-5 py-3 font-bold text-[#204C3B] tabular-nums">9.75% p.a.</td>
            <td class="px-5 py-3 text-[#45524A]">Education &amp; family milestone planning</td>
          </tr>
          <tr>
            <td class="px-5 py-3 font-semibold text-[#193C30]">Kadamba Samruddhi (60 Mo) <span class="ml-1.5 px-1.5 py-0.5 rounded bg-[#B89A5E]/25 text-[#193C30] text-[10px] font-bold uppercase">Star</span></td>
            <td class="px-5 py-3 text-[#45524A]">Flagship Deposit</td>
            <td class="px-5 py-3 font-bold text-[#193C30] tabular-nums">9.50% p.a.</td>
            <td class="px-5 py-3 font-bold text-[#193C30] tabular-nums">10.00% p.a.</td>
            <td class="px-5 py-3 text-[#45524A]">Highest tier quarterly compounding</td>
          </tr>
          <tr>
            <td class="px-5 py-3 font-semibold text-[#193C30]">Kadamba Sanchaya RD</td>
            <td class="px-5 py-3 text-[#45524A]">Flexi Recurring Deposit</td>
            <td class="px-5 py-3 font-bold text-[#193C30] tabular-nums">Up to 9.00%</td>
            <td class="px-5 py-3 text-[#45524A]">+0.50% p.a. Senior Bonus</td>
            <td class="px-5 py-3 text-[#45524A]">Min installment ₹500 /month</td>
          </tr>
        </tbody>
      </table>
    </div>
  </div>
</section>

<!-- SECTION 3: INTERACTIVE DEPOSIT MATURITY CALCULATOR -->
<section id="calculator" class="w-full rounded-lg bg-[#EEEBDD] border border-[#204C3B]/15 p-6 sm:p-8 lg:p-10 shadow-sm scroll-mt-36">
  <div class="flex flex-col gap-2 mb-7">
    <div class="flex items-center gap-2 text-[#204C3B] text-[11px] font-semibold uppercase tracking-[0.14em]">
      <span class="w-5 h-[2px] bg-[#B89A5E]"></span>
      <span>Interactive Earnings Simulator</span>
    </div>
    <h2 class="fin-serif text-[26px] sm:text-[32px] font-semibold text-[#193C30] tracking-tight">
      Calculate Your Guaranteed Co-operative Maturity
    </h2>
    <p class="text-[14px] text-[#45524A] max-w-2xl">
      Adjust your planned deposit principal, choose your tenure, and see verified quarterly compounding figures instantly. No hidden fees or market risk.
    </p>
  </div>

  <div class="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
    <!-- Controls Column (7 Cols) -->
    <div class="lg:col-span-7 flex flex-col gap-6 bg-white p-6 rounded-lg border border-[#204C3B]/12 shadow-sm">
      <!-- Deposit Amount Slider -->
      <div class="flex flex-col gap-3">
        <div class="flex justify-between items-baseline gap-2">
          <label class="text-[14px] font-semibold text-[#193C30]" for="deposit-amount-range">
            Investment Principal (Deposit Amount)
          </label>
          <span class="fin-serif text-[26px] font-semibold text-[#193C30] tabular-nums" id="amount-display">₹1,00,000</span>
        </div>
        <input class="w-full cursor-pointer" id="deposit-amount-range" max="1000000" min="25000" step="5000" type="range" value="100000"/>
        <div class="flex flex-wrap items-center gap-2 pt-1">
          <span class="text-[12px] text-[#55625B] mr-1">Quick Select:</span>
          <button class="px-3 py-1 rounded bg-[#F7F5ED] border border-[#204C3B]/15 hover:border-[#B89A5E] text-[#193C30] text-[12px] font-semibold transition-colors" onclick="setAmount(25000)" type="button">₹25,000</button>
          <button class="px-3 py-1 rounded bg-[#F7F5ED] border border-[#204C3B]/15 hover:border-[#B89A5E] text-[#193C30] text-[12px] font-semibold transition-colors" onclick="setAmount(50000)" type="button">₹50,000</button>
          <button class="px-3 py-1 rounded bg-[#F7F5ED] border border-[#204C3B]/15 hover:border-[#B89A5E] text-[#193C30] text-[12px] font-semibold transition-colors" onclick="setAmount(100000)" type="button">₹1 Lakh</button>
          <button class="px-3 py-1 rounded bg-[#F7F5ED] border border-[#204C3B]/15 hover:border-[#B89A5E] text-[#193C30] text-[12px] font-semibold transition-colors" onclick="setAmount(500000)" type="button">₹5 Lakh</button>
          <button class="px-3 py-1 rounded bg-[#F7F5ED] border border-[#204C3B]/15 hover:border-[#B89A5E] text-[#193C30] text-[12px] font-semibold transition-colors" onclick="setAmount(1000000)" type="button">₹10 Lakh</button>
        </div>
      </div>

      <!-- Tenure Selection -->
      <div class="flex flex-col gap-2.5">
        <label class="text-[14px] font-semibold text-[#193C30]">Select Tenure Duration</label>
        <div class="grid grid-cols-2 sm:grid-cols-4 gap-2.5" id="tenure-group">
          <button class="tenure-btn py-3 px-3 rounded-md border font-semibold text-[13px] transition-all text-center flex flex-col items-center gap-0.5" data-tenure="12" onclick="setTenure(12)" type="button">
            <span>12 Months</span>
            <span class="tenure-rate text-[11px] font-medium">8.25% p.a.</span>
          </button>
          <button class="tenure-btn py-3 px-3 rounded-md border font-semibold text-[13px] transition-all text-center flex flex-col items-center gap-0.5" data-tenure="24" onclick="setTenure(24)" type="button">
            <span>24 Months</span>
            <span class="tenure-rate text-[11px] font-medium">8.75% p.a.</span>
          </button>
          <button class="tenure-btn py-3 px-3 rounded-md border font-semibold text-[13px] transition-all text-center flex flex-col items-center gap-0.5" data-tenure="36" onclick="setTenure(36)" type="button">
            <span>36 Months</span>
            <span class="tenure-rate text-[11px] font-medium">9.25% p.a.</span>
          </button>
          <button class="tenure-btn active py-3 px-3 rounded-md border font-semibold text-[13px] transition-all text-center flex flex-col items-center gap-0.5" data-tenure="60" onclick="setTenure(60)" type="button">
            <span>60 Months</span>
            <span class="tenure-rate text-[11px] font-medium">9.50% - 10%</span>
          </button>
        </div>
      </div>

      <!-- Senior Citizen Bonus Checkbox Toggle -->
      <label class="flex items-start sm:items-center gap-3.5 p-4 rounded-md bg-[#F7F5ED] border border-[#204C3B]/15 cursor-pointer hover:border-[#B89A5E] transition-colors select-none">
        <input class="mt-0.5 sm:mt-0 w-5 h-5 rounded accent-[#193C30] cursor-pointer shrink-0" id="senior-toggle" onchange="recalculate()" type="checkbox"/>
        <div class="flex flex-col gap-0.5">
          <span class="text-[14px] font-semibold text-[#193C30] flex flex-wrap items-center gap-2">
            <span>Senior Citizen / Differently-Abled Member Benefit</span>
            <span class="px-2 py-0.5 rounded bg-[#193C30] text-[#E3CFA1] text-[10px] font-bold uppercase tracking-wider">+0.50% BONUS</span>
          </span>
          <span class="text-[12px] text-[#45524A]">Applicable for primary deposit holders aged 60 years or above at account opening.</span>
        </div>
      </label>
    </div>

    <!-- Real-Time Output Calculation Box (5 Cols) -->
    <div class="lg:col-span-5 p-6 sm:p-7 rounded-lg bg-white border border-[#204C3B]/20 shadow-md flex flex-col justify-between gap-5">
      <div class="flex items-center justify-between gap-4 pb-4 border-b border-[#EEEBDD]">
        <div class="flex flex-col">
          <span class="text-[11px] font-semibold uppercase tracking-[0.1em] text-[#55625B]">Breakdown Matrix</span>
          <span class="fin-serif text-[21px] font-semibold text-[#193C30]">Return Summary</span>
        </div>
        <div class="w-16 h-16 relative flex items-center justify-center shrink-0">
          <svg class="w-full h-full -rotate-90" viewbox="0 0 36 36">
            <circle cx="18" cy="18" fill="none" r="14" stroke="#EEEBDD" stroke-width="4"></circle>
            <circle cx="18" cy="18" fill="none" id="donut-slice" r="14" stroke="#204C3B" stroke-dasharray="88, 100" stroke-linecap="round" stroke-width="4"></circle>
          </svg>
          <span class="material-symbols-outlined absolute text-[20px] text-[#B89A5E]">trending_up</span>
        </div>
      </div>

      <div class="flex flex-col gap-3">
        <div class="flex justify-between items-center">
          <span class="text-[13px] text-[#45524A] flex items-center gap-2">
            <span class="w-2.5 h-2.5 rounded-full bg-[#B89A5E]"></span> Principal Deposited:
          </span>
          <span class="text-[16px] font-bold text-[#303D35] tabular-nums" id="output-principal">₹1,00,000</span>
        </div>
        <div class="flex justify-between items-center">
          <span class="text-[13px] text-[#204C3B] font-semibold flex items-center gap-2">
            <span class="w-2.5 h-2.5 rounded-full bg-[#193C30]"></span> Estimated Interest Earned:
          </span>
          <span class="text-[16px] font-bold text-[#204C3B] tabular-nums" id="output-interest">+₹63,862</span>
        </div>
        <div class="flex justify-between items-center">
          <span class="text-[13px] text-[#45524A]">Applicable Interest Rate:</span>
          <span class="text-[13px] font-bold text-[#193C30]" id="output-rate">9.50% p.a. Quarterly</span>
        </div>
        <div class="p-4 rounded-md bg-[#F7F5ED] border border-[#B89A5E]/50 flex flex-col gap-1 mt-1">
          <span class="text-[11px] text-[#55625B] uppercase tracking-[0.08em] font-semibold">Total Maturity Value</span>
          <span class="fin-serif text-[32px] font-semibold text-[#193C30] leading-tight tabular-nums" id="output-total">₹1,63,862</span>
          <span id="output-tenure-note" class="text-[12px] text-[#45524A]">Guaranteed repayment upon completing 60 months tenure.</span>
        </div>
      </div>

      <div class="flex flex-col gap-2">
        <a href="#callback-form" class="w-full py-3 rounded-md bg-[#193C30] hover:bg-[#204C3B] text-white text-[14px] font-semibold transition-colors shadow-sm flex items-center justify-center gap-2">
          <span class="material-symbols-outlined text-[18px] text-[#B89A5E]">calendar_month</span>
          <span>Book Deposit Consultation</span>
        </a>
        <span class="text-[11px] text-center text-[#55625B]">
          Deposit receipt and certificates dispatched via branch pickup or secure postal dispatch.
        </span>
      </div>
    </div>
  </div>
</section>

<!-- SECTION 4: LOAN & CREDIT WELFARE SCHEMES -->
<section id="loan-schemes" class="w-full flex flex-col gap-6 scroll-mt-36">
  <div class="flex flex-col gap-1.5">
    <div class="flex items-center gap-2 text-[#204C3B] text-[11px] font-semibold uppercase tracking-[0.14em]">
      <span class="w-5 h-[2px] bg-[#B89A5E]"></span>
      <span>Ethical Community Lending</span>
    </div>
    <h2 class="fin-serif text-[26px] sm:text-[32px] font-semibold text-[#193C30] tracking-tight">
      Co-operative Loan &amp; Welfare Credit Solutions
    </h2>
    <p class="text-[14px] text-[#45524A] max-w-2xl">
      Transparent credit designed to protect families from exploitative private rates. Transparent processing with zero hidden foreclosure penalties.
    </p>
  </div>

  <div class="grid grid-cols-1 md:grid-cols-3 gap-6 items-stretch">
    <!-- Card 1: Kadamba Gold Swarna Loan -->
    <div class="fin-card-hover h-full p-6 rounded-lg bg-white border border-[#204C3B]/15 shadow-sm flex flex-col justify-between gap-5">
      <div class="flex flex-col gap-4">
        <div class="flex items-center justify-between gap-2">
          <div class="w-12 h-12 rounded-md bg-[#193C30] border border-[#B89A5E]/50 text-[#B89A5E] flex items-center justify-center shrink-0">
            <span class="material-symbols-outlined text-[26px]">monetization_on</span>
          </div>
          <span class="px-2.5 py-1 rounded bg-[#EEEBDD] text-[#193C30] border border-[#204C3B]/15 text-[11px] font-semibold">15-Min Disbursal</span>
        </div>
        <div class="flex flex-col gap-1">
          <span class="text-[11px] uppercase tracking-[0.08em] text-[#204C3B] font-semibold">Instant Liquidity</span>
          <h3 class="fin-serif text-[21px] font-semibold text-[#193C30]">Kadamba Gold Swarna Loan</h3>
        </div>
        <p class="text-[14px] text-[#45524A] leading-relaxed">
          Safeguard your family gold in our bank-grade biometric vault while accessing instant liquid funds for farm operations or emergency needs.
        </p>
        <div class="p-4 rounded-md bg-[#F7F5ED] border border-[#204C3B]/10 flex flex-col gap-2 text-[13px]">
          <div class="flex justify-between items-center">
            <span class="text-[#55625B]">Interest Rate:</span>
            <span class="text-[#193C30] font-bold">From 9.00% p.a.</span>
          </div>
          <div class="flex justify-between items-center pt-1.5 border-t border-[#EEEBDD]">
            <span class="text-[#55625B]">Max Loan-to-Value:</span>
            <span class="text-[#303D35] font-semibold">Up to 80% LTV</span>
          </div>
          <div class="flex justify-between items-center pt-1.5 border-t border-[#EEEBDD]">
            <span class="text-[#55625B]">Appraisal Process:</span>
            <span class="text-[#303D35] font-semibold">In-house certified goldsmith</span>
          </div>
        </div>
      </div>
      <a href="#callback-form" data-scheme-preset="gold-loan" class="w-full py-2.5 rounded-md bg-[#EEEBDD] hover:bg-[#193C30] hover:text-white text-[#193C30] font-semibold text-[13px] transition-colors flex items-center justify-center gap-1.5">
        <span>Apply for Gold Loan</span>
        <span class="material-symbols-outlined text-[16px]">arrow_forward</span>
      </a>
    </div>

    <!-- Card 2: Merchant & Agri Credit -->
    <div class="fin-card-hover h-full p-6 rounded-lg bg-white border border-[#204C3B]/15 shadow-sm flex flex-col justify-between gap-5">
      <div class="flex flex-col gap-4">
        <div class="flex items-center justify-between gap-2">
          <div class="w-12 h-12 rounded-md bg-[#193C30] border border-[#B89A5E]/50 text-[#B89A5E] flex items-center justify-center shrink-0">
            <span class="material-symbols-outlined text-[26px]">agriculture</span>
          </div>
          <span class="px-2.5 py-1 rounded bg-[#EEEBDD] text-[#193C30] border border-[#204C3B]/15 text-[11px] font-semibold">Cash-Credit CC</span>
        </div>
        <div class="flex flex-col gap-1">
          <span class="text-[11px] uppercase tracking-[0.08em] text-[#204C3B] font-semibold">Malenadu Farmers</span>
          <h3 class="fin-serif text-[21px] font-semibold text-[#193C30]">Merchant &amp; Agri Credit</h3>
        </div>
        <p class="text-[14px] text-[#45524A] leading-relaxed">
          Custom working capital lines for arecanut planters, black pepper growers, spice traders, and local Sirsi retail store operators.
        </p>
        <div class="p-4 rounded-md bg-[#F7F5ED] border border-[#204C3B]/10 flex flex-col gap-2 text-[13px]">
          <div class="flex justify-between items-center">
            <span class="text-[#55625B]">Sanctioned Limit:</span>
            <span class="text-[#193C30] font-bold">₹50,000 to ₹25 Lakhs</span>
          </div>
          <div class="flex justify-between items-center pt-1.5 border-t border-[#EEEBDD]">
            <span class="text-[#55625B]">Repayment Cycle:</span>
            <span class="text-[#303D35] font-semibold">Post-Harvest Flexible</span>
          </div>
          <div class="flex justify-between items-center pt-1.5 border-t border-[#EEEBDD]">
            <span class="text-[#55625B]">Collateral Options:</span>
            <span class="text-[#303D35] font-semibold text-right">Land record or stock hypothecation</span>
          </div>
        </div>
      </div>
      <a href="#callback-form" data-scheme-preset="agri-credit" class="w-full py-2.5 rounded-md bg-[#EEEBDD] hover:bg-[#193C30] hover:text-white text-[#193C30] font-semibold text-[13px] transition-colors flex items-center justify-center gap-1.5">
        <span>Apply for Working Credit</span>
        <span class="material-symbols-outlined text-[16px]">arrow_forward</span>
      </a>
    </div>

    <!-- Card 3: Vidya & Child Welfare Bond -->
    <div class="fin-card-hover h-full p-6 rounded-lg bg-white border border-[#204C3B]/15 shadow-sm flex flex-col justify-between gap-5">
      <div class="flex flex-col gap-4">
        <div class="flex items-center justify-between gap-2">
          <div class="w-12 h-12 rounded-md bg-[#193C30] border border-[#B89A5E]/50 text-[#B89A5E] flex items-center justify-center shrink-0">
            <span class="material-symbols-outlined text-[26px]">school</span>
          </div>
          <span class="px-2.5 py-1 rounded bg-[#EEEBDD] text-[#193C30] border border-[#204C3B]/15 text-[11px] font-semibold">Bonus +0.25%</span>
        </div>
        <div class="flex flex-col gap-1">
          <span class="text-[11px] uppercase tracking-[0.08em] text-[#204C3B] font-semibold">Future Foundation</span>
          <h3 class="fin-serif text-[21px] font-semibold text-[#193C30]">Vidya &amp; Welfare Bond</h3>
        </div>
        <p class="text-[14px] text-[#45524A] leading-relaxed">
          Targeted child higher education and daughter marriage welfare bonds structured with insurance-backed co-op safety guarantees.
        </p>
        <div class="p-4 rounded-md bg-[#F7F5ED] border border-[#204C3B]/10 flex flex-col gap-2 text-[13px]">
          <div class="flex justify-between items-center">
            <span class="text-[#55625B]">Lock-in Period:</span>
            <span class="text-[#193C30] font-bold">3, 5, or 10 Years</span>
          </div>
          <div class="flex justify-between items-center pt-1.5 border-t border-[#EEEBDD]">
            <span class="text-[#55625B]">Special Grant:</span>
            <span class="text-[#204C3B] font-semibold text-right">Free Co-op Merit Scholarships</span>
          </div>
          <div class="flex justify-between items-center pt-1.5 border-t border-[#EEEBDD]">
            <span class="text-[#55625B]">Partial Drawdowns:</span>
            <span class="text-[#303D35] font-semibold text-right">Allowed for College Fees</span>
          </div>
        </div>
      </div>
      <a href="#callback-form" data-scheme-preset="vidya-bond" class="w-full py-2.5 rounded-md bg-[#EEEBDD] hover:bg-[#193C30] hover:text-white text-[#193C30] font-semibold text-[13px] transition-colors flex items-center justify-center gap-1.5">
        <span>Explore Education Bonds</span>
        <span class="material-symbols-outlined text-[16px]">arrow_forward</span>
      </a>
    </div>
  </div>
</section>

<!-- SECTION 5: SHAREHOLDER TRUST BANNER & DIRECT DESK HOTLINE -->
<section id="callback-form" class="w-full rounded-lg bg-white border border-[#204C3B]/15 overflow-hidden shadow-sm scroll-mt-36">
  <div class="grid grid-cols-1 lg:grid-cols-12">
    <!-- Left Column: Shareholder Trust & Compliance Panel -->
    <div class="lg:col-span-5 p-6 sm:p-8 lg:p-10 flex flex-col justify-between gap-6 bg-[#193C30] text-[#F7F5ED] border-b lg:border-b-0 lg:border-r border-[#B89A5E]/30">
      <div class="flex flex-col gap-4">
        <div class="inline-flex items-center gap-1.5 self-start px-3 py-1 rounded bg-[#204C3B] border border-[#B89A5E]/50 text-[#E3CFA1] text-[11px] font-semibold uppercase tracking-wider">
          <span class="material-symbols-outlined text-[15px]">groups</span>
          <span>Democratic Ownership</span>
        </div>
        <h3 class="fin-serif text-[24px] font-semibold text-white leading-snug">
          Owned &amp; Guided by 12,000+ Cooperative Shareholder Members
        </h3>
        <p class="text-[14px] leading-relaxed text-[#DCE4DF]">
          Every account holder is an active stakeholder. Kadamba distributes annual cooperative dividends directly to member savings accounts, maintaining 100% solvency and strict local accountability.
        </p>

        <!-- Member Assembly Photography -->
        <div class="w-full h-44 rounded-md overflow-hidden border border-[#B89A5E]/35 relative">
          <img class="w-full h-full object-cover object-center" src="https://images.unsplash.com/photo-1511632765486-a01980e01a18?auto=format&fit=crop&w=1200&q=85" alt="AGM Member Assembly, Sirsi Campus"/>
          <div class="absolute inset-0 bg-gradient-to-t from-[#193C30]/80 via-transparent to-transparent"></div>
          <div class="absolute bottom-2.5 left-3 px-2.5 py-1 rounded bg-[#193C30]/90 border border-[#B89A5E]/50 text-[#F7F5ED] text-[11px] font-medium">
            AGM Member Assembly, Sirsi Campus
          </div>
        </div>

        <!-- Trust & Compliance Strip -->
        <div class="p-3.5 rounded-md bg-[#204C3B]/80 border border-white/10 text-[12px] text-[#DCE4DF] flex flex-col gap-1">
          <span class="font-semibold text-[#E3CFA1] uppercase tracking-wider text-[10px]">Statutory Governance</span>
          <span>Reg No: AR-32/RSR/2015-16 • Karnataka Souharda Sahakari Act Compliant</span>
        </div>
      </div>

      <!-- Direct Banking Hotline Desk -->
      <div class="p-4 rounded-md bg-white text-[#303D35] border border-[#B89A5E]/50 flex items-center justify-between gap-3 shadow-sm">
        <div class="flex items-center gap-3">
          <div class="w-11 h-11 rounded-md bg-[#193C30] text-[#B89A5E] flex items-center justify-center shrink-0">
            <span class="material-symbols-outlined text-[22px]">support_agent</span>
          </div>
          <div class="flex flex-col">
            <span class="text-[10px] font-semibold text-[#55625B] uppercase tracking-wider">Direct Banking Desk</span>
            <span class="text-[18px] font-bold text-[#193C30] leading-tight tabular-nums">08384 - 224455</span>
            <span class="text-[12px] text-[#45524A]">Mon – Sat, 9:00 AM – 6:30 PM</span>
          </div>
        </div>
        <a href="tel:08384224455" aria-label="Call Direct Banking Desk" class="w-10 h-10 rounded-md bg-[#EEEBDD] hover:bg-[#193C30] hover:text-white text-[#193C30] flex items-center justify-center transition-colors shrink-0">
          <span class="material-symbols-outlined text-[20px]">call</span>
        </a>
      </div>
    </div>

    <!-- Right Column: Quick Callback & Membership Request Form -->
    <div class="lg:col-span-7 p-6 sm:p-8 lg:p-10 flex flex-col justify-center gap-5 bg-white">
      <div class="flex flex-col gap-1.5">
        <div class="flex items-center gap-2 text-[#204C3B] text-[11px] font-semibold uppercase tracking-[0.14em]">
          <span class="w-5 h-[2px] bg-[#B89A5E]"></span>
          <span>Priority Consultation</span>
        </div>
        <h3 class="fin-serif text-[24px] sm:text-[26px] font-semibold text-[#193C30] leading-snug">
          Request an Executive Callback or Doorstep Banking
        </h3>
        <p class="text-[14px] text-[#45524A]">
          Our branch financial advisor will contact you within 2 working hours with custom rate tables and account opening forms.
        </p>
      </div>

      <form class="flex flex-col gap-4 pt-1" id="coop-contact-form" onsubmit="handleFormSubmit(event)">
        <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div class="flex flex-col gap-1.5">
            <label class="text-[12px] font-semibold text-[#193C30]" for="member-name">Your Full Legal Name *</label>
            <input class="w-full px-3.5 py-2.5 rounded-md bg-[#F7F5ED] border border-[#204C3B]/20 text-[#303D35] text-[13px] focus:outline-none focus:border-[#193C30] placeholder:text-[#55625B]/65" id="member-name" placeholder="e.g. Mahabaleshwar Bhat" required minlength="2" type="text"/>
          </div>
          <div class="flex flex-col gap-1.5">
            <label class="text-[12px] font-semibold text-[#193C30]" for="member-phone">WhatsApp / Mobile Number *</label>
            <input class="w-full px-3.5 py-2.5 rounded-md bg-[#F7F5ED] border border-[#204C3B]/20 text-[#303D35] text-[13px] focus:outline-none focus:border-[#193C30] placeholder:text-[#55625B]/65" id="member-phone" placeholder="e.g. +91 98450 12345" required type="tel"/>
          </div>
        </div>

        <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div class="flex flex-col gap-1.5">
            <label class="text-[12px] font-semibold text-[#193C30]" for="scheme-select">Financial Service Required</label>
            <select class="w-full px-3.5 py-2.5 rounded-md bg-[#F7F5ED] border border-[#204C3B]/20 text-[#303D35] text-[13px] focus:outline-none focus:border-[#193C30] cursor-pointer" id="scheme-select">
              <option value="fd-samruddhi">Fixed Deposit (Kadamba Samruddhi 10%)</option>
              <option value="rd-sanchaya">Kadamba Recurring Scheme (RD)</option>
              <option value="gold-loan">Kadamba Gold Swarna Loan</option>
              <option value="agri-credit">Merchant &amp; Agri Cash Credit</option>
              <option value="vidya-bond">Vidya Child Education Bond</option>
              <option value="share-membership">New Shareholder Cooperative Membership</option>
            </select>
          </div>
          <div class="flex flex-col gap-1.5">
            <label class="text-[12px] font-semibold text-[#193C30]" for="branch-select">Preferred Home Branch</label>
            <select class="w-full px-3.5 py-2.5 rounded-md bg-[#F7F5ED] border border-[#204C3B]/20 text-[#303D35] text-[13px] focus:outline-none focus:border-[#193C30] cursor-pointer" id="branch-select">
              <option value="sirsi-ho">Sirsi Head Office — College Road Complex</option>
              <option value="hubballi">Hubballi Branch — Koppikar Road</option>
              <option value="yellapur">Yellapur Branch — Main APMC Market</option>
              <option value="siddapur">Siddapur Service Point — Post Office Circle</option>
            </select>
          </div>
        </div>

        <label class="flex items-start gap-2.5 p-3 rounded-md bg-[#F7F5ED] border border-[#204C3B]/10 cursor-pointer select-none">
          <input class="mt-0.5 w-4 h-4 rounded accent-[#193C30] cursor-pointer shrink-0" id="doorstep-checkbox" type="checkbox"/>
          <span class="text-[13px] text-[#45524A] leading-snug">
            Request Doorstep Document Pickup (Available within 15 km radius of Sirsi, Hubballi, and Yellapur for Senior Citizens).
          </span>
        </label>

        <div class="flex flex-col gap-2 pt-1">
          <button class="w-full py-3 rounded-md bg-[#193C30] hover:bg-[#204C3B] text-white text-[14px] font-semibold transition-colors shadow-sm flex items-center justify-center gap-2" type="submit">
            <span class="material-symbols-outlined text-[18px] text-[#B89A5E]">send</span>
            <span>Submit Secure Callback Request</span>
          </button>
          <div class="hidden p-3.5 rounded-md bg-red-50 text-red-900 border border-red-200 text-[13px] font-medium items-center gap-2" id="form-error-banner" role="alert">
            <span class="material-symbols-outlined text-[18px] shrink-0">error</span>
            <span id="form-error-text">Please enter your full name and a valid 10-digit mobile number.</span>
          </div>
          <div class="hidden p-3.5 rounded-md bg-[#E6EDE9] text-[#193C30] border border-[#204C3B]/20 text-[13px] font-semibold items-center justify-center gap-2 text-center" id="form-success-banner" role="status">
            <span class="material-symbols-outlined text-[18px] text-[#204C3B] shrink-0">task_alt</span>
            <span id="form-success-text">Request logged! Our Sirsi desk officer will call your number shortly.</span>
          </div>
        </div>
      </form>
    </div>
  </div>
</section>
</div>`;

  html = html.replace(
    /<div class="flex flex-col w-full gap-space-xl">[\s\S]*?(?=\n<!-- CLIENT-SIDE INTERACTIVITY FOR REAL-TIME CALCULATOR & FORM -->)/,
    redesignedFinancialMain
  );

  // Cleanly upgrade tenure toggling & callback validation while preserving exact compounding math and API hooks
  html = html.replace(
    `if (t === currentTenure) {\n        btn.classList.add('bg-primary', 'text-on-primary');\n        btn.classList.remove('bg-surface-container-lowest', 'text-on-surface');\n      } else {\n        btn.classList.remove('bg-primary', 'text-on-primary');\n        btn.classList.add('bg-surface-container-lowest', 'text-on-surface');\n      }`,
    `if (t === currentTenure) {\n        btn.classList.add('active');\n      } else {\n        btn.classList.remove('active');\n      }`
  );

  html = html.replace(
    'if (outputTotal) outputTotal.innerText = formatINR(maturityValue);',
    'if (outputTotal) outputTotal.innerText = formatINR(maturityValue);\n    const outputTenureNote = document.getElementById("output-tenure-note");\n    if (outputTenureNote) outputTenureNote.innerText = `Guaranteed repayment upon completing ${currentTenure} months tenure.`;'
  );

  html = html.replace(
    /function handleFormSubmit\(e\) \{[\s\S]*?\n  \}/,
    `function handleFormSubmit(e) {
    e.preventDefault();
    const form = document.getElementById('coop-contact-form');
    const nameEl = document.getElementById('member-name');
    const phoneEl = document.getElementById('member-phone');
    const schemeEl = document.getElementById('scheme-select');
    const branchEl = document.getElementById('branch-select');
    const doorstepEl = document.getElementById('doorstep-checkbox');
    const errBanner = document.getElementById('form-error-banner');
    const errText = document.getElementById('form-error-text');
    const banner = document.getElementById('form-success-banner');
    const bannerText = document.getElementById('form-success-text');

    if (errBanner) { errBanner.classList.add('hidden'); errBanner.classList.remove('flex'); }
    if (banner) { banner.classList.add('hidden'); banner.classList.remove('flex'); }

    const name = nameEl ? nameEl.value.trim() : '';
    const phone = phoneEl ? phoneEl.value.trim() : '';
    const digits = phone.replace(/\\D/g, '');
    if (name.length < 2 || digits.length < 10 || digits.length > 15) {
      if (errText) errText.textContent = 'Please enter your full legal name and a valid 10-digit mobile number.';
      if (errBanner) { errBanner.classList.remove('hidden'); errBanner.classList.add('flex'); }
      return;
    }

    const schemeLabel = schemeEl && schemeEl.selectedIndex >= 0 ? schemeEl.options[schemeEl.selectedIndex].text : '';
    const branchLabel = branchEl && branchEl.selectedIndex >= 0 ? branchEl.options[branchEl.selectedIndex].text : '';
    const doorstepNote = doorstepEl && doorstepEl.checked ? 'Doorstep document pickup requested' : 'Branch consultation';
    const submitBtn = form ? form.querySelector('button[type="submit"]') : null;
    if (submitBtn) submitBtn.disabled = true;

    fetch('/api/enquiries', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        name,
        contact: phone,
        department: 'financial',
        message: 'Scheme: ' + schemeLabel + ' | Branch: ' + branchLabel + ' | ' + doorstepNote
      })
    })
      .then(async (res) => {
        const data = await res.json().catch(() => null);
        if (!res.ok || !data || !data.ok) throw new Error((data && data.error) || 'Submission error');
        if (bannerText) {
          bannerText.textContent = 'Request ' + data.id + ' logged! Our ' + (branchLabel.split('—')[0].trim() || 'Sirsi') + ' advisor will contact you shortly.';
        }
        if (banner) { banner.classList.remove('hidden'); banner.classList.add('flex'); }
        if (form) form.reset();
      })
      .catch((err) => {
        if (errText) errText.textContent = 'Unable to log request (' + (err && err.message ? err.message : 'server unavailable') + '). Please call 08384 - 224455 directly.';
        if (errBanner) { errBanner.classList.remove('hidden'); errBanner.classList.add('flex'); }
      })
      .finally(() => {
        if (submitBtn) submitBtn.disabled = false;
      });
  }`
  );

  return html;
}

function enhanceSuppliersPage(html) {
  // Attach page-specific stylesheet strictly to suppliers.html
  if (!html.includes('assets/css/suppliers.css')) {
    html = html.replace(
      '<link rel="stylesheet" href="assets/css/kadamba-theme.css">',
      '<link rel="stylesheet" href="assets/css/kadamba-theme.css">\n  <link rel="stylesheet" href="assets/css/suppliers.css">'
    );
  }

  const brandCatalog = [
    {
      name: 'Wai Wai',
      quoteKey: 'Wai Wai',
      company: 'CG Foods',
      category: 'snacks',
      margin: 'Margin 18.5%',
      tag: 'Fast Moving SKU',
      desc: 'Ready-to-eat spiced instant noodles, Hakka soup bowls &amp; roasted savory crunch packs.',
      moq: '5 Cartons',
      priceSpan: '₹10 – ₹60 packs',
      image: PHOTOS.pantryGroceries,
      alt: 'Wai Wai spiced instant noodles and snacks wholesale supply'
    },
    {
      name: 'Pedigree',
      quoteKey: 'Pedigree',
      company: 'Mars Authorized',
      category: 'ayurvedic',
      margin: 'Margin 22.0%',
      tag: 'Mars Petcare Direct',
      desc: 'Complete balanced canine nutrition, puppy milk biscuits, dental stix &amp; high-protein meat pouches.',
      moq: '3 Master Bags',
      priceSpan: '1.2 kg – 20 kg Bulk',
      image: PHOTOS.warehouseShelves,
      alt: 'Pedigree Mars Petcare bulk wholesale sacks'
    },
    {
      name: 'Levista',
      quoteKey: 'Levista',
      company: 'Premium Roast',
      category: 'beverages',
      margin: 'Margin 16.0%',
      tag: 'Coorg Estates',
      desc: 'Estate-harvested Coorg filter coffee powder blends, 100% pure instant jars, and hotel dispensers.',
      moq: '1 Master Box',
      priceSpan: '50g – 1kg Polypacks',
      image: PHOTOS.coffee,
      alt: 'Levista Coorg estate filter and instant coffee wholesale packs'
    },
    {
      name: 'Shree',
      quoteKey: 'Shree',
      company: 'Flours &amp; Staples',
      category: 'dairy',
      margin: 'Margin 14.0%',
      tag: 'Mill Direct',
      desc: 'Chakki fresh Sharbati wheat atta, certified pesticide-residue-free besan, and fine maida for bakers.',
      moq: '50 kg Assorted',
      priceSpan: '5 kg – 50 kg Sacks',
      image: PHOTOS.riceGrains,
      alt: 'Shree mill-direct chakki fresh atta and grain sacks'
    },
    {
      name: 'Unibic',
      quoteKey: 'Unibic',
      company: 'Premium Bakery',
      category: 'snacks',
      margin: 'Margin 20.0%',
      tag: 'High FMCG Velocity',
      desc: 'Signature wire-cut rich butter cookies, chocolate chip biscuits, wafer rolls, and festive gift boxes.',
      moq: '4 Cases',
      priceSpan: '₹10 – ₹120 Packs',
      image: PHOTOS.bakeryCookies,
      alt: 'Unibic wire-cut cookies and wholesale bakery cases'
    },
    {
      name: 'Kwality',
      quoteKey: 'Kwality',
      company: 'Breakfast &amp; Dairy',
      category: 'dairy',
      margin: 'Margin 15.5%',
      tag: 'Dairy Specialist',
      desc: 'Instant spray-dried milk powder, cornflakes, muesli cereals, and instant custard dessert powders.',
      moq: '2 Cartons',
      priceSpan: '200g – 1 kg Pouches',
      image: PHOTOS.dairyMilk,
      alt: 'Kwality dairy milk powder and breakfast cereals'
    },
    {
      name: 'Saras Ghee',
      quoteKey: 'Saras Ghee',
      company: 'Traditional Pure',
      category: 'dairy',
      margin: 'Margin 11.5%',
      tag: '100% Pure Cow Ghee',
      desc: 'Aromatic granular butter ghee prepared from pasteurized milk butter; preferred for temples, sweet makers &amp; homes.',
      moq: '1 Case (12 Tins/Jars)',
      priceSpan: '500ml – 15L Tins',
      image: PHOTOS.honeyJaggery,
      alt: 'Saras Pure Cow Ghee jars and institutional tins'
    },
    {
      name: 'GRB Dairy',
      quoteKey: 'GRB',
      company: 'Ghee &amp; Mixes',
      category: 'dairy',
      margin: 'Margin 13.5%',
      tag: 'Household Prestige',
      desc: 'Authentic aroma granular pure ghee, instant dessert mixes, gulab jamun formulations, and festive combos.',
      moq: '2 Cartons',
      priceSpan: '200ml – 5 Liter Tins',
      image: PHOTOS.supermarketAisles,
      alt: 'GRB Dairy clarified ghee and dessert mixes display'
    },
    {
      name: 'Saras Condiments',
      quoteKey: 'Saras Condiments',
      company: 'Pickles &amp; Masala',
      category: 'beverages',
      margin: 'Margin 21.0%',
      tag: 'Coastal Heritage',
      desc: 'Signature coastal Karnataka spicy mango pickles, hand-rolled urad dal papads, and authentic rasam powder blends.',
      moq: '3 Crates Assorted',
      priceSpan: '100g – 5kg Institutional',
      image: PHOTOS.spices,
      alt: 'Saras Condiments coastal Karnataka pickles and masala blends'
    },
    {
      name: 'K.P. Namboodiri\'s',
      quoteKey: 'K.P. Namboodiris',
      company: 'Herbal Oral Care',
      category: 'ayurvedic',
      margin: 'Margin 24.5%',
      tag: 'Pure Ayurvedic',
      desc: 'Time-tested Ayurvedic tooth powder (Dantadhavanachoornam), clove gel toothpastes, and natural hair tonics.',
      moq: '2 Master Packs',
      priceSpan: '₹25 – ₹180 OTC',
      image: PHOTOS.personalCare,
      alt: 'K.P. Namboodiris Ayurvedic oral and personal care wholesale packs'
    },
    {
      name: 'Appemidi Pickle',
      quoteKey: 'Appemidi Pickle',
      company: 'Forest Harvest',
      category: 'beverages',
      margin: 'Margin 26.0%',
      tag: 'Malenadu GI Tag',
      desc: 'Geographical Indication (GI) certified Sirsi riverbank tender mango pickle steeped in traditional unrefined rock salt and byadgi chili.',
      moq: 'Seasonal Harvest Stock',
      priceSpan: '500g – 15kg Ceramic Jars',
      image: PHOTOS.mangoes,
      alt: 'Malenadu Appemidi GI-tagged tender mango harvest'
    },
    {
      name: 'Lavian Sweets',
      quoteKey: 'Lavian',
      company: 'Confectionery',
      category: 'snacks',
      margin: 'Margin 23.0%',
      tag: 'Impulse Counter Hit',
      desc: 'Rich centre-filled caramel éclairs, crispy wafer biscuits, lollipops, and counter-top retail display jars.',
      moq: '5 Pouches / 2 Display Jars',
      priceSpan: '₹1 – ₹5 Units',
      image: PHOTOS.bakeryCookies,
      alt: 'Lavian confectionery display jars and counter packs'
    }
  ];

  const brandCardsHtml = brandCatalog.map((b) => `
    <article class="brand-card sup-card-hover group h-full flex flex-col justify-between rounded-lg bg-white border border-[#204C3B]/15 overflow-hidden shadow-sm" data-category="${b.category}">
      <div>
        <div class="relative w-full aspect-[4/3] bg-[#F7F5ED] overflow-hidden border-b border-[#204C3B]/10">
          <img class="w-full h-full object-cover object-center transition-transform duration-300 group-hover:scale-[1.03]" src="${b.image}" alt="${b.alt}"/>
          <span class="absolute top-3 right-3 px-2.5 py-0.5 rounded bg-[#193C30] text-[#F7F5ED] border border-[#B89A5E]/50 text-[11px] font-semibold shadow-sm">
            ${b.margin}
          </span>
          <span class="absolute bottom-2.5 left-2.5 px-2.5 py-0.5 rounded bg-[#F7F5ED]/95 text-[#193C30] border border-[#204C3B]/15 text-[10px] font-semibold uppercase tracking-wide shadow-sm">
            ${b.tag}
          </span>
        </div>
        <div class="p-4 flex flex-col gap-1.5">
          <div class="flex items-baseline justify-between gap-2">
            <h3 class="sup-serif text-[18px] font-semibold text-[#193C30] leading-snug">${b.name}</h3>
            <span class="text-[10px] font-semibold text-[#55625B] uppercase tracking-wider shrink-0">${b.company}</span>
          </div>
          <p class="text-[13px] text-[#45524A] leading-relaxed line-clamp-2 min-h-[2.45rem]">
            ${b.desc}
          </p>
        </div>
      </div>
      <div class="mx-4 mb-4 p-3 rounded-md bg-[#F7F5ED] border border-[#204C3B]/10 flex flex-col gap-2">
        <div class="flex items-center justify-between text-[12px]">
          <span class="text-[#55625B]">Minimum Order (MOQ):</span>
          <span class="font-semibold text-[#303D35] text-right">${b.moq}</span>
        </div>
        <div class="flex items-center justify-between text-[12px] pt-1.5 border-t border-[#EEEBDD]">
          <span class="text-[#55625B]">Retail Price Span:</span>
          <span class="font-bold text-[#193C30] text-right tabular-nums">${b.priceSpan}</span>
        </div>
        <button type="button" onclick="selectBrandForQuote('${b.quoteKey}')" class="mt-1 w-full py-2 rounded-md bg-[#EEEBDD] hover:bg-[#193C30] hover:text-white text-[#193C30] text-[12px] font-semibold transition-colors flex items-center justify-center gap-1.5">
          <span class="material-symbols-outlined text-[16px]">add_circle</span>
          <span>Add to Indent</span>
        </button>
      </div>
    </article>`).join('');

  const redesignedSuppliersMain = `<div class="sup-page-root flex flex-col w-full gap-10 lg:gap-12">
<!-- SECTION 1: WHOLESALE DIVISION HERO & LOGISTICS HUB -->
<section id="sup-hero" class="relative w-full rounded-lg bg-white border border-[#204C3B]/15 border-t-[3px] border-t-[#B89A5E] shadow-sm overflow-hidden">
  <div class="grid grid-cols-1 lg:grid-cols-12">
    <!-- Left Editorial Column -->
    <div class="lg:col-span-7 p-6 sm:p-8 lg:p-12 flex flex-col justify-between gap-7">
      <div class="flex flex-col gap-4">
        <div class="flex flex-wrap items-center gap-2.5">
          <span class="inline-flex items-center gap-1.5 px-3 py-1 rounded bg-[#193C30] border border-[#B89A5E]/50 text-[#F7F5ED] text-[11px] font-semibold uppercase tracking-[0.08em]">
            <span class="material-symbols-outlined text-[15px] text-[#B89A5E]">local_shipping</span> B2B Wholesale Corridor
          </span>
          <span class="inline-flex items-center gap-1.5 px-3 py-1 rounded bg-[#F7F5ED] border border-[#204C3B]/15 text-[#193C30] text-[11px] font-semibold">
            <span class="material-symbols-outlined text-[15px] text-[#B89A5E]">verified</span> 1,200+ Active Retail Partners
          </span>
        </div>

        <h1 class="sup-serif text-[28px] sm:text-[36px] lg:text-[42px] font-semibold text-[#193C30] tracking-tight leading-[1.18]">
          Uttara Kannada Supply Network: <span class="text-[#204C3B]">Trusted FMCG Distribution</span> &amp; Brand Partners
        </h1>

        <p class="text-[16px] leading-[1.68] text-[#45524A] max-w-2xl">
          Supplying premier kiranas, supermarkets, coastal resorts, and co-operative canteens across Sirsi, Malenadu, and Coastal Karnataka with direct-mill inventory, regulated retail margins, and daily replenishment beats.
        </p>

        <div class="flex flex-wrap items-center gap-3 pt-1">
          <a href="#catalog-section" class="px-5 py-2.5 rounded-md bg-[#193C30] hover:bg-[#204C3B] text-white text-[13px] font-semibold transition-colors inline-flex items-center gap-2 shadow-sm">
            <span class="material-symbols-outlined text-[17px] text-[#B89A5E]">inventory_2</span>
            <span>Explore Partner Brands</span>
          </a>
          <a href="#quotation" class="px-5 py-2.5 rounded-md bg-[#F7F5ED] hover:bg-[#EEEBDD] text-[#193C30] border border-[#204C3B]/25 text-[13px] font-semibold transition-colors inline-flex items-center gap-1.5">
            <span>Request Stock List</span>
            <span class="material-symbols-outlined text-[16px]">arrow_downward</span>
          </a>
        </div>
      </div>

      <!-- Key Metrics Strip (Uniform Height & Alignment) -->
      <div class="grid grid-cols-1 sm:grid-cols-3 gap-3.5 pt-5 border-t border-[#EEEBDD] items-stretch">
        <div class="p-3.5 rounded-md bg-[#F7F5ED] border border-[#204C3B]/12 flex items-center gap-3">
          <div class="w-10 h-10 rounded-md bg-[#193C30] border border-[#B89A5E]/50 text-[#B89A5E] flex items-center justify-center shrink-0">
            <span class="material-symbols-outlined text-[20px]">verified_user</span>
          </div>
          <div class="flex flex-col min-w-0">
            <span class="text-[16px] font-bold text-[#193C30] leading-tight">12 Official</span>
            <span class="text-[10px] font-semibold text-[#55625B] uppercase tracking-wider">Partner Brands</span>
          </div>
        </div>
        <div class="p-3.5 rounded-md bg-[#F7F5ED] border border-[#204C3B]/12 flex items-center gap-3">
          <div class="w-10 h-10 rounded-md bg-[#193C30] border border-[#B89A5E]/50 text-[#B89A5E] flex items-center justify-center shrink-0">
            <span class="material-symbols-outlined text-[20px]">inventory_2</span>
          </div>
          <div class="flex flex-col min-w-0">
            <span class="text-[16px] font-bold text-[#193C30] leading-tight">500+ SKUs</span>
            <span class="text-[10px] font-semibold text-[#55625B] uppercase tracking-wider">Wholesale Ready</span>
          </div>
        </div>
        <div class="p-3.5 rounded-md bg-[#F7F5ED] border border-[#204C3B]/12 flex items-center gap-3">
          <div class="w-10 h-10 rounded-md bg-[#193C30] border border-[#B89A5E]/50 text-[#B89A5E] flex items-center justify-center shrink-0">
            <span class="material-symbols-outlined text-[20px]">route</span>
          </div>
          <div class="flex flex-col min-w-0">
            <span class="text-[16px] font-bold text-[#193C30] leading-tight">Same-Day</span>
            <span class="text-[10px] font-semibold text-[#55625B] uppercase tracking-wider">Logistics Beats</span>
          </div>
        </div>
      </div>
    </div>

    <!-- Right Visual Column: FMCG Distribution Warehouse + Live Dispatch Summary -->
    <div class="lg:col-span-5 bg-[#193C30] text-[#F7F5ED] flex flex-col justify-between border-t lg:border-t-0 lg:border-l border-[#204C3B]/15">
      <div class="relative h-56 sm:h-64 lg:h-60 overflow-hidden border-b border-[#B89A5E]/30">
        <img class="w-full h-full object-cover object-center" src="${PHOTOS.warehouse}" alt="Kadamba Central FMCG Wholesale Warehouse and Logistics Depot in Sirsi"/>
        <div class="absolute inset-0 bg-gradient-to-t from-[#193C30]/85 via-[#193C30]/20 to-transparent"></div>
        <div class="absolute top-4 left-4 right-4 flex items-center justify-between gap-2">
          <span class="px-2.5 py-1 rounded bg-[#193C30]/90 border border-[#B89A5E]/60 text-[#E3CFA1] text-[10px] font-semibold uppercase tracking-wider">
            Sirsi Central Hub
          </span>
          <span class="px-2.5 py-1 rounded bg-white/95 text-[#193C30] text-[10px] font-semibold uppercase tracking-wider flex items-center gap-1">
            <span class="w-2 h-2 rounded-full bg-[#204C3B]"></span> Live Dispatch Feed
          </span>
        </div>
        <div class="absolute bottom-3 left-4 right-4 flex items-center justify-between text-[12px] text-[#F7F5ED]">
          <span class="font-semibold">Bypass Road Logistics Facility</span>
          <span class="text-[#E3CFA1] font-semibold">99.4% Fulfillment</span>
        </div>
      </div>

      <!-- Compact Live Dispatch Route Schematic -->
      <div class="p-5 sm:p-6 flex flex-col gap-3 flex-1 justify-between">
        <div class="p-4 rounded-md bg-[#204C3B] border border-[#B89A5E]/30 flex flex-col gap-2">
          <div class="flex justify-between items-start gap-2">
            <div class="flex flex-col">
              <span class="text-[11px] font-semibold uppercase tracking-wider text-[#E3CFA1]">Active Fleet Beats</span>
              <span class="text-[13px] font-medium text-white">Route #4: Kumta – Honnavar Transit</span>
            </div>
            <span class="material-symbols-outlined text-[#B89A5E] text-[22px]">electric_bolt</span>
          </div>
          <svg class="w-full h-16 text-[#E3CFA1]" fill="none" viewBox="0 0 380 70" xmlns="http://www.w3.org/2000/svg">
            <path d="M10 50 C 70 15, 120 60, 190 25 C 250 -5, 300 55, 370 20" stroke="currentColor" stroke-dasharray="5 5" stroke-linecap="round" stroke-width="2.5"></path>
            <circle cx="10" cy="50" fill="#FFFFFF" r="5"></circle>
            <circle cx="190" cy="25" fill="#B89A5E" r="5"></circle>
            <circle cx="370" cy="20" fill="#E3CFA1" r="6"></circle>
            <text fill="#F7F5ED" font-size="9" font-weight="600" x="15" y="65">Sirsi Depot</text>
            <text fill="#F7F5ED" font-size="9" font-weight="600" x="165" y="42">Yellapur</text>
            <text fill="#E3CFA1" font-size="9" font-weight="600" x="308" y="38">Honnavar Coast</text>
          </svg>
          <div class="flex items-center justify-between text-[12px] pt-1 border-t border-white/10">
            <span class="flex items-center gap-1 text-[#DCE4DF]"><span class="material-symbols-outlined text-[15px] text-[#B89A5E]">check_circle</span> 18 Tons Dispatched Today</span>
            <span class="font-semibold text-[#E3CFA1]">Direct Stockist Agreement</span>
          </div>
        </div>
      </div>
    </div>
  </div>
</section>

<!-- SECTION 2: OFFICIAL PARTNER BRAND CATALOGUE -->
<section id="catalog-section" class="w-full flex flex-col gap-6 scroll-mt-36">
  <div class="flex flex-col lg:flex-row lg:items-end justify-between gap-4">
    <div class="flex flex-col gap-1.5 max-w-2xl">
      <div class="flex items-center gap-2 text-[#204C3B] text-[11px] font-semibold uppercase tracking-[0.14em]">
        <span class="w-5 h-[2px] bg-[#B89A5E]"></span>
        <span>Direct Authorized Inventory</span>
      </div>
      <h2 class="sup-serif text-[26px] sm:text-[32px] font-semibold text-[#193C30] tracking-tight">
        Official Partner Brand Catalogue
      </h2>
      <p class="text-[14px] text-[#45524A]">
        Access verified tier-one pricing structures, dealer margins up to 26%, and guaranteed freshness batches direct from manufacturer warehouses.
      </p>
    </div>

    <!-- Category Filter Bar -->
    <div class="flex flex-wrap items-center gap-1.5 p-1.5 rounded-lg bg-[#EEEBDD] border border-[#204C3B]/15 shrink-0" id="filter-container" role="tablist" aria-label="Brand Category Filters">
      <button class="brand-filter-btn active px-3.5 py-2 rounded-md border text-[12px] font-semibold transition-all" data-filter="all" type="button">
        All Brands (12)
      </button>
      <button class="brand-filter-btn px-3.5 py-2 rounded-md border border-transparent text-[12px] font-semibold transition-all" data-filter="snacks" type="button">
        Snacks &amp; Biscuits
      </button>
      <button class="brand-filter-btn px-3.5 py-2 rounded-md border border-transparent text-[12px] font-semibold transition-all" data-filter="dairy" type="button">
        Dairy &amp; Ghee
      </button>
      <button class="brand-filter-btn px-3.5 py-2 rounded-md border border-transparent text-[12px] font-semibold transition-all" data-filter="beverages" type="button">
        Beverages &amp; Condiments
      </button>
      <button class="brand-filter-btn px-3.5 py-2 rounded-md border border-transparent text-[12px] font-semibold transition-all" data-filter="ayurvedic" type="button">
        Ayurvedic &amp; Pet Care
      </button>
    </div>
  </div>

  <!-- 12 Brand Partner Cards Grid -->
  <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5 items-stretch" id="catalog-grid">
    ${brandCardsHtml}
  </div>
</section>

<!-- SECTION 3: WHOLESALE INFRASTRUCTURE & PARTNER BENEFITS -->
<section id="distribution-pillars" class="w-full rounded-lg bg-[#EEEBDD] border border-[#204C3B]/15 p-6 sm:p-8 lg:p-10 shadow-sm flex flex-col gap-7">
  <div class="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
    <div class="lg:col-span-7 flex flex-col gap-2">
      <div class="flex items-center gap-2 text-[#204C3B] text-[11px] font-semibold uppercase tracking-[0.14em]">
        <span class="w-5 h-[2px] bg-[#B89A5E]"></span>
        <span>Wholesale Infrastructure</span>
      </div>
      <h2 class="sup-serif text-[26px] sm:text-[32px] font-semibold text-[#193C30] tracking-tight">
        Why 1,200+ Retailers Bank on Kadamba
      </h2>
      <p class="text-[14px] text-[#45524A] max-w-2xl leading-relaxed">
        Built on 25+ years of cooperative trustworthiness, our supply lines remove middleman margins while providing capital credit lines directly into local tier-2 &amp; tier-3 stores.
      </p>
    </div>
    <div class="lg:col-span-5 h-40 rounded-lg overflow-hidden border border-[#204C3B]/15 relative shadow-sm">
      <img class="w-full h-full object-cover object-center" src="${PHOTOS.warehouseShelves}" alt="Kadamba wholesale pallet racking and scheduled replenishment inventory"/>
      <div class="absolute inset-0 bg-gradient-to-t from-[#193C30]/80 via-[#193C30]/15 to-transparent"></div>
      <div class="absolute bottom-3 left-4 right-4 flex items-center justify-between text-white text-[12px]">
        <span class="font-semibold">Automated Batch &amp; Expiry Tracking</span>
        <span class="px-2 py-0.5 rounded bg-[#B89A5E] text-[#193C30] text-[10px] font-bold uppercase">GST Ready</span>
      </div>
    </div>
  </div>

  <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 items-stretch">
    <div class="sup-card-hover h-full p-5 rounded-lg bg-white border border-[#204C3B]/15 shadow-sm flex flex-col justify-between gap-4">
      <div class="flex flex-col gap-2.5">
        <div class="w-11 h-11 rounded-md bg-[#193C30] border border-[#B89A5E]/50 text-[#B89A5E] flex items-center justify-center shrink-0">
          <span class="material-symbols-outlined text-[22px]">payments</span>
        </div>
        <h3 class="sup-serif text-[18px] font-semibold text-[#193C30]">Direct Distributor Rates</h3>
        <p class="text-[13px] text-[#45524A] leading-relaxed">
          Zero third-party agent cuts. By purchasing directly from national mills and manufacturers, we pass on peak margins (up to 26%) directly to local store owners.
        </p>
      </div>
      <div class="pt-3 border-t border-[#EEEBDD] flex items-center justify-between text-[11px] font-semibold text-[#204C3B] uppercase tracking-wider">
        <span>Guaranteed Rate Sheet</span>
        <span class="material-symbols-outlined text-[15px] text-[#B89A5E]">arrow_forward</span>
      </div>
    </div>

    <div class="sup-card-hover h-full p-5 rounded-lg bg-white border border-[#204C3B]/15 shadow-sm flex flex-col justify-between gap-4">
      <div class="flex flex-col gap-2.5">
        <div class="w-11 h-11 rounded-md bg-[#193C30] border border-[#B89A5E]/50 text-[#B89A5E] flex items-center justify-center shrink-0">
          <span class="material-symbols-outlined text-[22px]">schedule</span>
        </div>
        <h3 class="sup-serif text-[18px] font-semibold text-[#193C30]">Weekly Replenishment Routes</h3>
        <p class="text-[13px] text-[#45524A] leading-relaxed">
          Fixed logistics beats spanning Sirsi, Siddapur, Yellapur, Kumta, Honnavar, and Karwar. Store deliveries arrive reliably on your designated dispatch weekday.
        </p>
      </div>
      <div class="pt-3 border-t border-[#EEEBDD] flex items-center justify-between text-[11px] font-semibold text-[#204C3B] uppercase tracking-wider">
        <span>6 Taluk Coverage</span>
        <span class="material-symbols-outlined text-[15px] text-[#B89A5E]">check</span>
      </div>
    </div>

    <div class="sup-card-hover h-full p-5 rounded-lg bg-white border border-[#204C3B]/15 shadow-sm flex flex-col justify-between gap-4">
      <div class="flex flex-col gap-2.5">
        <div class="w-11 h-11 rounded-md bg-[#193C30] border border-[#B89A5E]/50 text-[#B89A5E] flex items-center justify-center shrink-0">
          <span class="material-symbols-outlined text-[22px]">account_balance</span>
        </div>
        <h3 class="sup-serif text-[18px] font-semibold text-[#193C30]">Co-operative Credit Facilities</h3>
        <p class="text-[13px] text-[#45524A] leading-relaxed">
          14-day revolving credit line backed seamlessly by Kadamba Souharda Credit Society, eliminating cash-crunch bottlenecks during high festive seasons.
        </p>
      </div>
      <div class="pt-3 border-t border-[#EEEBDD] flex items-center justify-between text-[11px] font-semibold text-[#204C3B] uppercase tracking-wider">
        <span>Up to ₹2,50,000 Credit Limit</span>
        <span class="material-symbols-outlined text-[15px] text-[#B89A5E]">lock</span>
      </div>
    </div>

    <div class="sup-card-hover h-full p-5 rounded-lg bg-white border border-[#204C3B]/15 shadow-sm flex flex-col justify-between gap-4">
      <div class="flex flex-col gap-2.5">
        <div class="w-11 h-11 rounded-md bg-[#193C30] border border-[#B89A5E]/50 text-[#B89A5E] flex items-center justify-center shrink-0">
          <span class="material-symbols-outlined text-[22px]">published_with_changes</span>
        </div>
        <h3 class="sup-serif text-[18px] font-semibold text-[#193C30]">100% Fresh Batch Guarantee</h3>
        <p class="text-[13px] text-[#45524A] leading-relaxed">
          Guaranteed minimum 80% shelf life remaining upon drop-off. Free and immediate replacement for transit damages or factory seal defects without deduction.
        </p>
      </div>
      <div class="pt-3 border-t border-[#EEEBDD] flex items-center justify-between text-[11px] font-semibold text-[#204C3B] uppercase tracking-wider">
        <span>No Deductions Policy</span>
        <span class="material-symbols-outlined text-[15px] text-[#B89A5E]">verified</span>
      </div>
    </div>
  </div>
</section>

<!-- SECTION 4: INTERACTIVE QUOTATION REQUEST & ONBOARDING -->
<section id="quotation" class="w-full grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch scroll-mt-36">
  <!-- Left Column: B2B Onboarding & Route Beat Schedule -->
  <div class="lg:col-span-5 p-6 sm:p-8 rounded-lg bg-[#193C30] text-[#F7F5ED] border border-[#204C3B] flex flex-col justify-between gap-6 shadow-sm">
    <div class="flex flex-col gap-4">
      <div class="flex items-center gap-2 text-[#E3CFA1] text-[11px] font-semibold uppercase tracking-[0.14em]">
        <span class="w-5 h-[2px] bg-[#B89A5E]"></span>
        <span>Seamless B2B Onboarding</span>
      </div>
      <h2 class="sup-serif text-[26px] sm:text-[30px] font-semibold text-white tracking-tight leading-snug">
        Request Wholesale Pricing &amp; Indent Schedule
      </h2>
      <p class="text-[14px] text-[#DCE4DF] leading-relaxed">
        Complete the dispatch indent with your store credentials. Our Sirsi central dispatch officer will generate a tax-invoice quote with dealer pricing and schedule your route trial.
      </p>

      <div class="p-4 rounded-md bg-[#204C3B] border border-[#B89A5E]/40 flex flex-col gap-1.5">
        <div class="flex items-center gap-2 text-[#E3CFA1] text-[13px] font-semibold">
          <span class="material-symbols-outlined text-[18px]">handshake</span>
          <span>Kadamba Wholesale Guarantee</span>
        </div>
        <p class="text-[13px] text-[#DCE4DF] leading-relaxed">
          All prices quoted are ex-depot Sirsi inclusive of transit insurance across Uttara Kannada. GST invoice supplied with every dispatch bundle for seamless input credit.
        </p>
      </div>
    </div>

    <div class="p-4 rounded-md bg-white text-[#303D35] border border-[#B89A5E]/50 flex flex-col gap-3">
      <div class="flex items-center gap-2 text-[13px] font-semibold text-[#193C30]">
        <span class="material-symbols-outlined text-[#B89A5E] text-[18px]">calendar_month</span>
        <span>Weekly Route Days</span>
      </div>
      <div class="grid grid-cols-1 sm:grid-cols-2 gap-2 text-[12px]">
        <div class="p-2.5 rounded bg-[#F7F5ED] border border-[#204C3B]/10 flex justify-between gap-2">
          <span class="text-[#55625B]">Mon / Thu:</span>
          <span class="font-semibold text-[#193C30]">Sirsi &amp; Siddapur</span>
        </div>
        <div class="p-2.5 rounded bg-[#F7F5ED] border border-[#204C3B]/10 flex justify-between gap-2">
          <span class="text-[#55625B]">Tue / Fri:</span>
          <span class="font-semibold text-[#193C30]">Kumta &amp; Honnavar</span>
        </div>
        <div class="p-2.5 rounded bg-[#F7F5ED] border border-[#204C3B]/10 flex justify-between gap-2">
          <span class="text-[#55625B]">Wed / Sat:</span>
          <span class="font-semibold text-[#193C30]">Yellapur &amp; Mundgod</span>
        </div>
        <div class="p-2.5 rounded bg-[#F7F5ED] border border-[#204C3B]/10 flex justify-between gap-2">
          <span class="text-[#55625B]">Every Friday:</span>
          <span class="font-semibold text-[#193C30]">Karwar &amp; Ankola</span>
        </div>
      </div>
    </div>
  </div>

  <!-- Right Column: Wholesale Quotation Form -->
  <div class="lg:col-span-7 p-6 sm:p-8 rounded-lg bg-white border border-[#204C3B]/15 shadow-sm flex flex-col justify-between gap-5">
    <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-3 border-b border-[#EEEBDD]">
      <h3 class="sup-serif text-[22px] font-semibold text-[#193C30]">Wholesale Supply Quotation</h3>
      <span class="inline-flex items-center gap-1.5 text-[11px] font-semibold text-[#204C3B] uppercase tracking-wider">
        <span class="material-symbols-outlined text-[16px] text-[#B89A5E]">lock</span> Encrypted GST Gateway
      </span>
    </div>

    <form class="flex flex-col gap-4" id="wholesale-quotation-form" onsubmit="event.preventDefault(); handleFormSubmission();">
      <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div class="flex flex-col gap-1.5">
          <label for="sup-store-name" class="text-[11px] font-semibold text-[#193C30] uppercase tracking-wider">Retail / Store Name *</label>
          <input id="sup-store-name" class="w-full px-3.5 py-2.5 rounded-md bg-[#F7F5ED] border border-[#204C3B]/20 text-[#303D35] text-[13px] focus:outline-none focus:border-[#193C30] placeholder:text-[#55625B]/65" placeholder="e.g. Sri Marikamba Super Store" required minlength="2" type="text"/>
        </div>
        <div class="flex flex-col gap-1.5">
          <label for="sup-contact-person" class="text-[11px] font-semibold text-[#193C30] uppercase tracking-wider">Contact Person &amp; Title *</label>
          <input id="sup-contact-person" class="w-full px-3.5 py-2.5 rounded-md bg-[#F7F5ED] border border-[#204C3B]/20 text-[#303D35] text-[13px] focus:outline-none focus:border-[#193C30] placeholder:text-[#55625B]/65" placeholder="e.g. Ramesh Hegde (Proprietor)" required minlength="2" type="text"/>
        </div>
      </div>

      <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div class="flex flex-col gap-1.5">
          <label for="sup-mobile" class="text-[11px] font-semibold text-[#193C30] uppercase tracking-wider">Mobile Number (WhatsApp Enabled) *</label>
          <input id="sup-mobile" class="w-full px-3.5 py-2.5 rounded-md bg-[#F7F5ED] border border-[#204C3B]/20 text-[#303D35] text-[13px] focus:outline-none focus:border-[#193C30] placeholder:text-[#55625B]/65" pattern="[0-9]{10}" placeholder="10-digit phone number" required type="tel"/>
        </div>
        <div class="flex flex-col gap-1.5">
          <label for="sup-gstin" class="text-[11px] font-semibold text-[#193C30] uppercase tracking-wider">GSTIN or Trade License No.</label>
          <input id="sup-gstin" class="w-full px-3.5 py-2.5 rounded-md bg-[#F7F5ED] border border-[#204C3B]/20 text-[#303D35] text-[13px] focus:outline-none focus:border-[#193C30] placeholder:text-[#55625B]/65" placeholder="29XXXXX0000X1Z5 or Municipal Lic." type="text"/>
        </div>
      </div>

      <!-- Multi-brand Selector Tags -->
      <div class="flex flex-col gap-2">
        <div class="flex items-center justify-between">
          <label class="text-[11px] font-semibold text-[#193C30] uppercase tracking-wider">Interested Partner Brands (Select all that apply)</label>
          <span class="text-[12px] font-semibold text-[#204C3B]" id="selected-count">0 selected</span>
        </div>
        <div class="flex flex-wrap gap-2" id="brand-selector-chips">
          <button class="brand-tag px-3 py-1.5 rounded-md bg-[#F7F5ED] border border-[#204C3B]/15 text-[#303D35] text-[12px] font-medium transition-colors hover:border-[#B89A5E]" onclick="toggleBrandTag(this, 'Wai Wai')" type="button">+ Wai Wai</button>
          <button class="brand-tag px-3 py-1.5 rounded-md bg-[#F7F5ED] border border-[#204C3B]/15 text-[#303D35] text-[12px] font-medium transition-colors hover:border-[#B89A5E]" onclick="toggleBrandTag(this, 'Pedigree')" type="button">+ Pedigree</button>
          <button class="brand-tag px-3 py-1.5 rounded-md bg-[#F7F5ED] border border-[#204C3B]/15 text-[#303D35] text-[12px] font-medium transition-colors hover:border-[#B89A5E]" onclick="toggleBrandTag(this, 'Levista')" type="button">+ Levista</button>
          <button class="brand-tag px-3 py-1.5 rounded-md bg-[#F7F5ED] border border-[#204C3B]/15 text-[#303D35] text-[12px] font-medium transition-colors hover:border-[#B89A5E]" onclick="toggleBrandTag(this, 'Shree Atta')" type="button">+ Shree Atta</button>
          <button class="brand-tag px-3 py-1.5 rounded-md bg-[#F7F5ED] border border-[#204C3B]/15 text-[#303D35] text-[12px] font-medium transition-colors hover:border-[#B89A5E]" onclick="toggleBrandTag(this, 'Unibic')" type="button">+ Unibic</button>
          <button class="brand-tag px-3 py-1.5 rounded-md bg-[#F7F5ED] border border-[#204C3B]/15 text-[#303D35] text-[12px] font-medium transition-colors hover:border-[#B89A5E]" onclick="toggleBrandTag(this, 'Kwality')" type="button">+ Kwality</button>
          <button class="brand-tag px-3 py-1.5 rounded-md bg-[#F7F5ED] border border-[#204C3B]/15 text-[#303D35] text-[12px] font-medium transition-colors hover:border-[#B89A5E]" onclick="toggleBrandTag(this, 'Saras Ghee')" type="button">+ Saras Ghee</button>
          <button class="brand-tag px-3 py-1.5 rounded-md bg-[#F7F5ED] border border-[#204C3B]/15 text-[#303D35] text-[12px] font-medium transition-colors hover:border-[#B89A5E]" onclick="toggleBrandTag(this, 'GRB Dairy')" type="button">+ GRB</button>
          <button class="brand-tag px-3 py-1.5 rounded-md bg-[#F7F5ED] border border-[#204C3B]/15 text-[#303D35] text-[12px] font-medium transition-colors hover:border-[#B89A5E]" onclick="toggleBrandTag(this, 'Saras Condiments')" type="button">+ Saras Condiments</button>
          <button class="brand-tag px-3 py-1.5 rounded-md bg-[#F7F5ED] border border-[#204C3B]/15 text-[#303D35] text-[12px] font-medium transition-colors hover:border-[#B89A5E]" onclick="toggleBrandTag(this, 'KP Namboodiris')" type="button">+ K.P. Namboodiri's</button>
          <button class="brand-tag px-3 py-1.5 rounded-md bg-[#F7F5ED] border border-[#204C3B]/15 text-[#303D35] text-[12px] font-medium transition-colors hover:border-[#B89A5E]" onclick="toggleBrandTag(this, 'Appemidi Pickle')" type="button">+ Appemidi Pickle</button>
          <button class="brand-tag px-3 py-1.5 rounded-md bg-[#F7F5ED] border border-[#204C3B]/15 text-[#303D35] text-[12px] font-medium transition-colors hover:border-[#B89A5E]" onclick="toggleBrandTag(this, 'Lavian')" type="button">+ Lavian Sweets</button>
        </div>
      </div>

      <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div class="flex flex-col gap-1.5">
          <label for="sup-volume" class="text-[11px] font-semibold text-[#193C30] uppercase tracking-wider">Estimated Monthly Volume</label>
          <select id="sup-volume" class="w-full px-3.5 py-2.5 rounded-md bg-[#F7F5ED] border border-[#204C3B]/20 text-[#303D35] text-[13px] focus:outline-none focus:border-[#193C30]">
            <option value="tier1">₹25,000 – ₹50,000 (Local Kirana)</option>
            <option value="tier2">₹50,000 – ₹1,50,000 (Market Town Supermart)</option>
            <option value="tier3">₹1,50,000 – ₹5,00,000 (Multi-Counter / Wholesale)</option>
            <option value="tier4">₹5,00,000+ (Institutional &amp; Canteen Supply)</option>
          </select>
        </div>
        <div class="flex flex-col gap-1.5">
          <label for="sup-taluk" class="text-[11px] font-semibold text-[#193C30] uppercase tracking-wider">Taluk Location for Beat Delivery</label>
          <select id="sup-taluk" class="w-full px-3.5 py-2.5 rounded-md bg-[#F7F5ED] border border-[#204C3B]/20 text-[#303D35] text-[13px] focus:outline-none focus:border-[#193C30]">
            <option>Sirsi Taluk &amp; Town</option>
            <option>Siddapur Taluk</option>
            <option>Yellapur Taluk</option>
            <option>Kumta Coastal Corridor</option>
            <option>Honnavar Taluk</option>
            <option>Karwar &amp; Ankola Belt</option>
          </select>
        </div>
      </div>

      <div class="pt-2 flex flex-col sm:flex-row items-center justify-between gap-3">
        <div class="flex items-center gap-2 text-[#45524A] text-[13px]">
          <span class="material-symbols-outlined text-[#B89A5E] text-[18px]">verified</span>
          <span>Response within 3 business hours</span>
        </div>
        <button class="w-full sm:w-auto px-6 py-3 rounded-md bg-[#193C30] hover:bg-[#204C3B] text-white text-[13px] font-semibold transition-colors shadow-sm flex items-center justify-center gap-2" type="submit">
          <span>Submit Wholesale Enquiry</span>
          <span class="material-symbols-outlined text-[17px] text-[#B89A5E]">send</span>
        </button>
      </div>
    </form>

    <div class="hidden p-3.5 rounded-md bg-red-50 text-red-900 border border-red-200 text-[13px] font-medium items-center gap-2" id="form-error-banner" role="alert">
      <span class="material-symbols-outlined text-[18px] shrink-0">error</span>
      <span id="form-error-text">Please enter your store name, contact person, and a valid 10-digit phone number.</span>
    </div>
    <div class="hidden p-3.5 rounded-md bg-[#E6EDE9] text-[#193C30] border border-[#204C3B]/20 text-[13px] font-semibold items-center gap-2" id="form-success-banner" role="status">
      <span class="material-symbols-outlined text-[18px] text-[#204C3B] shrink-0">task_alt</span>
      <span id="form-success-text">Thank you! Your quotation request has been routed to the Sirsi Central Depot Desk. Our B2B representative will call you shortly.</span>
    </div>
  </div>
</section>

<!-- SECTION 5: FAST-TRACK ORDERING DESK CONTACT BAR -->
<section id="fast-track-desk" class="w-full rounded-lg bg-[#EEEBDD] border border-[#204C3B]/15 p-6 shadow-sm">
  <div class="flex flex-col lg:flex-row items-center justify-between gap-4 text-center lg:text-left">
    <div class="flex flex-col sm:flex-row items-center gap-4">
      <div class="w-12 h-12 rounded-md bg-[#193C30] border border-[#B89A5E]/50 text-[#B89A5E] flex items-center justify-center shrink-0">
        <span class="material-symbols-outlined text-[24px]">support_agent</span>
      </div>
      <div class="flex flex-col gap-0.5">
        <span class="sup-serif text-[18px] font-semibold text-[#193C30]">Need Urgent Stock Restock or Custom PO?</span>
        <span class="text-[13px] text-[#45524A]">Our Sirsi wholesale dispatch desk operates Monday to Saturday, 7:30 AM to 8:30 PM.</span>
      </div>
    </div>
    <div class="flex flex-wrap items-center justify-center gap-3">
      <a class="px-4 py-2.5 rounded-md bg-white border border-[#204C3B]/15 hover:border-[#B89A5E] text-[#193C30] text-[13px] font-semibold transition-colors inline-flex items-center gap-2 shadow-sm" href="tel:+919481277889">
        <span class="material-symbols-outlined text-[#B89A5E] text-[17px]">call</span>
        <span>+91 94812 77889</span>
      </a>
      <a class="px-4 py-2.5 rounded-md bg-[#193C30] hover:bg-[#204C3B] text-white text-[13px] font-semibold transition-colors inline-flex items-center gap-2 shadow-sm" href="https://wa.me/919481277889?text=Hello%20Kadamba%20Wholesale%20Team%2C%20I%20would%20like%20to%20place%20a%20bulk%20indent" target="_blank" rel="noopener noreferrer">
        <span class="material-symbols-outlined text-[#B89A5E] text-[17px]">chat</span>
        <span>WhatsApp Fast-Order</span>
      </a>
      <a class="px-4 py-2.5 rounded-md bg-white border border-[#204C3B]/15 hover:border-[#B89A5E] text-[#193C30] text-[13px] font-semibold transition-colors inline-flex items-center gap-2 shadow-sm" href="mailto:wholesale@kadambaretail.com">
        <span class="material-symbols-outlined text-[#B89A5E] text-[17px]">mail</span>
        <span>wholesale@kadambaretail.com</span>
      </a>
    </div>
  </div>
</section>
</div>`;

  html = html.replace(
    /<div class="flex flex-col w-full">[\s\S]*?(?=\n<script>\n\s*\/\/ Filter tabs logic)/,
    redesignedSuppliersMain
  );

  // Upgrade interactive script cleanly while preserving brand filters, chips, quote selection & adding real enquiry submission
  html = html.replace(
    /filterBtns\.forEach\(btn => \{[\s\S]*?function handleFormSubmission\(\) \{[\s\S]*?\n  \}/,
    `filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      filterBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');

      const filterValue = btn.getAttribute('data-filter');
      brandCards.forEach(card => {
        const category = card.getAttribute('data-category');
        card.style.display = (filterValue === 'all' || category === filterValue) ? 'flex' : 'none';
      });
    });
  });

  // Multi-brand selector tag interaction
  const selectedBrands = new Set();
  const counterElement = document.getElementById('selected-count');

  function toggleBrandTag(btn, brandName) {
    if (selectedBrands.has(brandName)) {
      selectedBrands.delete(brandName);
      btn.classList.remove('selected');
      btn.innerText = '+ ' + brandName;
    } else {
      selectedBrands.add(brandName);
      btn.classList.add('selected');
      btn.innerText = '✓ ' + brandName;
    }
    if (counterElement) counterElement.innerText = selectedBrands.size + ' selected';
  }

  // Quick select from product cards to form
  function selectBrandForQuote(brandName) {
    const chips = document.querySelectorAll('#brand-selector-chips .brand-tag');
    chips.forEach(chip => {
      if (chip.innerText.toLowerCase().includes(brandName.toLowerCase())) {
        if (!selectedBrands.has(brandName)) {
          toggleBrandTag(chip, brandName);
        }
      }
    });

    const quotationSection = document.getElementById('quotation');
    if (quotationSection) {
      quotationSection.scrollIntoView({ behavior: 'smooth' });
    }
  }

  // Quotation Form submit handler (validated + persisted via POST /api/enquiries)
  function handleFormSubmission() {
    const form = document.getElementById('wholesale-quotation-form');
    const storeEl = document.getElementById('sup-store-name');
    const personEl = document.getElementById('sup-contact-person');
    const mobileEl = document.getElementById('sup-mobile');
    const gstEl = document.getElementById('sup-gstin');
    const volumeEl = document.getElementById('sup-volume');
    const talukEl = document.getElementById('sup-taluk');
    const errBanner = document.getElementById('form-error-banner');
    const errText = document.getElementById('form-error-text');
    const successBanner = document.getElementById('form-success-banner');
    const successText = document.getElementById('form-success-text');

    if (errBanner) { errBanner.classList.add('hidden'); errBanner.classList.remove('flex'); }
    if (successBanner) { successBanner.classList.add('hidden'); successBanner.classList.remove('flex'); }

    const store = storeEl ? storeEl.value.trim() : '';
    const person = personEl ? personEl.value.trim() : '';
    const mobile = mobileEl ? mobileEl.value.trim() : '';
    const digits = mobile.replace(/\\D/g, '');
    if (store.length < 2 || person.length < 2 || digits.length !== 10) {
      if (errText) errText.textContent = 'Please enter your store name, contact person, and a valid 10-digit phone number.';
      if (errBanner) { errBanner.classList.remove('hidden'); errBanner.classList.add('flex'); }
      return;
    }

    const brandsList = selectedBrands.size ? Array.from(selectedBrands).join(', ') : 'General Assortment';
    const volumeLabel = volumeEl && volumeEl.selectedIndex >= 0 ? volumeEl.options[volumeEl.selectedIndex].text : '';
    const talukLabel = talukEl && talukEl.selectedIndex >= 0 ? talukEl.options[talukEl.selectedIndex].text : '';
    const gstNote = gstEl && gstEl.value.trim() ? ' | GST/Lic: ' + gstEl.value.trim() : '';
    const submitBtn = form ? form.querySelector('button[type="submit"]') : null;
    if (submitBtn) submitBtn.disabled = true;

    fetch('/api/enquiries', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        name: store + ' (' + person + ')',
        contact: mobile,
        department: 'suppliers',
        message: 'Brands: ' + brandsList + ' | Volume: ' + volumeLabel + ' | Taluk: ' + talukLabel + gstNote
      })
    })
      .then(async (res) => {
        const data = await res.json().catch(() => null);
        if (!res.ok || !data || !data.ok) throw new Error((data && data.error) || 'Submission error');
        if (successText) {
          successText.textContent = 'Quotation ' + data.id + ' routed to the Sirsi Central Depot Desk. Our B2B representative will call you shortly.';
        }
        if (successBanner) { successBanner.classList.remove('hidden'); successBanner.classList.add('flex'); }
        if (form) form.reset();
        selectedBrands.clear();
        document.querySelectorAll('#brand-selector-chips .brand-tag').forEach(chip => {
          chip.classList.remove('selected');
          chip.innerText = chip.innerText.replace('✓ ', '+ ');
        });
        if (counterElement) counterElement.innerText = '0 selected';
      })
      .catch((err) => {
        if (errText) errText.textContent = 'Unable to log quotation (' + (err && err.message ? err.message : 'server unavailable') + '). Please call +91 94812 77889.';
        if (errBanner) { errBanner.classList.remove('hidden'); errBanner.classList.add('flex'); }
      })
      .finally(() => {
        if (submitBtn) submitBtn.disabled = false;
      });
  }`
  );

  return html;
}

function enhanceStoresPage(html) {
  // Attach page-specific stylesheet strictly to stores.html
  if (!html.includes('assets/css/stores.css')) {
    html = html.replace(
      '<link rel="stylesheet" href="assets/css/kadamba-theme.css">',
      '<link rel="stylesheet" href="assets/css/kadamba-theme.css">\n  <link rel="stylesheet" href="assets/css/stores.css">'
    );
  }

  const storesList = [
    {
      id: 'flagship-hub',
      type: 'flagship retail',
      badge: 'Town Center Flagship',
      status: 'Open Now',
      region: 'College Road • Flagship Complex',
      name: 'Sirsi Central Supermarket & Co-op Complex',
      desc: 'ISO 9001:2015 Malenadu Hub housing 11,000+ groceries across an 8,000 sq.ft central air-conditioned complex.',
      address: 'College Road, Kasturba Nagar, Sirsi, Karnataka 581401 (Opposite Govt. Arts & Science College)',
      hours: '8:00 AM – 9:30 PM (Monday – Sunday)',
      contactText: '08384 - 222333 / +91 94812 34567 (Sri R. G. Bhat)',
      telHref: 'tel:+919481234567',
      facilities: ['8,000 Sq.Ft Central A/C', '40+ Vehicles Parking', 'Barrier-Free Access', 'Live Santhe & Co-op Desk'],
      mapUrl: 'https://maps.google.com/?q=College+Road+Kasturba+Nagar+Sirsi+Karnataka+581401',
      image: PHOTOS.supermarketAisles,
      alt: 'Sirsi Central Supermarket College Road flagship store interior aisles'
    },
    {
      id: 'kasturba-express',
      type: 'retail',
      badge: 'Quick Run • Express',
      status: 'Open till 10 PM',
      region: 'Sirsi Town Core',
      name: 'Kasturba Nagar Express Mart',
      desc: 'Tailored for express purchases: fresh A2 pouch milk, artisanal bakery snacks, instant spice packs, and evening santhe greens.',
      address: 'Near City Bus Stand, Kasturba Road, Sirsi, Karnataka',
      hours: '7:30 AM – 10:00 PM (Daily)',
      contactText: '08384 - 222333 • Ext. 201 (Smt. Pushpa Hegde)',
      telHref: 'tel:08384222333',
      facilities: ['Two-Wheeler Drop Bay', 'Fresh A2 Milk & Bakery', 'Evening Greens Counter', 'Express Billing'],
      mapUrl: 'https://maps.google.com/?q=City+Bus+Stand+Sirsi+Karnataka',
      image: PHOTOS.dairyMilk,
      alt: 'Kasturba Nagar Express Mart dairy and quick essentials counter in Sirsi'
    },
    {
      id: 'hubballi-coop-hub',
      type: 'wholesale',
      badge: 'Wholesale & Agro-Inputs',
      status: 'Bulk Yard',
      region: 'Sirsi Bypass Node',
      name: 'Hubballi Road Co-op Hub',
      desc: 'Large-bag provision distribution, farmer bio-fertilizers, arecanut harvesting supplies, and bulk wedding grocery bookings.',
      address: 'APMC Market Gate 3, NH-52 Bypass, Sirsi, Karnataka',
      hours: '8:30 AM – 7:30 PM (Sun Half-Day)',
      contactText: '08384 - 222333 • Ext. 304 (Sri M. N. Shastri)',
      telHref: 'tel:08384222333',
      facilities: ['Truck Loading Bay', 'Wholesale Provisions', 'Bio-Fertilizers & Agro-Inputs', 'Bulk Wedding Dispatch'],
      mapUrl: 'https://maps.google.com/?q=APMC+Market+Sirsi+Karnataka',
      image: PHOTOS.warehouse,
      alt: 'Hubballi Road Co-op Hub wholesale grain yard and logistics bay in Sirsi'
    },
    {
      id: 'yellapur-santhe',
      type: 'wholesale',
      badge: 'Farmer Intake & Fresh Depot',
      status: 'Early 7:00 AM Open',
      region: 'North Valley Corridor',
      name: 'Yellapur Road Farmer Santhe Point',
      desc: 'The heartbeat of our supply chain. Local growers deliver fresh daily harvests, wild forest honey, raw turmeric, and fresh ginger directly.',
      address: 'Kalkunji Cross, Yellapur Highway, Sirsi, Karnataka',
      hours: '7:00 AM – 6:30 PM (Daily)',
      contactText: '08384 - 222333 • Ext. 402 (Sri K. V. Joshi)',
      telHref: 'tel:08384222333',
      facilities: ['Direct Weighbridge On-site', 'Dawn Harvest Intake', 'Wild Honey & Raw Spices', 'Farmer Spot Settlement'],
      mapUrl: 'https://maps.google.com/?q=Kalkunji+Sirsi+Karnataka',
      image: PHOTOS.freshProduce,
      alt: 'Yellapur Road Farmer Santhe Point fresh morning harvest intake depot'
    }
  ];

  const storeCardsHtml = storesList.map((st) => {
    const facilitiesHtml = st.facilities.map((f) =>
      `<span class="px-2 py-0.5 rounded bg-white border border-[#204C3B]/15 text-[#204C3B] text-[11px] font-medium">${f}</span>`
    ).join('');
    return `
    <article class="store-loc-card str-card-hover h-full rounded-lg bg-white border border-[#204C3B]/15 shadow-sm overflow-hidden flex flex-col justify-between" data-store-types="${st.type}">
      <div>
        <div class="relative w-full aspect-[4/3] bg-[#F7F5ED] overflow-hidden border-b border-[#204C3B]/10">
          <img class="w-full h-full object-cover object-center" src="${st.image}" alt="${st.alt}"/>
          <span class="absolute top-3 left-3 px-2.5 py-0.5 rounded bg-[#F7F5ED]/95 text-[#193C30] border border-[#B89A5E]/60 text-[11px] font-semibold shadow-sm">${st.badge}</span>
          <span class="absolute bottom-3 right-3 px-2.5 py-0.5 rounded bg-[#193C30] text-[#E3CFA1] border border-[#B89A5E]/50 text-[11px] font-semibold shadow-sm">${st.status}</span>
        </div>
        <div class="p-5 flex flex-col gap-3">
          <div>
            <span class="text-[11px] font-semibold uppercase tracking-[0.1em] text-[#204C3B]">${st.region}</span>
            <h3 class="str-serif text-[20px] font-semibold text-[#193C30] leading-snug mt-0.5">${st.name}</h3>
            <p class="text-[13px] text-[#45524A] leading-relaxed mt-1.5 min-h-[2.45rem]">${st.desc}</p>
          </div>
          <div class="p-3.5 rounded-md bg-[#F7F5ED] border border-[#204C3B]/10 flex flex-col gap-2 text-[13px]">
            <div class="flex items-start gap-2">
              <span class="material-symbols-outlined text-[#B89A5E] text-[18px] mt-0.5 shrink-0">location_on</span>
              <span class="text-[#303D35] leading-snug">${st.address}</span>
            </div>
            <div class="flex items-center gap-2 pt-1.5 border-t border-[#EEEBDD]">
              <span class="material-symbols-outlined text-[#204C3B] text-[18px] shrink-0">schedule</span>
              <span class="font-semibold text-[#193C30]">${st.hours}</span>
            </div>
            <div class="flex items-start gap-2 pt-1.5 border-t border-[#EEEBDD]">
              <span class="material-symbols-outlined text-[#B89A5E] text-[18px] mt-0.5 shrink-0">call</span>
              <a href="${st.telHref}" class="font-medium text-[#193C30] hover:underline leading-snug">${st.contactText}</a>
            </div>
          </div>
          <div class="flex flex-wrap gap-1.5 pt-0.5">
            ${facilitiesHtml}
          </div>
        </div>
      </div>
      <div class="px-5 pb-5 pt-1 grid grid-cols-2 gap-2.5">
        <a href="${st.mapUrl}" target="_blank" rel="noopener noreferrer" class="py-2.5 px-3 rounded-md bg-[#193C30] hover:bg-[#204C3B] text-white text-[12px] font-semibold transition-colors flex items-center justify-center gap-1.5 shadow-sm">
          <span class="material-symbols-outlined text-[16px] text-[#B89A5E]">turn_right</span>
          <span>Get Directions</span>
        </a>
        <a href="${st.telHref}" class="py-2.5 px-3 rounded-md bg-[#EEEBDD] hover:bg-[#E2DEC9] text-[#193C30] border border-[#204C3B]/15 text-[12px] font-semibold transition-colors flex items-center justify-center gap-1.5">
          <span class="material-symbols-outlined text-[16px] text-[#204C3B]">call</span>
          <span>Call Store</span>
        </a>
      </div>
    </article>`;
  }).join('');

  const storeGalleryItems = [
    {
      title: 'Spacious A/C Grocery Aisles',
      sub: 'College Road Flagship Complex',
      desc: 'Wide tiled corridors with organized food, staples, and household shelves.',
      image: PHOTOS.supermarketAisles,
      alt: 'Wide organized grocery aisles inside Kadamba Flagship Supermart'
    },
    {
      title: 'Express Checkout Counters',
      sub: 'Multi-Bank UPI & Co-op Billing',
      desc: 'Swift laser scanning and dedicated senior citizen priority counter.',
      image: PHOTOS.checkoutService,
      alt: 'Organized Kadamba Supermart billing and express checkout desk'
    },
    {
      title: 'Malenadu Spices Counter',
      sub: 'Fresh Stone-Pulverized Spices',
      desc: 'Whole black pepper, Byadagi chillies, cardamom, and spice grinding.',
      image: PHOTOS.spices,
      alt: 'Whole Malenadu spices and dry masala counter display'
    },
    {
      title: 'Fresh Bakery & Express Dairy',
      sub: 'Kasturba Nagar & Town Hubs',
      desc: 'Daily oven-baked snacks alongside chilled dairy and pantry staples.',
      image: PHOTOS.bakeryCookies,
      alt: 'Bakery biscuits and daily snacks display counter'
    }
  ];

  const galleryCardsHtml = storeGalleryItems.map((g) => `
    <figure class="str-gallery-card h-full rounded-lg bg-white border border-[#204C3B]/15 overflow-hidden shadow-sm flex flex-col">
      <div class="relative w-full aspect-[4/3] bg-[#F7F5ED] overflow-hidden border-b border-[#204C3B]/10 shrink-0">
        <img class="w-full h-full object-cover object-center" src="${g.image}" alt="${g.alt}"/>
      </div>
      <figcaption class="p-4 flex flex-col gap-1 flex-1">
        <span class="text-[10px] font-semibold uppercase tracking-[0.1em] text-[#B89A5E]">${g.sub}</span>
        <h3 class="str-serif text-[17px] font-semibold text-[#193C30] leading-snug">${g.title}</h3>
        <p class="text-[12px] text-[#45524A] leading-relaxed mt-0.5">${g.desc}</p>
      </figcaption>
    </figure>`).join('');

  const redesignedStoresMain = `<div class="str-page-root flex flex-col w-full gap-10 lg:gap-12">
<!-- SECTION 1: STORE LOCATOR HERO -->
<section id="stores-hero" class="relative w-full rounded-lg overflow-hidden bg-[#193C30] border border-[#204C3B]/20 border-t-[3px] border-t-[#B89A5E] shadow-md">
  <div class="grid grid-cols-1 lg:grid-cols-12 min-h-[420px]">
    <!-- Editorial Copy & Find a Store CTA -->
    <div class="lg:col-span-7 p-6 sm:p-8 lg:p-12 flex flex-col justify-between gap-6 bg-[#193C30] text-[#F7F5ED] relative z-10">
      <div class="flex flex-col gap-4">
        <div class="flex flex-wrap items-center gap-2.5">
          <span class="px-3 py-1 rounded bg-[#204C3B] border border-[#B89A5E]/60 text-[#E3CFA1] text-[11px] font-semibold uppercase tracking-[0.08em] inline-flex items-center gap-1.5">
            <span class="material-symbols-outlined text-[15px]">storefront</span> 4 Locations Across Sirsi
          </span>
          <span class="px-3 py-1 rounded bg-white/10 border border-white/20 text-[#F7F5ED] text-[11px] font-medium tracking-wide">
            Malnad Cooperative Network
          </span>
        </div>

        <h1 class="str-serif text-[28px] sm:text-[36px] lg:text-[42px] font-semibold text-white leading-[1.18] tracking-tight">
          Visit Our Neighborhood Stores Across Malenadu
        </h1>

        <p class="text-[16px] leading-[1.65] text-[#DCE4DF] max-w-2xl">
          Experience fresh farm produce, spacious air-conditioned aisles, dedicated spice counters, and warm local hospitality rooted in Sirsi.
        </p>

        <div class="flex flex-wrap items-center gap-3 pt-1">
          <a href="#store-locator" class="px-5 py-2.5 rounded-md bg-[#B89A5E] hover:bg-[#CAAE74] text-[#193C30] text-[13px] font-semibold transition-colors inline-flex items-center gap-2 shadow-sm">
            <span class="material-symbols-outlined text-[18px]">location_searching</span>
            <span>Find a Store</span>
          </a>
          <a href="#flagship" class="px-5 py-2.5 rounded-md bg-[#204C3B] hover:bg-[#2A624C] text-white border border-white/20 text-[13px] font-semibold transition-colors inline-flex items-center gap-1.5">
            <span>Sirsi Flagship Hub</span>
            <span class="material-symbols-outlined text-[16px]">arrow_downward</span>
          </a>
        </div>
      </div>

      <!-- Status Bar -->
      <div class="pt-4 border-t border-white/15 flex flex-wrap items-center justify-between gap-3 text-[13px]">
        <div class="flex items-center gap-2">
          <span class="w-2.5 h-2.5 rounded-full bg-[#B89A5E] shrink-0"></span>
          <span class="font-semibold text-white">All 4 Uttara Kannada Depots Open Today</span>
        </div>
        <span class="text-[#DCE4DF] text-[12px]">College Road closing at 9:30 PM • Morning Santhes active</span>
      </div>
    </div>

    <!-- Realistic Retail Supermarket Photography -->
    <div class="lg:col-span-5 relative min-h-[260px] lg:min-h-full bg-[#204C3B] border-t lg:border-t-0 lg:border-l border-[#B89A5E]/30">
      <img class="w-full h-full object-cover object-center" src="${PHOTOS.supermarketHero}" alt="Kadamba Group neighborhood retail store aisles and stocked grocery shelves in Sirsi"/>
      <div class="absolute inset-0 bg-gradient-to-t from-[#193C30]/80 via-[#193C30]/15 to-transparent"></div>
      <div class="absolute bottom-5 left-5 right-5 p-3.5 rounded-md bg-white/95 backdrop-blur-sm border border-[#B89A5E]/60 shadow-md flex items-center justify-between gap-3 text-[#303D35]">
        <div>
          <span class="text-[10px] font-semibold uppercase tracking-wider text-[#204C3B] block">Retail Network</span>
          <span class="text-[14px] font-bold text-[#193C30]">College Rd • Bus Stand • APMC • Yellapur Rd</span>
        </div>
        <a href="#delivery-zone" class="px-3 py-1.5 rounded bg-[#193C30] text-[#E3CFA1] text-[11px] font-semibold whitespace-nowrap">90-Min Drop</a>
      </div>
    </div>
  </div>
</section>

<!-- SECTION 2: INTERACTIVE STORE LOCATOR & ALL 4 STORE LOCATION CARDS -->
<section id="store-locator" class="w-full flex flex-col gap-6 scroll-mt-36">
  <div class="flex flex-col lg:flex-row lg:items-end justify-between gap-4">
    <div class="flex flex-col gap-1.5">
      <div class="flex items-center gap-2 text-[#204C3B] text-[11px] font-semibold uppercase tracking-[0.14em]">
        <span class="w-5 h-[2px] bg-[#B89A5E]"></span>
        <span>Official Store Locator</span>
      </div>
      <h2 class="str-serif text-[26px] sm:text-[32px] font-semibold text-[#193C30] tracking-tight">
        Our 4 Sirsi Stores &amp; Co-op Depots
      </h2>
      <p class="text-[14px] text-[#45524A]">
        Search by street, landmark, store facility, or browse by retail vs. agricultural wholesale format.
      </p>
    </div>
    <span id="store-count-label" class="text-[13px] font-semibold text-[#204C3B]">Showing 4 of 4 locations</span>
  </div>

  <!-- Search & Quick Filter Bar -->
  <div class="bg-white border border-[#204C3B]/15 rounded-lg p-3.5 sm:p-4 shadow-sm flex flex-col lg:flex-row lg:items-center justify-between gap-3.5">
    <div class="flex-1 flex items-center bg-[#F7F5ED] border border-[#204C3B]/15 rounded-md px-3 focus-within:border-[#193C30] transition-colors">
      <span class="material-symbols-outlined text-[#204C3B] text-[20px] mr-2 shrink-0">search</span>
      <input id="store-search-input" type="text" autocomplete="off" aria-label="Search store locations by street, area, or facility" placeholder="Search by area, road, landmark, or facility (e.g. College Road, APMC, parking, weighbridge)..." class="w-full py-2 bg-transparent text-[13px] text-[#303D35] focus:outline-none placeholder:text-[#55625B]/75"/>
      <button id="store-search-clear" type="button" aria-label="Clear location search" class="hidden w-7 h-7 rounded text-[#55625B] hover:text-[#193C30] flex items-center justify-center shrink-0">
        <span class="material-symbols-outlined text-[17px]">close</span>
      </button>
    </div>
    <div class="flex flex-wrap items-center gap-2 shrink-0" role="tablist" aria-label="Store Type Filter">
      <button type="button" class="store-filter-btn active px-3.5 py-2 rounded-md border text-[12px] font-semibold transition-all" data-store-filter="all">
        All Locations (4)
      </button>
      <button type="button" class="store-filter-btn px-3.5 py-2 rounded-md border text-[12px] font-semibold transition-all" data-store-filter="retail">
        Retail &amp; Express (2)
      </button>
      <button type="button" class="store-filter-btn px-3.5 py-2 rounded-md border text-[12px] font-semibold transition-all" data-store-filter="wholesale">
        Wholesale &amp; Agro Depots (2)
      </button>
    </div>
  </div>

  <!-- Uniform 2x2 Store Location Cards Grid -->
  <div id="stores-locator-grid" class="grid grid-cols-1 md:grid-cols-2 gap-6 items-stretch">
    ${storeCardsHtml}
    <div id="store-empty-state" class="hidden col-span-full p-8 rounded-lg bg-[#F7F5ED] border border-[#204C3B]/15 text-center flex flex-col items-center gap-3">
      <span class="material-symbols-outlined text-[34px] text-[#193C30]">location_off</span>
      <h3 class="str-serif text-[19px] font-semibold text-[#193C30]">No matching store location found</h3>
      <p class="text-[13px] text-[#45524A]">Try searching for Sirsi, Kasturba Road, Hubballi Road, Yellapur Highway, or view all 4 locations.</p>
      <button type="button" id="store-reset-btn" class="px-4 py-2 rounded-md bg-[#193C30] text-white text-[13px] font-semibold hover:bg-[#204C3B] transition-colors">
        Show All 4 Locations
      </button>
    </div>
  </div>
</section>

<!-- SECTION 3: FLAGSHIP SUPERMARKET SPOTLIGHT & LIVE MAP -->
<section id="flagship" class="w-full rounded-lg bg-[#EEEBDD] border border-[#204C3B]/15 p-6 sm:p-8 lg:p-10 shadow-sm flex flex-col gap-6 scroll-mt-36">
  <div class="flex flex-col md:flex-row md:items-end justify-between gap-3">
    <div>
      <div class="flex items-center gap-2 text-[#204C3B] text-[11px] font-semibold uppercase tracking-[0.14em]">
        <span class="w-5 h-[2px] bg-[#B89A5E]"></span>
        <span>Town Center Flagship</span>
      </div>
      <h2 class="str-serif text-[26px] sm:text-[32px] font-semibold text-[#193C30] tracking-tight mt-1">
        Sirsi Central Supermarket &amp; Co-op Complex
      </h2>
    </div>
    <span class="inline-flex items-center gap-1.5 self-start md:self-auto px-3 py-1 rounded bg-white border border-[#B89A5E]/60 text-[#193C30] text-[12px] font-semibold">
      <span class="material-symbols-outlined text-[16px] text-[#B89A5E]">verified</span> ISO 9001:2015 Malenadu Hub
    </span>
  </div>

  <div class="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
    <!-- Map & Facilities Left Column (7 cols) -->
    <div class="lg:col-span-7 flex flex-col gap-4">
      <div class="rounded-lg overflow-hidden border border-[#204C3B]/15 bg-white shadow-sm flex flex-col">
        <div class="h-64 sm:h-72 lg:h-[300px] w-full">
          <iframe title="Kadamba Supermart Sirsi Location Map" loading="lazy" class="w-full h-full border-0" src="https://www.openstreetmap.org/export/embed.html?bbox=74.8254%2C14.6115%2C74.8454%2C14.6275&amp;layer=mapnik&amp;marker=14.6195%2C74.8354"></iframe>
        </div>
        <div class="px-4 py-2.5 bg-white border-t border-[#204C3B]/12 flex flex-wrap items-center justify-between gap-2 text-[12px]">
          <span class="font-semibold text-[#193C30] flex items-center gap-1.5">
            <span class="material-symbols-outlined text-[16px] text-[#B89A5E]">pin_drop</span> GPS: 14.6195° N, 74.8354° E
          </span>
          <span class="px-2.5 py-0.5 rounded bg-[#193C30] text-[#F7F5ED] font-medium flex items-center gap-1.5">
            <span>Footfall:</span>
            <strong class="text-[#E3CFA1]">2,400+ Daily Visitors</strong>
          </span>
        </div>
      </div>

      <!-- Flagship Amenities Row -->
      <div class="grid grid-cols-1 sm:grid-cols-3 gap-3.5 items-stretch">
        <div class="p-4 rounded-lg bg-white border border-[#204C3B]/12 flex flex-col gap-1.5 shadow-sm">
          <div class="w-9 h-9 rounded-md bg-[#193C30] text-[#B89A5E] flex items-center justify-center">
            <span class="material-symbols-outlined text-[20px]">accessible</span>
          </div>
          <span class="text-[14px] font-semibold text-[#193C30] mt-1">Barrier-Free</span>
          <span class="text-[12px] text-[#45524A] leading-relaxed">Step-free ramp entry and wide elevator aisles</span>
        </div>
        <div class="p-4 rounded-lg bg-white border border-[#204C3B]/12 flex flex-col gap-1.5 shadow-sm">
          <div class="w-9 h-9 rounded-md bg-[#193C30] text-[#B89A5E] flex items-center justify-center">
            <span class="material-symbols-outlined text-[20px]">nutrition</span>
          </div>
          <span class="text-[14px] font-semibold text-[#193C30] mt-1">Live Santhe Stalls</span>
          <span class="text-[12px] text-[#45524A] leading-relaxed">Direct grower farm arrivals unpacked by 8:30 AM</span>
        </div>
        <div class="p-4 rounded-lg bg-white border border-[#204C3B]/12 flex flex-col gap-1.5 shadow-sm">
          <div class="w-9 h-9 rounded-md bg-[#193C30] text-[#B89A5E] flex items-center justify-center">
            <span class="material-symbols-outlined text-[20px]">account_balance</span>
          </div>
          <span class="text-[14px] font-semibold text-[#193C30] mt-1">Co-op Desk</span>
          <span class="text-[12px] text-[#45524A] leading-relaxed">Member dividend ledger and spot passbook updates</span>
        </div>
      </div>
    </div>

    <!-- Flagship Superintendent & Details Card (5 cols) -->
    <div class="lg:col-span-5 bg-white border border-[#204C3B]/15 rounded-lg p-6 shadow-sm flex flex-col justify-between gap-5">
      <div class="flex flex-col gap-4">
        <div class="flex items-start justify-between gap-3 pb-3 border-b border-[#EEEBDD]">
          <div>
            <span class="text-[11px] font-semibold uppercase tracking-wider text-[#204C3B]">Flagship Address</span>
            <h3 class="str-serif text-[22px] font-semibold text-[#193C30] mt-0.5">College Road Hub</h3>
            <p class="text-[14px] text-[#303D35] mt-1">College Road, Kasturba Nagar, Sirsi, Karnataka 581401</p>
            <span class="text-[12px] text-[#55625B] mt-0.5 block">Landmark: Opposite Government Arts &amp; Science College</span>
          </div>
          <div class="w-11 h-11 rounded-md bg-[#F7F5ED] border border-[#B89A5E]/50 flex items-center justify-center text-[#193C30] shrink-0">
            <span class="material-symbols-outlined text-[22px]">directions_walk</span>
          </div>
        </div>

        <div class="p-3.5 rounded-md bg-[#F7F5ED] border border-[#204C3B]/12 flex items-center justify-between gap-3">
          <div class="flex items-center gap-3">
            <span class="material-symbols-outlined text-[#204C3B] text-[22px]">schedule</span>
            <div>
              <span class="text-[12px] font-semibold text-[#303D35] block">Monday – Sunday (All 7 Days)</span>
              <span class="text-[15px] font-bold text-[#193C30] tabular-nums">8:00 AM – 9:30 PM</span>
            </div>
          </div>
          <span class="px-2.5 py-1 rounded bg-[#193C30] text-[#E3CFA1] text-[11px] font-semibold shrink-0">Open Now</span>
        </div>

        <div class="p-3.5 rounded-md bg-[#193C30] text-[#F7F5ED] flex items-center justify-between gap-3">
          <div class="flex items-center gap-3">
            <div class="w-10 h-10 rounded-md bg-[#204C3B] border border-[#B89A5E]/60 text-[#E3CFA1] flex items-center justify-center font-semibold text-[14px] shrink-0">
              RB
            </div>
            <div>
              <span class="text-[10px] uppercase tracking-wider text-[#E3CFA1] block">Store Superintendent</span>
              <span class="text-[14px] font-semibold text-white">Sri R. G. Bhat</span>
            </div>
          </div>
          <div class="text-right">
            <span class="text-[10px] text-[#DCE4DF] block">Direct Assistance</span>
            <a class="text-[13px] font-semibold text-[#E3CFA1] hover:underline whitespace-nowrap" href="tel:+919481234567">+91 94812 34567</a>
          </div>
        </div>
      </div>

      <div class="grid grid-cols-2 gap-3 pt-1">
        <a class="py-2.5 px-3 rounded-md bg-[#193C30] hover:bg-[#204C3B] text-white text-[13px] font-semibold transition-colors flex items-center justify-center gap-1.5 shadow-sm" href="https://maps.google.com/?q=College+Road+Kasturba+Nagar+Sirsi+Karnataka+581401" target="_blank" rel="noopener noreferrer">
          <span class="material-symbols-outlined text-[17px] text-[#B89A5E]">turn_right</span>
          <span>Get Directions</span>
        </a>
        <a class="py-2.5 px-3 rounded-md bg-[#F7F5ED] hover:bg-[#EEEBDD] text-[#193C30] border border-[#204C3B]/20 text-[13px] font-semibold transition-colors flex items-center justify-center gap-1.5" href="tel:08384222333">
          <span class="material-symbols-outlined text-[17px] text-[#204C3B]">call</span>
          <span>Call Store Desk</span>
        </a>
      </div>
    </div>
  </div>
</section>

<!-- SECTION 4: STORE PHOTOGRAPHY GALLERY -->
<section id="store-gallery" class="w-full flex flex-col gap-5 scroll-mt-36">
  <div class="flex flex-col sm:flex-row sm:items-end justify-between gap-2">
    <div>
      <div class="flex items-center gap-2 text-[#204C3B] text-[11px] font-semibold uppercase tracking-[0.14em]">
        <span class="w-5 h-[2px] bg-[#B89A5E]"></span>
        <span>Store Environment</span>
      </div>
      <h2 class="str-serif text-[26px] sm:text-[30px] font-semibold text-[#193C30] mt-1">
        Inside Our Sirsi Retail Floors
      </h2>
    </div>
    <p class="text-[13px] text-[#55625B]">Clean, accessible aisles engineered for family grocery shopping.</p>
  </div>
  <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 items-stretch">
    ${galleryCardsHtml}
  </div>
</section>

<!-- SECTION 5: WHATSAPP INSTANT DELIVERY RADIUS BANNER -->
<section id="delivery-zone" class="w-full rounded-lg bg-[#193C30] text-[#F7F5ED] border border-[#204C3B] p-6 sm:p-8 lg:p-10 shadow-sm scroll-mt-36">
  <div class="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
    <div class="lg:col-span-7 flex flex-col gap-4">
      <div class="flex items-center gap-2 text-[#E3CFA1] text-[11px] font-semibold uppercase tracking-[0.14em]">
        <span class="w-5 h-[2px] bg-[#B89A5E]"></span>
        <span>Santhe Express Dispatch</span>
      </div>
      <h2 class="str-serif text-[26px] sm:text-[32px] font-semibold text-white leading-snug">
        Can't Visit in Person? <span class="text-[#E3CFA1]">90-Minute Doorstep Delivery</span> in Sirsi.
      </h2>
      <p class="text-[15px] text-[#DCE4DF] leading-relaxed max-w-2xl">
        We deliver straight from our air-conditioned aisles across the entire <strong class="text-white">8 km Sirsi municipal radius</strong>. Send a photo of your handwritten grocery list or message item names directly on WhatsApp.
      </p>

      <div class="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-1">
        <div class="p-3.5 rounded-md bg-[#204C3B] border border-[#B89A5E]/35 flex items-start gap-2.5">
          <span class="material-symbols-outlined text-[#B89A5E] text-[20px] shrink-0">timer</span>
          <div>
            <span class="text-[14px] font-bold text-white block">90 Mins</span>
            <span class="text-[12px] text-[#DCE4DF]">Avg doorstep drop</span>
          </div>
        </div>
        <div class="p-3.5 rounded-md bg-[#204C3B] border border-[#B89A5E]/35 flex items-start gap-2.5">
          <span class="material-symbols-outlined text-[#B89A5E] text-[20px] shrink-0">local_shipping</span>
          <div>
            <span class="text-[14px] font-bold text-white block">Free Drop</span>
            <span class="text-[12px] text-[#DCE4DF]">On orders over ₹500</span>
          </div>
        </div>
        <div class="p-3.5 rounded-md bg-[#204C3B] border border-[#B89A5E]/35 flex items-start gap-2.5">
          <span class="material-symbols-outlined text-[#B89A5E] text-[20px] shrink-0">verified</span>
          <div>
            <span class="text-[14px] font-bold text-white block">Santhe Quality</span>
            <span class="text-[12px] text-[#DCE4DF]">Handpicked fresh greens</span>
          </div>
        </div>
      </div>
    </div>

    <div class="lg:col-span-5 bg-white text-[#303D35] p-6 rounded-lg border border-[#B89A5E]/60 shadow-md flex flex-col gap-4">
      <div class="flex items-center gap-3">
        <div class="w-11 h-11 rounded-md bg-[#193C30] text-[#B89A5E] flex items-center justify-center shrink-0">
          <span class="material-symbols-outlined text-[24px]">chat</span>
        </div>
        <div>
          <span class="str-serif text-[18px] font-semibold text-[#193C30] block">Sirsi Santhe WhatsApp Desk</span>
          <span class="text-[12px] font-semibold text-[#204C3B]">Active Now • Replies within 2 mins</span>
        </div>
      </div>
      <div class="p-3.5 rounded-md bg-[#F7F5ED] border border-[#204C3B]/10 text-[12px] flex flex-col gap-1.5">
        <div class="flex items-start justify-between gap-2">
          <span class="text-[#55625B] shrink-0">Coverage Radius:</span>
          <span class="font-semibold text-[#193C30] text-right">Kasturba Nagar to Marikamba Circle &amp; Rayarpete</span>
        </div>
        <div class="flex items-start justify-between gap-2 pt-1 border-t border-[#EEEBDD]">
          <span class="text-[#55625B] shrink-0">Payment Modes:</span>
          <span class="font-semibold text-[#193C30] text-right">GPay, PhonePe, Co-op Card, Cash on Delivery</span>
        </div>
      </div>
      <a class="w-full py-3 px-4 rounded-md bg-[#193C30] hover:bg-[#204C3B] text-white text-[13px] font-semibold transition-colors flex items-center justify-center gap-2 shadow-sm" href="https://wa.me/918384222333?text=Namaskara%20Kadamba,%20I%20would%20like%20to%20place%20a%20home%20delivery%20order." target="_blank" rel="noopener noreferrer">
        <span class="material-symbols-outlined text-[18px] text-[#B89A5E]">send</span>
        <span>Send Grocery List (+91 8384 222333)</span>
      </a>
      <span class="text-[11px] text-[#55625B] text-center block">
        Service available between 8:30 AM – 8:00 PM everyday
      </span>
    </div>
  </div>
</section>

<!-- SECTION 6: STORE VISIT FAQ & CUSTOMER ASSISTANCE DESK -->
<section id="visitor-faq" class="w-full flex flex-col gap-6 scroll-mt-36">
  <div class="flex flex-col gap-1.5">
    <div class="flex items-center gap-2 text-[#204C3B] text-[11px] font-semibold uppercase tracking-[0.14em]">
      <span class="w-5 h-[2px] bg-[#B89A5E]"></span>
      <span>Visitor Guidelines</span>
    </div>
    <h2 class="str-serif text-[26px] sm:text-[32px] font-semibold text-[#193C30]">
      Store Visit FAQ &amp; Accessibility
    </h2>
  </div>

  <div class="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
    <!-- FAQ Accordion Cards (preserved .faq-card/.faq-toggle hooks) -->
    <div class="lg:col-span-8 flex flex-col gap-3">
      <div class="faq-card p-5 rounded-lg bg-white border border-[#204C3B]/15 shadow-sm flex flex-col gap-2">
        <button type="button" class="faq-toggle w-full text-left flex items-center justify-between gap-3">
          <span class="flex items-center gap-2.5">
            <span class="material-symbols-outlined text-[#204C3B] text-[22px]">local_parking</span>
            <h3 class="text-[15px] font-semibold text-[#193C30]">Is parking available at the College Road Flagship?</h3>
          </span>
          <span class="material-symbols-outlined faq-chevron text-[#55625B] text-[22px] shrink-0">expand_more</span>
        </button>
        <p class="faq-answer text-[14px] text-[#45524A] leading-relaxed pl-8">
          Yes. We offer a dedicated, covered basement and surface parking lot accommodating over 40 cars and 120 two-wheelers. Security marshals are stationed to assist senior citizens and family vehicles during weekend rush hours.
        </p>
      </div>

      <div class="faq-card p-5 rounded-lg bg-white border border-[#204C3B]/15 shadow-sm flex flex-col gap-2">
        <button type="button" class="faq-toggle w-full text-left flex items-center justify-between gap-3">
          <span class="flex items-center gap-2.5">
            <span class="material-symbols-outlined text-[#204C3B] text-[22px]">payments</span>
            <h3 class="text-[15px] font-semibold text-[#193C30]">What payment modes are accepted at the checkout counters?</h3>
          </span>
          <span class="material-symbols-outlined faq-chevron text-[#55625B] text-[22px] shrink-0">expand_more</span>
        </button>
        <p class="faq-answer text-[14px] text-[#45524A] leading-relaxed pl-8">
          All billing counters accept UPI (Google Pay, PhonePe, Paytm), RuPay debit cards, Visa/Mastercard credit cards, Kadamba Co-operative Member Cards (with instant dividend loyalty redemptions), and cash.
        </p>
      </div>

      <div class="faq-card p-5 rounded-lg bg-white border border-[#204C3B]/15 shadow-sm flex flex-col gap-2">
        <button type="button" class="faq-toggle w-full text-left flex items-center justify-between gap-3">
          <span class="flex items-center gap-2.5">
            <span class="material-symbols-outlined text-[#204C3B] text-[22px]">assist_walker</span>
            <h3 class="text-[15px] font-semibold text-[#193C30]">Do you provide senior citizen and mobility assistance?</h3>
          </span>
          <span class="material-symbols-outlined faq-chevron text-[#55625B] text-[22px] shrink-0">expand_more</span>
        </button>
        <p class="faq-answer text-[14px] text-[#45524A] leading-relaxed pl-8">
          Absolutely. Dedicated attendants are stationed right at the entrance to escort elders, hold shopping baskets, or provide sanitized wheelchairs. Priority check-out Counter #1 is permanently reserved for senior shoppers and expectant mothers.
        </p>
      </div>

      <div class="faq-card p-5 rounded-lg bg-white border border-[#204C3B]/15 shadow-sm flex flex-col gap-2">
        <button type="button" class="faq-toggle w-full text-left flex items-center justify-between gap-3">
          <span class="flex items-center gap-2.5">
            <span class="material-symbols-outlined text-[#204C3B] text-[22px]">blender</span>
            <h3 class="text-[15px] font-semibold text-[#193C30]">Can I get whole Malenadu spices custom ground on-site?</h3>
          </span>
          <span class="material-symbols-outlined faq-chevron text-[#55625B] text-[22px] shrink-0">expand_more</span>
        </button>
        <p class="faq-answer text-[14px] text-[#45524A] leading-relaxed pl-8">
          Yes! Our Flagship store houses a traditional stone-pulverizer and cold-mill counter where you can pick whole black pepper, coriander seeds, or dry Byadagi chillies and have them fresh-ground while you finish grocery shopping.
        </p>
      </div>
    </div>

    <!-- Dedicated Support & Feedback Desk Card -->
    <div class="lg:col-span-4 flex flex-col gap-4">
      <div class="p-6 rounded-lg bg-[#EEEBDD] border border-[#204C3B]/15 shadow-sm flex flex-col gap-4">
        <div class="flex items-center gap-3">
          <div class="w-11 h-11 rounded-md bg-[#193C30] text-[#B89A5E] flex items-center justify-center shrink-0">
            <span class="material-symbols-outlined text-[24px]">contact_support</span>
          </div>
          <h3 class="str-serif text-[20px] font-semibold text-[#193C30] leading-snug">Dedicated Support &amp; Feedback Desk</h3>
        </div>
        <p class="text-[13px] text-[#45524A] leading-relaxed">
          Have inquiries about bulk festive orders, cooperative membership shares, or store accessibility? Reach our community desk.
        </p>

        <div class="flex flex-col gap-2.5 text-[13px]">
          <div class="p-3 rounded-md bg-white border border-[#204C3B]/12 flex items-center gap-2.5">
            <span class="material-symbols-outlined text-[#204C3B] text-[19px] shrink-0">call</span>
            <div>
              <span class="text-[10px] uppercase tracking-wider text-[#55625B] font-semibold block">Direct Retail Line</span>
              <a href="tel:08384222333" class="font-bold text-[#193C30] hover:underline">08384 – 222333 / 222334</a>
            </div>
          </div>
          <div class="p-3 rounded-md bg-white border border-[#204C3B]/12 flex items-center gap-2.5">
            <span class="material-symbols-outlined text-[#204C3B] text-[19px] shrink-0">mail</span>
            <div>
              <span class="text-[10px] uppercase tracking-wider text-[#55625B] font-semibold block">Email Relations</span>
              <a href="mailto:stores@kadambagroup.coop" class="font-bold text-[#193C30] hover:underline">stores@kadambagroup.coop</a>
            </div>
          </div>
          <div class="p-3 rounded-md bg-white border border-[#204C3B]/12 flex items-center gap-2.5">
            <span class="material-symbols-outlined text-[#B89A5E] text-[19px] shrink-0">badge</span>
            <div>
              <span class="text-[10px] uppercase tracking-wider text-[#55625B] font-semibold block">Cooperative Grievance Officer</span>
              <span class="font-bold text-[#193C30]">K. S. Narayana Hegde, Board Sec.</span>
            </div>
          </div>
        </div>

        <a class="w-full py-2.5 px-4 rounded-md bg-[#193C30] hover:bg-[#204C3B] text-white text-[13px] font-semibold text-center transition-colors inline-flex items-center justify-center gap-1.5" href="https://maps.google.com/?q=Kadamba+Supermarket+Sirsi" target="_blank" rel="noopener noreferrer">
          <span class="material-symbols-outlined text-[16px] text-[#B89A5E]">map</span>
          <span>Open Store Route Map</span>
        </a>
      </div>

      <div class="p-4 rounded-lg bg-[#193C30] text-[#F7F5ED] border border-[#B89A5E]/50 flex items-start gap-3">
        <span class="material-symbols-outlined text-[24px] text-[#B89A5E] shrink-0 mt-0.5">spa</span>
        <p class="text-[12px] leading-relaxed text-[#DCE4DF]">
          <strong class="text-white">The Kadamba Malenadu Guarantee:</strong> Every vegetable, spice, and cold-pressed oil bottle purchased across our 4 stores is sourced directly from licensed Uttara Kannada family farms.
        </p>
      </div>
    </div>
  </div>
</section>
</div>
<script>
  (function() {
    const searchInput = document.getElementById('store-search-input');
    const clearBtn = document.getElementById('store-search-clear');
    const filterBtns = document.querySelectorAll('.store-filter-btn');
    const storeCards = document.querySelectorAll('.store-loc-card');
    const countLabel = document.getElementById('store-count-label');
    const emptyState = document.getElementById('store-empty-state');
    const resetBtn = document.getElementById('store-reset-btn');
    let activeFilter = 'all';

    function applyStoreFilters() {
      const rawQuery = searchInput ? searchInput.value.trim() : '';
      const query = rawQuery.toLowerCase();
      if (clearBtn) clearBtn.classList.toggle('hidden', rawQuery.length === 0);

      let visible = 0;
      storeCards.forEach((card) => {
        const types = (card.getAttribute('data-store-types') || '').split(' ');
        const text = card.innerText.toLowerCase();
        const matchesType = activeFilter === 'all' || types.includes(activeFilter);
        const matchesQuery = !query || text.includes(query);
        if (matchesType && matchesQuery) {
          card.style.display = 'flex';
          visible++;
        } else {
          card.style.display = 'none';
        }
      });

      if (emptyState) emptyState.classList.toggle('hidden', visible > 0);
      if (countLabel) countLabel.textContent = 'Showing ' + visible + ' of ' + storeCards.length + ' locations';
    }

    filterBtns.forEach((btn) => {
      btn.addEventListener('click', () => {
        activeFilter = btn.getAttribute('data-store-filter') || 'all';
        filterBtns.forEach((b) => b.classList.remove('active'));
        btn.classList.add('active');
        applyStoreFilters();
      });
    });

    if (searchInput) searchInput.addEventListener('input', applyStoreFilters);
    if (clearBtn) {
      clearBtn.addEventListener('click', () => {
        searchInput.value = '';
        searchInput.focus();
        applyStoreFilters();
      });
    }
    if (resetBtn) {
      resetBtn.addEventListener('click', () => {
        if (searchInput) searchInput.value = '';
        activeFilter = 'all';
        filterBtns.forEach((b) => b.classList.toggle('active', b.getAttribute('data-store-filter') === 'all'));
        applyStoreFilters();
      });
    }
  })();
</script>`;

  html = html.replace(
    /<div class="flex flex-col w-full">[\s\S]*?(?=<\/div><\/main>)/,
    redesignedStoresMain
  );

  return html;
}


function enhanceAboutPage(html) {
  // Replace synthetic AI portrait with dignified corporate crest for Chairman's Desk
  html = html.replace(
    /<div class="w-48 h-48 lg:w-56 lg:h-56 rounded-full overflow-hidden shadow-xl bg-surface-container-highest p-1\.5">\s*<img[^>]*>\s*<\/div>/,
    `<div class="w-40 h-40 rounded-lg bg-[#244C3A] border-2 border-[#C5A66A] flex flex-col items-center justify-center text-[#F7F5ED] shadow-sm">
      <span class="font-display-md text-[40px] text-[#C5A66A] leading-none">VH</span>
      <span class="text-[10px] uppercase tracking-[0.2em] text-[#E6E3D5] mt-2">Chairman's Desk</span>
    </div>`
  );
  return html;
}


screens.forEach(s => {
  const srcPath = path.join(stitchDir, s.folder, 'code.html');
  if (fs.existsSync(srcPath)) {
    let rawHtml = fs.readFileSync(srcPath, 'utf8').replace(/\r\n/g, '\n');
    let processed = applyCorporateDesignTokens(rawHtml, s.currentPath, s.title);

    if (s.currentPath === 'home') processed = enhanceHomePage(processed);
    if (s.currentPath === 'supermart') processed = enhanceSupermartPage(processed);
    if (s.currentPath === 'financial-services') processed = enhanceFinancialPage(processed);
    if (s.currentPath === 'suppliers') processed = enhanceSuppliersPage(processed);
    if (s.currentPath === 'stores') processed = enhanceStoresPage(processed);
    if (s.currentPath === 'about-us') processed = enhanceAboutPage(processed);

    const destPath = path.join(projectRoot, s.target);
    fs.writeFileSync(destPath, processed, 'utf8');
    console.log(`Generated: ${s.target} from ${s.folder}/code.html`);
  } else {
    console.error(`Source file not found: ${srcPath}`);
  }
});

// Generate privacy-policy.html cleanly from about-us.html
const aboutUsPath = path.join(projectRoot, 'about-us.html');
if (fs.existsSync(aboutUsPath)) {
  let aboutHtml = fs.readFileSync(aboutUsPath, 'utf8');
  aboutHtml = aboutHtml.replace(/<title>[\s\S]*?<\/title>/, '<title>Privacy Policy & Trust Charter | Kadamba Group</title>');
  aboutHtml = aboutHtml.replace(/<header[\s\S]*?<\/header>/, buildUnifiedHeader('privacy-policy'));

  const privacyMain = `
<main class="w-full kadamba-main bg-surface">
  <div class="max-w-[1360px] mx-auto px-margin md:px-margin-tablet lg:px-margin-desktop py-space-xl">
    <!-- Header Banner -->
    <div class="bg-white rounded-lg p-space-lg md:p-space-xl mb-space-xl border border-[#244C3A]/15 shadow-sm">
      <div class="inline-flex items-center gap-2 px-3 py-1 rounded bg-[#F5EFE0] text-[#5C4A24] border border-[#C5A66A]/45 text-[11px] font-semibold uppercase tracking-wider mb-space-sm">
        <span class="material-symbols-outlined text-[15px]">verified_user</span>
        <span>Cooperative Transparency &amp; Member Rights</span>
      </div>
      <h1 class="font-display-lg text-display-lg text-[#244C3A] tracking-tight">Privacy Policy &amp; Trust Charter</h1>
      <p class="font-body-lg text-body-lg text-[#55625B] mt-space-sm max-w-3xl">
        Kadamba Group Retail Enterprise &amp; Kadamba Souharda Sahakari Niyamita are committed to protecting the privacy, financial confidentiality, and personal information of our cooperative members, retail customers, and farmer partners.
      </p>
      <div class="mt-space-md flex flex-wrap items-center gap-space-lg text-[12px] text-[#55625B]">
        <span><strong>Effective Date:</strong> January 1, 2025</span>
        <span class="text-[#C5A66A]">•</span>
        <span><strong>Reg:</strong> KBL/RCS/044/1998</span>
        <span class="text-[#C5A66A]">•</span>
        <span><strong>Jurisdiction:</strong> Sirsi, Uttara Kannada, Karnataka</span>
      </div>
    </div>

    <!-- Privacy Content Grid -->
    <div class="grid grid-cols-1 lg:grid-cols-12 gap-space-xl">
      <!-- Table of Contents / Quick Jump (4 cols) -->
      <div class="lg:col-span-4 flex flex-col gap-space-md">
        <div class="bg-white p-space-lg rounded-lg shadow-sm border border-[#244C3A]/12 lg:sticky lg:top-40">
          <h3 class="font-headline-sm text-headline-sm text-[#244C3A] mb-space-md pb-2 border-b border-[#C5A66A]/40">Charter Sections</h3>
          <ul class="flex flex-col gap-2.5 text-[13px]">
            <li><a href="#data-collection" class="text-[#244C3A] hover:underline font-semibold flex items-center gap-2"><span class="material-symbols-outlined text-[16px]">database</span> 1. Information We Collect</a></li>
            <li><a href="#retail-usage" class="text-[#55625B] hover:text-[#244C3A] flex items-center gap-2"><span class="material-symbols-outlined text-[16px]">shopping_cart</span> 2. Supermart &amp; WhatsApp Orders</a></li>
            <li><a href="#coop-banking" class="text-[#55625B] hover:text-[#244C3A] flex items-center gap-2"><span class="material-symbols-outlined text-[16px]">account_balance</span> 3. Souharda Financial Secrecy</a></li>
            <li><a href="#farmer-rights" class="text-[#55625B] hover:text-[#244C3A] flex items-center gap-2"><span class="material-symbols-outlined text-[16px]">agriculture</span> 4. Farmer &amp; Member Ledger Protection</a></li>
            <li><a href="#security-measures" class="text-[#55625B] hover:text-[#244C3A] flex items-center gap-2"><span class="material-symbols-outlined text-[16px]">lock</span> 5. Security &amp; Encryption</a></li>
            <li><a href="#grievance" class="text-[#55625B] hover:text-[#244C3A] flex items-center gap-2"><span class="material-symbols-outlined text-[16px]">contact_support</span> 6. Grievance Officer &amp; Contact</a></li>
          </ul>
        </div>
      </div>

      <!-- Main Clauses (8 cols) -->
      <div class="lg:col-span-8 flex flex-col gap-space-lg">
        <!-- Section 1 -->
        <section id="data-collection" class="scroll-mt-40 bg-white p-space-lg md:p-space-xl rounded-lg shadow-sm border border-[#244C3A]/12">
          <div class="flex items-center gap-3 mb-space-md">
            <div class="w-10 h-10 rounded-md bg-[#244C3A] text-[#C5A66A] flex items-center justify-center shrink-0">
              <span class="material-symbols-outlined text-[20px]">database</span>
            </div>
            <h2 class="font-headline-md text-headline-md text-[#244C3A]">1. Information We Collect</h2>
          </div>
          <p class="text-[14px] text-[#55625B] leading-relaxed mb-space-sm">
            Kadamba collects only information necessary to deliver quality retail products, verify cooperative membership, fulfill WhatsApp Santhe Express orders, and administer financial deposit/credit schemes.
          </p>
          <ul class="list-disc pl-space-lg text-[13px] text-[#55625B] space-y-2">
            <li><strong class="text-[#303B35]">Customer Contact Details:</strong> Name, delivery address in Sirsi/Malnad region, phone number for delivery confirmation.</li>
            <li><strong class="text-[#303B35]">Cooperative Membership Records:</strong> Souharda membership ID, share certificates, and statutory KYC documents as mandated by Karnataka Cooperative Societies Act.</li>
            <li><strong class="text-[#303B35]">Transactional Records:</strong> In-store POS purchase records, item lists submitted via WhatsApp Santhe Express, and deposit receipt histories.</li>
          </ul>
        </section>

        <!-- Section 2 -->
        <section id="retail-usage" class="scroll-mt-40 bg-white p-space-lg md:p-space-xl rounded-lg shadow-sm border border-[#244C3A]/12">
          <div class="flex items-center gap-3 mb-space-md">
            <div class="w-10 h-10 rounded-md bg-[#EAF0EC] text-[#244C3A] flex items-center justify-center shrink-0">
              <span class="material-symbols-outlined text-[20px]">shopping_cart</span>
            </div>
            <h2 class="font-headline-md text-headline-md text-[#244C3A]">2. Supermart &amp; WhatsApp Express Orders</h2>
          </div>
          <p class="text-[14px] text-[#55625B] leading-relaxed">
            When ordering through our WhatsApp helpline (08384 - 222333) or in-store counters, your order list and delivery location are used exclusively to pick, pack, and dispatch your order. We do not sell or share customer phone numbers with third-party telemarketers or advertisers.
          </p>
        </section>

        <!-- Section 3 -->
        <section id="coop-banking" class="scroll-mt-40 bg-white p-space-lg md:p-space-xl rounded-lg shadow-sm border border-[#244C3A]/12">
          <div class="flex items-center gap-3 mb-space-md">
            <div class="w-10 h-10 rounded-md bg-[#F5EFE0] text-[#5C4A24] border border-[#C5A66A]/40 flex items-center justify-center shrink-0">
              <span class="material-symbols-outlined text-[20px]">account_balance</span>
            </div>
            <h2 class="font-headline-md text-headline-md text-[#244C3A]">3. Souharda Financial Secrecy</h2>
          </div>
          <p class="text-[14px] text-[#55625B] leading-relaxed">
            Kadamba Souharda Sahakari operates strictly under the fiduciary principles of cooperative banking. All member fixed deposits, recurring deposits, dividends, and micro-loan details are confidential and accessible solely to authorized branch officers and statutory cooperative auditors.
          </p>
        </section>

        <!-- Section 4 -->
        <section id="farmer-rights" class="scroll-mt-40 bg-white p-space-lg md:p-space-xl rounded-lg shadow-sm border border-[#244C3A]/12">
          <div class="flex items-center gap-3 mb-space-md">
            <div class="w-10 h-10 rounded-md bg-[#EAF0EC] text-[#244C3A] flex items-center justify-center shrink-0">
              <span class="material-symbols-outlined text-[20px]">agriculture</span>
            </div>
            <h2 class="font-headline-md text-headline-md text-[#244C3A]">4. Farmer &amp; Producer Protection</h2>
          </div>
          <p class="text-[14px] text-[#55625B] leading-relaxed">
            Direct farm procurement pricing, weighment sheets, and APMC yard transactions are documented transparently and provided to the respective farmer-member. We guarantee fair pricing with zero predatory data sharing.
          </p>
        </section>

        <!-- Section 5 -->
        <section id="security-measures" class="scroll-mt-40 bg-white p-space-lg md:p-space-xl rounded-lg shadow-sm border border-[#244C3A]/12">
          <div class="flex items-center gap-3 mb-space-md">
            <div class="w-10 h-10 rounded-md bg-[#EFECE1] text-[#244C3A] flex items-center justify-center shrink-0">
              <span class="material-symbols-outlined text-[20px]">lock</span>
            </div>
            <h2 class="font-headline-md text-headline-md text-[#244C3A]">5. Security &amp; Encryption</h2>
          </div>
          <p class="text-[14px] text-[#55625B] leading-relaxed">
            Member records and cooperative ledger entries are safeguarded through role-based access controls and statutory audit verification. Please never share sensitive credentials, PINs, or OTPs over public web forms or unverified channels.
          </p>
        </section>

        <!-- Section 6 -->
        <section id="grievance" class="scroll-mt-40 bg-white p-space-lg md:p-space-xl rounded-lg shadow-sm border border-[#244C3A]/12">
          <div class="flex items-center gap-3 mb-space-md">
            <div class="w-10 h-10 rounded-md bg-[#244C3A] text-white flex items-center justify-center shrink-0">
              <span class="material-symbols-outlined text-[20px] text-[#C5A66A]">contact_support</span>
            </div>
            <h2 class="font-headline-md text-headline-md text-[#244C3A]">6. Grievance Officer &amp; Contact</h2>
          </div>
          <p class="text-[14px] text-[#55625B] leading-relaxed mb-space-md">
            For questions regarding privacy, record verification, or data correction, please contact our Compliance Officer:
          </p>
          <div class="bg-[#F7F5ED] border border-[#244C3A]/12 p-space-md rounded-md flex flex-col gap-1 text-[13px] text-[#55625B]">
            <span class="font-semibold text-[#303B35]">Compliance Officer, Kadamba Group</span>
            <span>Flagship Complex, College Road, Kasturba Nagar, Sirsi – 581401, Karnataka</span>
            <span>Phone: 08384 - 222333 / 222334</span>
            <span>Email: <a href="mailto:privacy@kadambagroup.coop" class="text-[#244C3A] font-semibold hover:underline">privacy@kadambagroup.coop</a></span>
          </div>
        </section>
      </div>
    </div>
  </div>
</main>
`;

  aboutHtml = aboutHtml.replace(/<main[\s\S]*?<\/main>/, privacyMain);
  const privacyDest = path.join(projectRoot, 'privacy-policy.html');
  fs.writeFileSync(privacyDest, aboutHtml, 'utf8');
  console.log(`Generated: privacy-policy.html`);
}

require('./enhance-3d.js');
