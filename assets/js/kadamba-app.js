/**
 * Kadamba Group — Shared Interactive Application Layer
 * Handles: Persistent Santhe Basket, Global Search, Mobile Nav,
 * Supermart Category Filtering, Gallery Lightbox, Newsletter & Forms.
 */
(function () {
  'use strict';

  const STORAGE_KEY = 'kadamba_basket_v1';
  const WISHLIST_KEY = 'kadamba_wishlist_v1';
  const WHATSAPP_NUMBER = '918384222333';

  // ========================================================
  // 1. PERSISTENT BASKET STATE & SLIDE-OVER DRAWER
  // ========================================================
  function loadBasket() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      const parsed = raw ? JSON.parse(raw) : [];
      return Array.isArray(parsed) ? parsed : [];
    } catch (_) {
      return [];
    }
  }

  function saveBasket(items) {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
    } catch (_) {
      // Ignore storage quota issues
    }
    updateBasketBadges(items);
    renderBasketDrawer(items);
    syncFlashDealSteppers(items);
  }

  function getTotalCount(items) {
    return items.reduce((sum, item) => sum + (item.qty || 1), 0);
  }

  function formatINR(num) {
    return '₹' + Math.round(num).toLocaleString('en-IN');
  }

  function updateBasketBadges(items) {
    const count = getTotalCount(items);
    document.querySelectorAll('[data-basket-count]').forEach((el) => {
      el.textContent = String(count);
      el.classList.toggle('opacity-60', count === 0);
    });
  }

  function addItemToBasket(item) {
    if (!item || !item.name) return;
    const items = loadBasket();
    const key = item.name.trim().toLowerCase();
    const existing = items.find((x) => x.name.trim().toLowerCase() === key);
    if (existing) {
      existing.qty = (existing.qty || 1) + (item.qty || 1);
    } else {
      items.push({
        name: item.name.trim(),
        price: Number(item.price) || 0,
        mrp: Number(item.mrp) || 0,
        meta: item.meta || '',
        image: item.image || '',
        qty: item.qty || 1
      });
    }
    saveBasket(items);
  }

  function setItemQty(name, qty) {
    const items = loadBasket();
    const key = name.trim().toLowerCase();
    const idx = items.findIndex((x) => x.name.trim().toLowerCase() === key);
    if (idx === -1) return;
    if (qty <= 0) {
      items.splice(idx, 1);
    } else {
      items[idx].qty = qty;
    }
    saveBasket(items);
  }

  function clearBasket() {
    saveBasket([]);
    showToast('Basket cleared');
  }

  function ensureBasketDrawer() {
    if (document.getElementById('kadamba-basket-drawer')) return;
    const html = `
      <div id="kadamba-basket-drawer" class="fixed inset-0 z-[70] pointer-events-none" aria-hidden="true">
        <div id="kadamba-basket-backdrop" class="absolute inset-0 bg-inverse-surface/60 backdrop-blur-sm opacity-0 transition-opacity duration-300"></div>
        <aside id="kadamba-basket-panel" role="dialog" aria-modal="true" aria-label="Santhe Basket" class="absolute right-0 top-0 h-full w-full max-w-md bg-surface-container-lowest shadow-2xl transform translate-x-full transition-transform duration-300 flex flex-col">
          <div class="p-5 bg-[#244C3A] text-white flex items-center justify-between border-b border-[#C5A66A]/40">
            <div class="flex items-center gap-2.5">
              <div class="w-10 h-10 rounded-md bg-[#1C3B2D] border border-[#C5A66A]/40 text-[#C5A66A] flex items-center justify-center">
                <span class="material-symbols-outlined text-[20px]">shopping_basket</span>
              </div>
              <div>
                <h2 class="font-headline-md text-[18px] font-semibold text-white leading-tight">Santhe Basket</h2>
                <p class="text-[12px] text-[#E6E3D5]">Sirsi 90-min express grocery list</p>
              </div>
            </div>
            <button id="kadamba-basket-close" type="button" aria-label="Close basket" class="w-9 h-9 rounded-md bg-white/10 hover:bg-white/20 text-white flex items-center justify-center transition-colors">
              <span class="material-symbols-outlined text-[20px]">close</span>
            </button>
          </div>
          <div id="kadamba-basket-body" class="flex-1 overflow-y-auto p-5 flex flex-col gap-3"></div>
          <div id="kadamba-basket-footer" class="p-5 bg-surface-container-low border-t border-outline-variant/40 flex flex-col gap-3"></div>
        </aside>
      </div>
    `;
    document.body.insertAdjacentHTML('beforeend', html);

    document.getElementById('kadamba-basket-backdrop').addEventListener('click', closeBasketDrawer);
    document.getElementById('kadamba-basket-close').addEventListener('click', closeBasketDrawer);
  }

  function renderBasketDrawer(items) {
    const body = document.getElementById('kadamba-basket-body');
    const footer = document.getElementById('kadamba-basket-footer');
    if (!body || !footer) return;

    if (!items.length) {
      body.innerHTML = `
        <div class="my-auto text-center py-10 px-4 flex flex-col items-center gap-3">
          <div class="w-16 h-16 rounded-full bg-surface-container-high text-primary flex items-center justify-center">
            <span class="material-symbols-outlined text-[32px]">shopping_bag</span>
          </div>
          <h3 class="font-headline-sm text-headline-sm text-on-surface">Your Santhe basket is empty</h3>
          <p class="font-body-sm text-body-sm text-on-surface-variant max-w-xs">
            Add groceries from Flash Steals on Home or explore 11,000+ items in Kadamba Supermart.
          </p>
          <a href="supermart.html" class="mt-2 px-5 py-2.5 rounded-full bg-primary-container text-on-primary font-label-md text-label-md hover:bg-primary transition-colors inline-flex items-center gap-1.5">
            <span class="material-symbols-outlined text-[18px]">storefront</span>
            <span>Browse Supermart</span>
          </a>
        </div>
      `;
      footer.innerHTML = '';
      return;
    }

    let subtotal = 0;
    let totalSavings = 0;

    body.innerHTML = items.map((item) => {
      const lineTotal = (item.price || 0) * item.qty;
      const lineMrp = (item.mrp && item.mrp > item.price ? item.mrp : item.price) * item.qty;
      subtotal += lineTotal;
      totalSavings += Math.max(0, lineMrp - lineTotal);

      return `
        <div class="p-3 rounded-xl bg-surface-container-low border border-outline-variant/30 flex items-center gap-3">
          <div class="w-14 h-14 rounded-lg bg-surface-container-high overflow-hidden shrink-0 flex items-center justify-center">
            ${item.image
              ? `<img src="${item.image}" alt="${escapeHtml(item.name)}" class="w-full h-full object-cover">`
              : `<span class="material-symbols-outlined text-primary text-[24px]">grocery</span>`}
          </div>
          <div class="flex-1 min-w-0">
            <div class="font-label-md text-label-md text-on-surface truncate">${escapeHtml(item.name)}</div>
            ${item.meta ? `<div class="font-body-sm text-body-sm text-on-surface-variant truncate">${escapeHtml(item.meta)}</div>` : ''}
            <div class="mt-1 flex items-center gap-2">
              <span class="font-label-lg text-label-lg text-primary font-bold">${item.price ? formatINR(lineTotal) : 'Store Price'}</span>
              ${item.mrp > item.price ? `<span class="font-body-sm text-body-sm text-outline line-through">${formatINR(lineMrp)}</span>` : ''}
            </div>
          </div>
          <div class="flex items-center gap-1.5 bg-surface-container-lowest px-2 py-1 rounded-full border border-outline-variant/40 shrink-0">
            <button type="button" data-basket-dec="${escapeAttr(item.name)}" aria-label="Decrease quantity" class="w-6 h-6 rounded-full hover:bg-primary hover:text-on-primary text-primary font-bold flex items-center justify-center">&minus;</button>
            <span class="font-label-md text-label-md text-on-surface px-1">${item.qty}</span>
            <button type="button" data-basket-inc="${escapeAttr(item.name)}" aria-label="Increase quantity" class="w-6 h-6 rounded-full hover:bg-primary hover:text-on-primary text-primary font-bold flex items-center justify-center">&plus;</button>
          </div>
        </div>
      `;
    }).join('');

    const waLines = items.map((i, idx) => `${idx + 1}. ${i.name} x ${i.qty}${i.price ? ` (${formatINR(i.price * i.qty)})` : ''}`);
    const waText = encodeURIComponent(
      `Namaskara Kadamba Supermart, I would like to order:\n${waLines.join('\n')}\nEstimated Total: ${formatINR(subtotal)}`
    );

    footer.innerHTML = `
      <div class="flex flex-col gap-1 text-body-sm font-body-sm">
        ${totalSavings > 0 ? `<div class="flex justify-between text-secondary font-semibold"><span>Total Member Savings</span><span>-${formatINR(totalSavings)}</span></div>` : ''}
        <div class="flex justify-between items-baseline text-on-surface">
          <span class="font-label-lg text-label-lg">Estimated Subtotal</span>
          <span class="font-headline-md text-headline-md text-primary font-extrabold">${formatINR(subtotal)}</span>
        </div>
      </div>
      <a href="https://wa.me/${WHATSAPP_NUMBER}?text=${waText}" target="_blank" rel="noopener" class="w-full py-3 rounded-md bg-[#244C3A] text-white hover:bg-[#1B3A2C] font-semibold text-[14px] transition-colors flex items-center justify-center gap-2 shadow-sm">
        <span class="material-symbols-outlined text-[18px] text-[#C5A66A]">chat</span>
        <span>Order Basket on WhatsApp</span>
      </a>
      <div class="flex items-center justify-between gap-2">
        <a href="supermart.html" class="text-primary hover:underline font-label-md text-label-md">Add more items</a>
        <button type="button" id="kadamba-basket-clear" class="text-on-surface-variant hover:text-error font-label-sm text-label-sm">Clear Basket</button>
      </div>
    `;

    body.querySelectorAll('[data-basket-inc]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const name = btn.getAttribute('data-basket-inc');
        const current = loadBasket().find((x) => x.name === name);
        if (current) setItemQty(name, current.qty + 1);
      });
    });

    body.querySelectorAll('[data-basket-dec]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const name = btn.getAttribute('data-basket-dec');
        const current = loadBasket().find((x) => x.name === name);
        if (current) setItemQty(name, current.qty - 1);
      });
    });

    const clearBtn = document.getElementById('kadamba-basket-clear');
    if (clearBtn) clearBtn.addEventListener('click', clearBasket);
  }

  function openBasketDrawer() {
    ensureBasketDrawer();
    renderBasketDrawer(loadBasket());
    const drawer = document.getElementById('kadamba-basket-drawer');
    drawer.classList.add('open');
    drawer.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
  }

  function closeBasketDrawer() {
    const drawer = document.getElementById('kadamba-basket-drawer');
    if (!drawer) return;
    drawer.classList.remove('open');
    drawer.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
  }

  // ========================================================
  // 2. GLOBAL TOAST NOTIFICATION
  // ========================================================
  let toastTimeout;
  function showToast(message, title = 'Kadamba Update') {
    let toast = document.getElementById('kadamba-global-toast');
    if (!toast) {
      toast = document.createElement('div');
      toast.id = 'kadamba-global-toast';
      toast.setAttribute('role', 'status');
      toast.setAttribute('aria-live', 'polite');
      toast.className = 'fixed bottom-5 right-5 z-[80] transform translate-y-24 opacity-0 transition-all duration-300 pointer-events-none max-w-sm';
      toast.innerHTML = `
        <div class="bg-[#1C3B2D] text-[#F7F5ED] px-4 py-3 rounded-md shadow-xl flex items-center gap-3 border border-[#C5A66A]/40">
          <span class="material-symbols-outlined text-[#C5A66A] text-[20px]">check_circle</span>
          <div class="flex flex-col min-w-0">
            <span id="kadamba-toast-title" class="text-[10px] font-semibold text-[#C5A66A] uppercase tracking-wider"></span>
            <span id="kadamba-toast-msg" class="text-[13px] font-medium truncate"></span>
          </div>
        </div>
      `;
      document.body.appendChild(toast);
    }

    document.getElementById('kadamba-toast-title').textContent = title;
    document.getElementById('kadamba-toast-msg').textContent = message;

    toast.classList.remove('translate-y-24', 'opacity-0');
    toast.classList.add('translate-y-0', 'opacity-100');

    clearTimeout(toastTimeout);
    toastTimeout = setTimeout(() => {
      toast.classList.add('translate-y-24', 'opacity-0');
      toast.classList.remove('translate-y-0', 'opacity-100');
    }, 3000);
  }

  // ========================================================
  // 3. HEADER OFFSET, MOBILE MENU, SEARCH & BASKET BINDING
  // ========================================================
  function syncHeaderOffset() {
    const header = document.querySelector('header');
    const main = document.querySelector('.kadamba-main');
    if (!header) return;
    const h = header.getBoundingClientRect().height;
    if (h > 0) {
      document.documentElement.style.setProperty('--kadamba-header-h', Math.ceil(h + 12) + 'px');
      if (main) {
        const isFixed = window.getComputedStyle(header).position === 'fixed';
        main.style.paddingTop = isFixed ? Math.ceil(h + 8) + 'px' : '0px';
      }
    }
  }

  function initHeaderEnhancements() {
    syncHeaderOffset();
    window.addEventListener('resize', syncHeaderOffset);
    window.addEventListener('load', syncHeaderOffset);
    if (document.fonts && document.fonts.ready) {
      document.fonts.ready.then(syncHeaderOffset).catch(() => {});
    }

    // Basket triggers
    document.querySelectorAll('[data-basket-trigger]').forEach((el) => {
      el.addEventListener('click', (e) => {
        e.preventDefault();
        openBasketDrawer();
      });
    });

    // Mobile drawer toggle
    const mobileMenuBtn = document.getElementById('kadamba-mobile-menu-btn');
    const mobileDrawer = document.getElementById('kadamba-mobile-drawer');
    if (mobileMenuBtn && mobileDrawer) {
      mobileMenuBtn.addEventListener('click', () => {
        const isOpen = mobileDrawer.classList.toggle('open');
        mobileDrawer.classList.toggle('hidden', !isOpen);
        mobileMenuBtn.setAttribute('aria-expanded', String(isOpen));
        const icon = mobileMenuBtn.querySelector('.material-symbols-outlined');
        if (icon) icon.textContent = isOpen ? 'close' : 'menu';
        syncHeaderOffset();
      });
    }

    // Mobile search toggle
    const mobileSearchBtn = document.getElementById('kadamba-mobile-search-btn');
    const mobileSearchWrap = document.getElementById('kadamba-mobile-search-wrap');
    if (mobileSearchBtn && mobileSearchWrap) {
      mobileSearchBtn.addEventListener('click', () => {
        const hidden = mobileSearchWrap.classList.toggle('hidden');
        if (!hidden) {
          const input = mobileSearchWrap.querySelector('input');
          if (input) input.focus();
        }
        syncHeaderOffset();
      });
    }

    // Global header search inputs (desktop + mobile)
    document.querySelectorAll('[data-global-search]').forEach((input) => {
      const isSupermart = !!document.getElementById('product-grid');

      input.addEventListener('keydown', (e) => {
        if (e.key === 'Enter') {
          e.preventDefault();
          const q = input.value.trim();
          if (isSupermart) {
            const localInput = document.getElementById('product-search-input');
            if (localInput) {
              localInput.value = q;
              localInput.dispatchEvent(new Event('input'));
              localInput.scrollIntoView({ behavior: 'smooth', block: 'center' });
            }
          } else {
            window.location.href = q ? `supermart.html?q=${encodeURIComponent(q)}` : 'supermart.html';
          }
        }
      });

      if (isSupermart) {
        input.addEventListener('input', () => {
          const localInput = document.getElementById('product-search-input');
          if (localInput) {
            localInput.value = input.value;
            localInput.dispatchEvent(new Event('input'));
          }
        });
      }
    });
  }

  // ========================================================
  // 4. EXTRACT PRODUCT INFO & SYNC PAGE CART BUTTONS
  // ========================================================
  function extractCardProduct(el) {
    const card = el.closest('.flash-deal-card, .group, .rounded-lg, .rounded-xl, .rounded-2xl');
    if (!card) return null;
    const titleEl = card.querySelector('h3, h4');
    const priceEl = card.querySelector('.font-price-hero');
    const mrpEl = card.querySelector('.line-through');
    const metaEl = card.querySelector('p');
    const imgEl = card.querySelector('img');
    const bgEl = card.querySelector('[style*="background-image"]');

    let imgUrl = imgEl ? imgEl.src : '';
    if (!imgUrl && bgEl) {
      const m = bgEl.style.backgroundImage.match(/url\(["']?(.*?)["']?\)/);
      if (m) imgUrl = m[1];
    }

    const parseNum = (txt) => Number(String(txt || '').replace(/[^0-9.]/g, '')) || 0;

    return {
      name: titleEl ? titleEl.textContent.trim() : 'Kadamba Item',
      price: priceEl ? parseNum(priceEl.textContent) : 0,
      mrp: mrpEl ? parseNum(mrpEl.textContent) : 0,
      meta: metaEl ? metaEl.textContent.trim() : '',
      image: imgUrl,
      qty: 1
    };
  }

  function syncFlashDealSteppers(items) {
    const dealCards = document.querySelectorAll('.flash-deal-card');
    if (!dealCards.length) return;
    dealCards.forEach((card) => {
      const title = card.querySelector('h4')?.textContent?.trim();
      const slot = card.querySelector('.flash-deal-cta');
      if (!title || !slot) return;
      const match = items.find((x) => x.name.trim().toLowerCase() === title.toLowerCase());
      if (match && match.qty > 0) {
        slot.innerHTML = `
          <div class="inline-flex items-center gap-1.5 bg-[#F7F5ED] border border-[#244C3A]/25 px-1.5 py-1 rounded-md">
            <button type="button" aria-label="Decrease quantity" onclick="changeQty(this, -1)" class="w-6 h-6 rounded bg-white text-[#244C3A] border border-[#244C3A]/15 flex items-center justify-center font-semibold text-sm hover:bg-[#244C3A] hover:text-white transition-colors">&minus;</button>
            <span class="text-[13px] font-semibold text-[#303B35] px-1.5 tabular-nums">${match.qty}</span>
            <button type="button" aria-label="Increase quantity" onclick="changeQty(this, 1)" class="w-6 h-6 rounded bg-white text-[#244C3A] border border-[#244C3A]/15 flex items-center justify-center font-semibold text-sm hover:bg-[#244C3A] hover:text-white transition-colors">&plus;</button>
          </div>
        `;
      } else {
        slot.innerHTML = `
          <button type="button" onclick="handleAddToCart(this)" class="px-3.5 py-2 rounded-md bg-[#244C3A] text-white text-[12px] font-semibold hover:bg-[#1B3A2C] transition-colors inline-flex items-center gap-1">
            <span class="material-symbols-outlined text-[15px]">add</span>
            <span>ADD</span>
          </button>
        `;
      }
    });
  }

  function initDealAndCartIntegration() {
    syncFlashDealSteppers(loadBasket());

    // Wrap existing global handleAddToCart / changeQty on Home if present
    if (typeof window.handleAddToCart === 'function') {
      const origAdd = window.handleAddToCart;
      window.handleAddToCart = function (btn) {
        const product = extractCardProduct(btn);
        origAdd(btn);
        if (product) {
          addItemToBasket(product);
          syncFlashDealSteppers(loadBasket());
          showToast(`${product.name} added to basket`, 'Santhe Basket');
        }
      };
    }

    if (typeof window.changeQty === 'function') {
      const origChange = window.changeQty;
      window.changeQty = function (btn, delta) {
        const product = extractCardProduct(btn);
        if (product) {
          const current = loadBasket().find((x) => x.name.toLowerCase() === product.name.toLowerCase());
          const nextQty = (current ? current.qty : 1) + delta;
          origChange(btn, delta);
          setItemQty(product.name, Math.max(0, nextQty));
          syncFlashDealSteppers(loadBasket());
        } else {
          origChange(btn, delta);
        }
      };
    }

    // Wrap Supermart triggerCartToast so clicking Add actually adds to Basket
    const productGrid = document.getElementById('product-grid');
    if (productGrid) {
      productGrid.querySelectorAll('button[onclick*="triggerCartToast"]').forEach((btn) => {
        btn.addEventListener('click', () => {
          const product = extractCardProduct(btn);
          if (product) {
            addItemToBasket(product);
          }
        });
      });
    }
  }

  // ========================================================
  // 5. SUPERMART CATEGORY FILTERING, WISHLIST & LIGHTBOX
  // ========================================================
  function initSupermartFeatures() {
    const grid = document.getElementById('product-grid');
    if (!grid) return;

    const searchInput = document.getElementById('product-search-input');
    const clearBtn = document.getElementById('supermart-search-clear');
    const exploreBtn = document.getElementById('explore-aisle-btn');
    const suggestionsBox = document.getElementById('supermart-search-suggestions');
    const featuredShelf = document.getElementById('featured-shelf') || grid;
    const catButtons = document.querySelectorAll('.cat-pill');
    const countLabel = document.getElementById('supermart-count-label');
    let activeCategory = 'all';
    let highlightedSuggestionIndex = -1;

    const ACTIVE_PILL_CLASSES = ['bg-[#C5A66A]', 'text-[#1C3B2D]', 'border-[#C5A66A]', 'font-semibold', 'active'];
    const INACTIVE_PILL_CLASSES = ['bg-white/95', 'text-[#244C3A]', 'border-white/40', 'hover:bg-[#F7F5ED]', 'hover:border-[#C5A66A]', 'hover:-translate-y-0.5', 'font-medium'];

    const deptLabelMap = {};
    const deptItems = [];
    catButtons.forEach((btn) => {
      const catKey = btn.getAttribute('data-category') || 'all';
      const label = btn.textContent.trim();
      deptLabelMap[catKey] = label;
      if (catKey !== 'all') {
        deptItems.push({ type: 'dept', key: catKey, label });
      }
    });

    const cards = Array.from(grid.children).filter((el) => el.id !== 'supermart-empty-state');
    const catalog = cards.map((el) => {
      const title = (el.querySelector('h3')?.textContent || '').trim();
      const unitMeta = (el.querySelector('span.uppercase.tracking-wide')?.textContent || '').trim();
      const desc = (el.querySelector('p')?.textContent || '').trim();
      const price = (el.querySelector('.font-price-hero')?.textContent || '').trim();
      const cat = el.getAttribute('data-category') || 'all';
      const catLabel = deptLabelMap[cat] || cat;
      return {
        type: 'product',
        el,
        title,
        unitMeta,
        desc,
        price,
        cat,
        catLabel,
        searchText: `${title} ${unitMeta} ${desc} ${catLabel} ${cat}`.toLowerCase()
      };
    });

    // Ensure empty state element exists
    let emptyState = document.getElementById('supermart-empty-state');
    if (!emptyState) {
      emptyState = document.createElement('div');
      emptyState.id = 'supermart-empty-state';
      emptyState.className = 'hidden col-span-full p-8 rounded-lg bg-[#F7F5ED] text-center flex flex-col items-center gap-3 border border-[#244C3A]/15';
      emptyState.innerHTML = `
        <span class="material-symbols-outlined text-[36px] text-[#244C3A]">search_off</span>
        <h3 class="font-headline-sm text-headline-sm text-[#244C3A]">No matching products on this shelf</h3>
        <p class="font-body-sm text-body-sm text-[#55625B]">Try clearing your search or switching back to All Departments.</p>
        <button type="button" id="supermart-reset-filters" class="px-5 py-2 rounded-md bg-[#244C3A] text-white font-semibold text-[13px] hover:bg-[#1B3A2C] transition-colors">
          Show All Products
        </button>
      `;
      grid.appendChild(emptyState);
    }

    function setActivePillVisual(targetBtn) {
      catButtons.forEach((b) => {
        b.classList.remove(...ACTIVE_PILL_CLASSES);
        b.classList.add(...INACTIVE_PILL_CLASSES);
        b.setAttribute('aria-selected', 'false');
      });
      if (targetBtn) {
        targetBtn.classList.remove(...INACTIVE_PILL_CLASSES);
        targetBtn.classList.add(...ACTIVE_PILL_CLASSES);
        targetBtn.setAttribute('aria-selected', 'true');
      }
    }

    function applySupermartFilters() {
      const rawQuery = searchInput ? searchInput.value.trim() : '';
      const query = rawQuery.toLowerCase();
      if (clearBtn) {
        clearBtn.classList.toggle('hidden', rawQuery.length === 0);
      }

      let visibleCount = 0;
      catalog.forEach((item) => {
        const matchesCat = activeCategory === 'all' || item.cat === activeCategory;
        const matchesSearch = !query || item.searchText.includes(query);
        if (matchesCat && matchesSearch) {
          item.el.style.display = 'flex';
          visibleCount++;
        } else {
          item.el.style.display = 'none';
        }
      });

      emptyState.classList.toggle('hidden', visibleCount > 0);
      if (countLabel) {
        const deptSuffix = activeCategory !== 'all' && deptLabelMap[activeCategory]
          ? ` in ${deptLabelMap[activeCategory]}`
          : '';
        countLabel.textContent = `Showing ${visibleCount} of ${catalog.length} priority member staples${deptSuffix}`;
      }
    }

    function closeSuggestions() {
      if (!suggestionsBox) return;
      suggestionsBox.classList.add('hidden');
      highlightedSuggestionIndex = -1;
      if (searchInput) searchInput.setAttribute('aria-expanded', 'false');
    }

    function scrollToShelf(highlightTitle) {
      featuredShelf.scrollIntoView({ behavior: 'smooth', block: 'start' });
      if (highlightTitle) {
        const matched = catalog.find((item) => item.title === highlightTitle);
        if (matched && matched.el) {
          matched.el.classList.add('ring-2', 'ring-[#C5A66A]');
          setTimeout(() => {
            matched.el.classList.remove('ring-2', 'ring-[#C5A66A]');
          }, 1600);
        }
      }
    }

    function selectCategory(catKey, shouldScroll) {
      activeCategory = catKey || 'all';
      const targetBtn = document.querySelector(`.cat-pill[data-category="${activeCategory}"]`);
      setActivePillVisual(targetBtn);
      applySupermartFilters();
      if (shouldScroll) scrollToShelf();
    }

    function renderSuggestions() {
      if (!suggestionsBox || !searchInput) return;
      const query = searchInput.value.trim().toLowerCase();
      highlightedSuggestionIndex = -1;

      const productMatches = query
        ? catalog.filter((item) => item.searchText.includes(query))
        : catalog.slice(0, 5);
      const deptMatches = query
        ? deptItems.filter((d) => d.label.toLowerCase().includes(query) || d.key.includes(query))
        : deptItems.slice(0, 3);

      const itemsHtml = [];

      if (!query) {
        itemsHtml.push(
          '<div class="px-3.5 py-2 bg-[#F7F5ED] border-b border-[#244C3A]/10 text-[11px] font-semibold uppercase tracking-[0.1em] text-[#2E5A44]">Popular Picks &amp; Departments</div>'
        );
      }

      productMatches.slice(0, 5).forEach((item) => {
        itemsHtml.push(`
          <button type="button" role="option" data-suggest-type="product" data-suggest-title="${escapeAttr(item.title)}" class="suggest-option w-full text-left px-3.5 py-2.5 flex items-center justify-between gap-3 hover:bg-[#F7F5ED] border-b border-[#244C3A]/8 transition-colors">
            <div class="flex items-center gap-2.5 min-w-0">
              <span class="material-symbols-outlined text-[#244C3A] text-[18px] shrink-0">grocery</span>
              <div class="flex flex-col min-w-0">
                <span class="text-[13px] font-semibold text-[#303B35] truncate">${escapeHtml(item.title)}</span>
                <span class="text-[11px] text-[#55625B] truncate">${escapeHtml(item.catLabel)}${item.unitMeta ? ' • ' + escapeHtml(item.unitMeta) : ''}</span>
              </div>
            </div>
            <span class="text-[13px] font-bold text-[#244C3A] tabular-nums shrink-0">${escapeHtml(item.price)}</span>
          </button>
        `);
      });

      deptMatches.slice(0, 3).forEach((dept) => {
        itemsHtml.push(`
          <button type="button" role="option" data-suggest-type="dept" data-suggest-dept="${escapeAttr(dept.key)}" class="suggest-option w-full text-left px-3.5 py-2 flex items-center justify-between gap-3 bg-[#FAF8F2] hover:bg-[#EFECE1] border-b border-[#244C3A]/8 transition-colors">
            <div class="flex items-center gap-2.5 min-w-0">
              <span class="material-symbols-outlined text-[#C5A66A] text-[18px] shrink-0">category</span>
              <span class="text-[13px] font-medium text-[#244C3A] truncate">Browse Department: <strong>${escapeHtml(dept.label)}</strong></span>
            </div>
            <span class="text-[11px] font-semibold text-[#2E5A44] uppercase tracking-wider shrink-0">Filter</span>
          </button>
        `);
      });

      if (productMatches.length === 0 && deptMatches.length === 0) {
        itemsHtml.push(`
          <button type="button" role="option" data-suggest-type="reset" class="suggest-option w-full text-left px-3.5 py-3 flex items-center justify-between gap-3 hover:bg-[#F7F5ED] transition-colors">
            <div class="flex items-center gap-2.5 min-w-0">
              <span class="material-symbols-outlined text-[#55625B] text-[18px] shrink-0">search_off</span>
              <span class="text-[13px] text-[#55625B] truncate">No items matching "${escapeHtml(searchInput.value.trim())}" — Show all 8 member staples</span>
            </div>
            <span class="text-[12px] font-semibold text-[#244C3A] shrink-0">Reset</span>
          </button>
        `);
      }

      suggestionsBox.innerHTML = itemsHtml.join('');
      suggestionsBox.classList.remove('hidden');
      searchInput.setAttribute('aria-expanded', 'true');

      suggestionsBox.querySelectorAll('.suggest-option').forEach((opt) => {
        opt.addEventListener('click', () => handleSuggestionSelect(opt));
      });
    }

    function handleSuggestionSelect(opt) {
      const type = opt.getAttribute('data-suggest-type');
      if (type === 'product') {
        const title = opt.getAttribute('data-suggest-title') || '';
        if (searchInput) searchInput.value = title;
        activeCategory = 'all';
        setActivePillVisual(document.querySelector('.cat-pill[data-category="all"]'));
        applySupermartFilters();
        closeSuggestions();
        scrollToShelf(title);
      } else if (type === 'dept') {
        const deptKey = opt.getAttribute('data-suggest-dept') || 'all';
        if (searchInput) searchInput.value = '';
        closeSuggestions();
        selectCategory(deptKey, true);
      } else {
        resetAll(true);
      }
    }

    function resetAll(shouldScroll) {
      if (searchInput) searchInput.value = '';
      closeSuggestions();
      selectCategory('all', Boolean(shouldScroll));
    }

    // Category pill clicks
    catButtons.forEach((btn) => {
      btn.addEventListener('click', () => {
        const key = btn.getAttribute('data-category') || 'all';
        selectCategory(key, false);
      });
    });

    // Live search & suggestions
    if (searchInput) {
      searchInput.addEventListener('input', () => {
        applySupermartFilters();
        renderSuggestions();
      });
      searchInput.addEventListener('focus', () => {
        renderSuggestions();
      });
      searchInput.addEventListener('keydown', (e) => {
        const options = suggestionsBox ? Array.from(suggestionsBox.querySelectorAll('.suggest-option')) : [];
        if (e.key === 'ArrowDown' && options.length) {
          e.preventDefault();
          highlightedSuggestionIndex = (highlightedSuggestionIndex + 1) % options.length;
        } else if (e.key === 'ArrowUp' && options.length) {
          e.preventDefault();
          highlightedSuggestionIndex = highlightedSuggestionIndex <= 0 ? options.length - 1 : highlightedSuggestionIndex - 1;
        } else if (e.key === 'Enter') {
          e.preventDefault();
          if (highlightedSuggestionIndex >= 0 && options[highlightedSuggestionIndex]) {
            handleSuggestionSelect(options[highlightedSuggestionIndex]);
          } else {
            closeSuggestions();
            applySupermartFilters();
            scrollToShelf();
          }
          return;
        } else if (e.key === 'Escape') {
          closeSuggestions();
          return;
        } else {
          return;
        }
        options.forEach((opt, idx) => {
          opt.classList.toggle('bg-[#F7F5ED]', idx === highlightedSuggestionIndex);
        });
      });
    }

    if (clearBtn) {
      clearBtn.addEventListener('click', () => {
        if (searchInput) searchInput.value = '';
        applySupermartFilters();
        renderSuggestions();
        if (searchInput) searchInput.focus();
      });
    }

    if (exploreBtn) {
      exploreBtn.addEventListener('click', () => {
        closeSuggestions();
        applySupermartFilters();
        scrollToShelf();
      });
    }

    document.addEventListener('click', (e) => {
      if (!suggestionsBox || !searchInput) return;
      if (!suggestionsBox.contains(e.target) && e.target !== searchInput && e.target !== clearBtn && !(clearBtn && clearBtn.contains(e.target))) {
        closeSuggestions();
      }
    });

    const viewAllBtn = document.getElementById('view-all-btn');
    const resetBtn = document.getElementById('supermart-reset-filters');
    if (viewAllBtn) viewAllBtn.addEventListener('click', () => resetAll(true));
    if (resetBtn) resetBtn.addEventListener('click', () => resetAll(false));

    // Apply ?cat= and ?q= query parameters if redirected from Home categories or header search
    const params = new URLSearchParams(window.location.search);
    const catParam = params.get('cat');
    const qParam = params.get('q');

    if (catParam && deptLabelMap[catParam]) {
      selectCategory(catParam, false);
    }
    if (qParam && searchInput) {
      searchInput.value = qParam;
      applySupermartFilters();
    }
    if (catParam || qParam) {
      setTimeout(() => scrollToShelf(), 150);
    }

    // Wishlist heart toggles
    let wishlist = [];
    try {
      wishlist = JSON.parse(localStorage.getItem(WISHLIST_KEY) || '[]');
    } catch (_) {
      wishlist = [];
    }

    grid.querySelectorAll('button').forEach((btn) => {
      const icon = btn.querySelector('.material-symbols-outlined');
      if (!icon || icon.textContent.trim() !== 'favorite') return;
      const card = btn.closest('.group');
      const title = card?.querySelector('h3')?.textContent?.trim();
      if (title && wishlist.includes(title)) {
        btn.classList.add('wishlist-active');
      }
      btn.setAttribute('aria-label', 'Toggle wishlist');
      btn.addEventListener('click', (e) => {
        e.stopPropagation();
        const active = btn.classList.toggle('wishlist-active');
        if (title) {
          if (active && !wishlist.includes(title)) wishlist.push(title);
          if (!active) wishlist = wishlist.filter((x) => x !== title);
          try {
            localStorage.setItem(WISHLIST_KEY, JSON.stringify(wishlist));
          } catch (_) {}
          showToast(active ? `${title} saved to wishlist` : `${title} removed from wishlist`, 'Wishlist');
        }
      });
    });

    // Gallery Lightbox Modal
    initGalleryLightbox();

    // Supermart E-Commerce Catalogue Section (before Bulk Enquiry)
    initSupermartCatalogue();
  }

  function initSupermartCatalogue() {
    const grid = document.getElementById('catalogue-grid');
    if (!grid) return;

    const searchInput = document.getElementById('catalogue-search-input');
    const clearBtn = document.getElementById('catalogue-search-clear');
    const deptSelect = document.getElementById('catalogue-dept-select');
    const sortSelect = document.getElementById('catalogue-sort-select');
    const viewAllTop = document.getElementById('catalogue-view-all-top');
    const viewAllBtn = document.getElementById('catalogue-view-all-btn');
    const expandBtn = document.getElementById('catalogue-expand-btn');
    const expandWrap = document.getElementById('catalogue-expand-wrap');
    const resetBtn = document.getElementById('catalogue-reset-btn');
    const emptyState = document.getElementById('catalogue-empty-state');
    const countLabel = document.getElementById('catalogue-count-label');
    const deptCards = document.querySelectorAll('.catalogue-dept-card');
    const productsAnchor = document.getElementById('catalogue-products') || grid;

    const allCards = Array.from(grid.querySelectorAll('.catalogue-card'));
    let activeDept = 'all';
    let showAll = false;

    const DEPT_ACTIVE_CLASSES = ['border-[#244C3A]', 'bg-[#F7F5ED]', 'ring-1', 'ring-[#C5A66A]'];
    const DEPT_INACTIVE_CLASSES = ['border-[#244C3A]/12', 'bg-white'];

    function updateDeptHighlights() {
      deptCards.forEach((card) => {
        const key = card.getAttribute('data-catalogue-dept');
        const isSelected = activeDept === key;
        if (isSelected) {
          card.classList.remove(...DEPT_INACTIVE_CLASSES);
          card.classList.add(...DEPT_ACTIVE_CLASSES);
          card.setAttribute('aria-pressed', 'true');
        } else {
          card.classList.remove(...DEPT_ACTIVE_CLASSES);
          card.classList.add(...DEPT_INACTIVE_CLASSES);
          card.setAttribute('aria-pressed', 'false');
        }
      });
      if (deptSelect && deptSelect.value !== activeDept) {
        deptSelect.value = activeDept;
      }
    }

    function getSortComparator(sortMode) {
      return (a, b) => {
        const priceA = parseFloat(a.getAttribute('data-price') || '0');
        const priceB = parseFloat(b.getAttribute('data-price') || '0');
        const discA = parseFloat(a.getAttribute('data-discount') || '0');
        const discB = parseFloat(b.getAttribute('data-discount') || '0');
        const nameA = (a.getAttribute('data-name') || '').toLowerCase();
        const nameB = (b.getAttribute('data-name') || '').toLowerCase();
        const orderA = parseInt(a.getAttribute('data-order') || '0', 10);
        const orderB = parseInt(b.getAttribute('data-order') || '0', 10);

        if (sortMode === 'price-asc') return priceA - priceB || orderA - orderB;
        if (sortMode === 'price-desc') return priceB - priceA || orderA - orderB;
        if (sortMode === 'discount-desc') return discB - discA || orderA - orderB;
        if (sortMode === 'name-asc') return nameA.localeCompare(nameB);
        return orderA - orderB;
      };
    }

    function renderCatalogue() {
      const rawQuery = searchInput ? searchInput.value.trim() : '';
      const query = rawQuery.toLowerCase();
      const sortMode = sortSelect ? sortSelect.value : 'featured';

      if (clearBtn) {
        clearBtn.classList.toggle('hidden', rawQuery.length === 0);
      }

      const sortedCards = allCards.slice().sort(getSortComparator(sortMode));
      sortedCards.forEach((card) => {
        if (emptyState) grid.insertBefore(card, emptyState);
        else grid.appendChild(card);
      });

      const hasFilterOrSort = activeDept !== 'all' || query.length > 0 || sortMode !== 'featured';
      const limit = (!hasFilterOrSort && !showAll) ? 8 : sortedCards.length;

      let matchedCount = 0;
      let shownCount = 0;
      sortedCards.forEach((card) => {
        const cat = card.getAttribute('data-category') || '';
        const text = card.innerText.toLowerCase();
        const matchesDept = activeDept === 'all' || cat === activeDept;
        const matchesSearch = !query || text.includes(query);

        if (matchesDept && matchesSearch) {
          matchedCount++;
          if (shownCount < limit) {
            card.classList.remove('hidden');
            shownCount++;
          } else {
            card.classList.add('hidden');
          }
        } else {
          card.classList.add('hidden');
        }
      });

      if (emptyState) {
        emptyState.classList.toggle('hidden', matchedCount > 0);
      }

      if (countLabel) {
        if (hasFilterOrSort) {
          countLabel.textContent = `Showing ${shownCount} matching of ${allCards.length} products`;
        } else if (showAll) {
          countLabel.textContent = `Showing all ${allCards.length} products`;
        } else {
          countLabel.textContent = `Showing ${shownCount} of ${allCards.length} products`;
        }
      }

      if (expandWrap) {
        expandWrap.classList.toggle('hidden', hasFilterOrSort || showAll || matchedCount <= 8);
      }

      if (viewAllBtn) {
        const showingFullResettable = !hasFilterOrSort && showAll;
        viewAllBtn.textContent = showingFullResettable ? 'Show Featured 8' : `View All Products (${allCards.length})`;
      }

      updateDeptHighlights();
    }

    function viewAllProducts(scrollToGrid) {
      if (searchInput) searchInput.value = '';
      activeDept = 'all';
      if (sortSelect) sortSelect.value = 'featured';
      showAll = true;
      renderCatalogue();
      if (scrollToGrid) {
        productsAnchor.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    }

    deptCards.forEach((card) => {
      card.addEventListener('click', () => {
        const key = card.getAttribute('data-catalogue-dept') || 'all';
        activeDept = activeDept === key ? 'all' : key;
        renderCatalogue();
        productsAnchor.scrollIntoView({ behavior: 'smooth', block: 'start' });
      });
    });

    if (deptSelect) {
      deptSelect.addEventListener('change', () => {
        activeDept = deptSelect.value || 'all';
        renderCatalogue();
      });
    }

    if (sortSelect) {
      sortSelect.addEventListener('change', renderCatalogue);
    }

    if (searchInput) {
      searchInput.addEventListener('input', renderCatalogue);
    }

    if (clearBtn) {
      clearBtn.addEventListener('click', () => {
        if (searchInput) {
          searchInput.value = '';
          searchInput.focus();
        }
        renderCatalogue();
      });
    }

    if (viewAllTop) {
      viewAllTop.addEventListener('click', () => viewAllProducts(true));
    }

    if (viewAllBtn) {
      viewAllBtn.addEventListener('click', () => {
        const rawQuery = searchInput ? searchInput.value.trim() : '';
        const sortMode = sortSelect ? sortSelect.value : 'featured';
        const hasFilterOrSort = activeDept !== 'all' || rawQuery.length > 0 || sortMode !== 'featured';
        if (!hasFilterOrSort && showAll) {
          showAll = false;
          renderCatalogue();
        } else {
          viewAllProducts(false);
        }
      });
    }

    if (expandBtn) {
      expandBtn.addEventListener('click', () => viewAllProducts(false));
    }

    if (resetBtn) {
      resetBtn.addEventListener('click', () => viewAllProducts(false));
    }

    // Add to Basket buttons using KadambaApp shared basket state
    grid.querySelectorAll('.catalogue-add-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        const card = btn.closest('.catalogue-card');
        if (!card) return;
        const name = card.getAttribute('data-name') || 'Kadamba Item';
        const price = parseFloat(card.getAttribute('data-price') || '0');
        const originalPrice = parseFloat(card.getAttribute('data-mrp') || String(price));
        const meta = card.getAttribute('data-meta') || '';
        const image = card.getAttribute('data-image') || '';

        addItemToBasket({ name, price, originalPrice, image, meta });
        showToast(`${name} added to basket`, 'Santhe Basket');

        const labelEl = btn.querySelector('span:last-child');
        if (labelEl) {
          labelEl.textContent = 'Added ✓';
          clearTimeout(btn._addedTimer);
          btn._addedTimer = setTimeout(() => {
            labelEl.textContent = 'Add to Basket';
          }, 1100);
        }
      });
    });

    renderCatalogue();
  }

  function initGalleryLightbox() {
    const cards = document.querySelectorAll('.gallery-card');
    if (!cards.length) return;

    if (!document.getElementById('kadamba-lightbox-modal')) {
      const modalHtml = `
        <div id="kadamba-lightbox-modal" role="dialog" aria-modal="true" aria-label="Store Department Gallery Preview" class="fixed inset-0 z-[75] flex items-center justify-center p-4 bg-[#1C3B2D]/80 backdrop-blur-sm opacity-0 pointer-events-none transition-opacity duration-200">
          <div id="kadamba-lightbox-dialog" class="relative w-full max-w-3xl bg-white rounded-lg border border-[#244C3A]/15 overflow-hidden shadow-2xl transform scale-95 translate-y-4 transition-all duration-200">
            <button id="kadamba-lightbox-close" type="button" aria-label="Close preview" class="absolute top-3 right-3 z-20 w-9 h-9 rounded-md bg-[#1C3B2D]/85 text-white hover:bg-[#244C3A] flex items-center justify-center transition-colors">
              <span class="material-symbols-outlined text-[20px]">close</span>
            </button>
            <div class="w-full h-72 sm:h-96 bg-surface-container">
              <img id="kadamba-lightbox-img" src="" alt="" class="w-full h-full object-cover">
            </div>
            <div class="p-6 flex flex-col gap-1.5">
              <span id="kadamba-lightbox-badge" class="font-label-sm text-label-sm text-primary uppercase tracking-wider"></span>
              <h3 id="kadamba-lightbox-title" class="font-headline-md text-headline-md text-on-surface"></h3>
              <p id="kadamba-lightbox-desc" class="font-body-md text-body-md text-on-surface-variant"></p>
            </div>
          </div>
        </div>
      `;
      document.body.insertAdjacentHTML('beforeend', modalHtml);

      const modal = document.getElementById('kadamba-lightbox-modal');
      const close = () => {
        modal.classList.remove('open');
        document.body.style.overflow = '';
      };
      document.getElementById('kadamba-lightbox-close').addEventListener('click', close);
      modal.addEventListener('click', (e) => {
        if (e.target === modal) close();
      });
      document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && modal.classList.contains('open')) close();
      });
    }

    cards.forEach((card) => {
      card.addEventListener('click', () => {
        const bgDiv = card.querySelector('[style*="background-image"]');
        const m = bgDiv ? bgDiv.style.backgroundImage.match(/url\(["']?(.*?)["']?\)/) : null;
        const imgUrl = m ? m[1] : '';
        const badge = card.querySelector('span.uppercase')?.textContent?.trim() || 'Sirsi Store';
        const title = card.querySelector('h3')?.textContent?.trim() || 'Department';
        const desc = card.querySelector('p')?.textContent?.trim() || '';

        const imgEl = document.getElementById('kadamba-lightbox-img');
        imgEl.src = imgUrl;
        imgEl.alt = title;
        document.getElementById('kadamba-lightbox-badge').textContent = badge;
        document.getElementById('kadamba-lightbox-title').textContent = title;
        document.getElementById('kadamba-lightbox-desc').textContent = desc;

        const modal = document.getElementById('kadamba-lightbox-modal');
        modal.classList.add('open');
        document.body.style.overflow = 'hidden';
      });
    });
  }

  // ========================================================
  // 6. FOOTER NEWSLETTER & HOME INQUIRY FORM
  // ========================================================
  function initForms() {
    // Footer newsletter forms across all pages (validated + persisted via POST /api/newsletter)
    document.querySelectorAll('footer form').forEach((form) => {
      const emailInput = form.querySelector('input[type="email"]');
      const submitBtn = form.querySelector('button[type="submit"]');
      const errorBox = form.querySelector('.newsletter-error');
      const errorText = form.querySelector('.newsletter-error-text');
      const successBox = form.querySelector('.newsletter-success');
      const successText = form.querySelector('.newsletter-success-text');

      const clearFeedback = () => {
        if (errorBox) {
          errorBox.classList.add('hidden');
          errorBox.classList.remove('flex');
        }
        if (successBox) {
          successBox.classList.add('hidden');
          successBox.classList.remove('flex');
        }
        if (emailInput) {
          emailInput.setCustomValidity('');
          emailInput.removeAttribute('aria-invalid');
        }
      };

      const showError = (msg) => {
        if (errorText) errorText.textContent = msg;
        if (errorBox) {
          errorBox.classList.remove('hidden');
          errorBox.classList.add('flex');
        }
        if (emailInput) {
          emailInput.setCustomValidity(msg);
          emailInput.setAttribute('aria-invalid', 'true');
        }
      };

      if (emailInput) {
        emailInput.addEventListener('input', clearFeedback);
      }

      form.addEventListener('submit', async (e) => {
        e.preventDefault();
        clearFeedback();

        const rawEmail = emailInput ? emailInput.value.trim() : '';
        if (emailInput) emailInput.value = rawEmail;

        const isStrictEmail = /^[a-zA-Z0-9.!#$%&'*+/=?^_`{|}~-]+@[a-zA-Z0-9-]+(?:\.[a-zA-Z0-9-]+)+$/.test(rawEmail);
        if (!emailInput || !rawEmail || !isStrictEmail || !emailInput.checkValidity()) {
          showError('Please enter a valid email address (e.g., name@example.com).');
          if (emailInput) emailInput.focus();
          return;
        }

        const btnSpan = submitBtn ? submitBtn.querySelector('span:last-child') : null;
        const origLabel = btnSpan ? btnSpan.textContent : 'Subscribe';
        if (submitBtn) {
          submitBtn.disabled = true;
          if (btnSpan) btnSpan.textContent = 'Subscribing...';
        }

        try {
          const res = await fetch('/api/newsletter', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ email: rawEmail })
          });
          let data = null;
          try { data = await res.json(); } catch (_) { data = null; }

          if (!res.ok || !data || !data.ok) {
            const msg = (data && data.error) || `Server returned status ${res.status}.`;
            throw new Error(msg);
          }

          if (successText) {
            successText.textContent = data.alreadySubscribed
              ? `${data.email} is already subscribed to the Weekly Santhe Bulletin.`
              : `Thank you! ${data.email} has been subscribed (${data.id}).`;
          }
          if (successBox) {
            successBox.classList.remove('hidden');
            successBox.classList.add('flex');
          }
          showToast(
            data.alreadySubscribed ? 'This email is already subscribed.' : 'Subscribed to Weekly Santhe Bulletin!',
            'Santhe Bulletin'
          );
          if (!data.alreadySubscribed) form.reset();
        } catch (err) {
          const reason = err && err.message ? err.message : 'Server connection unavailable';
          showError(`Unable to subscribe right now (${reason}).`);
          showToast('Subscription failed. Please verify your email and try again.', 'Santhe Bulletin');
        } finally {
          if (submitBtn) {
            submitBtn.disabled = false;
            if (btnSpan) btnSpan.textContent = origLabel;
          }
        }
      });
    });

    // Home "Get in Touch" inquiry form (validated + persisted via POST /api/enquiries)
    const homeForm = document.getElementById('home-inquiry-form');
    if (homeForm) {
      const nameEl = document.getElementById('home-inq-name');
      const contactEl = document.getElementById('home-inq-email');
      const deptEl = document.getElementById('home-inq-dept');
      const msgEl = document.getElementById('home-inq-msg');
      const submitBtn = document.getElementById('home-inq-submit');
      const successBox = document.getElementById('home-inquiry-success');
      const successText = document.getElementById('home-inquiry-success-text');
      const errorBox = document.getElementById('home-inquiry-error');
      const errorText = document.getElementById('home-inquiry-error-text');

      const clearStatus = () => {
        if (successBox) {
          successBox.classList.add('hidden');
          successBox.classList.remove('flex');
        }
        if (errorBox) {
          errorBox.classList.add('hidden');
          errorBox.classList.remove('flex');
        }
      };

      const isValidEmailOrPhone = (val) => {
        if (/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(val)) return true;
        const digits = val.replace(/\D/g, '');
        return /^[\d\s+\-().]{10,18}$/.test(val) && digits.length >= 10 && digits.length <= 15;
      };

      [nameEl, contactEl, deptEl, msgEl].forEach((el) => {
        if (!el) return;
        el.addEventListener('input', () => {
          el.setCustomValidity('');
          clearStatus();
        });
        el.addEventListener('change', () => {
          el.setCustomValidity('');
          clearStatus();
        });
      });

      homeForm.addEventListener('submit', async (e) => {
        e.preventDefault();
        clearStatus();

        if (nameEl) nameEl.value = nameEl.value.trim();
        if (contactEl) contactEl.value = contactEl.value.trim();
        if (msgEl) msgEl.value = msgEl.value.trim();

        [nameEl, contactEl, deptEl, msgEl].forEach((el) => el && el.setCustomValidity(''));

        if (!homeForm.reportValidity()) return;

        const contactVal = contactEl ? contactEl.value : '';
        if (!isValidEmailOrPhone(contactVal)) {
          contactEl.setCustomValidity('Please enter a valid email address or 10-digit phone number.');
          contactEl.reportValidity();
          return;
        }

        const payload = {
          name: nameEl ? nameEl.value : '',
          contact: contactVal,
          department: deptEl ? deptEl.value : '',
          message: msgEl ? msgEl.value : ''
        };
        const deptLabel = deptEl && deptEl.selectedIndex >= 0
          ? deptEl.options[deptEl.selectedIndex].text
          : payload.department;

        const btnLabel = submitBtn ? submitBtn.querySelector('span:last-child') : null;
        const originalLabel = btnLabel ? btnLabel.textContent : 'Submit Your Inquiry';
        if (submitBtn) {
          submitBtn.disabled = true;
          if (btnLabel) btnLabel.textContent = 'Submitting...';
        }

        try {
          const res = await fetch('/api/enquiries', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(payload)
          });
          let data = null;
          try { data = await res.json(); } catch (_) { data = null; }

          if (!res.ok || !data || !data.ok) {
            const msg = (data && data.error) || `Server returned status ${res.status}.`;
            throw new Error(msg);
          }

          if (successText) {
            successText.textContent = `Thank you! Reference ${data.id} logged for ${deptLabel}.`;
          }
          if (successBox) {
            successBox.classList.remove('hidden');
            successBox.classList.add('flex');
          }
          homeForm.reset();
          showToast(`Reference ${data.id} saved for ${deptLabel}.`, 'Enquiry Submitted');
        } catch (err) {
          const reason = err && err.message ? err.message : 'Server connection unavailable';
          if (errorText) {
            errorText.textContent = `Unable to submit enquiry (${reason}). Call 08384 - 222333 or email customercare@kadambagroup.coop.`;
          }
          if (errorBox) {
            errorBox.classList.remove('hidden');
            errorBox.classList.add('flex');
          }
          showToast('Enquiry could not be submitted. Please review the form message.', 'Submission Error');
        } finally {
          if (submitBtn) {
            submitBtn.disabled = false;
            if (btnLabel) btnLabel.textContent = originalLabel;
          }
        }
      });
    }
  }

  // ========================================================
  // 7. STORES FAQ ACCORDION
  // ========================================================
  function initStoresFaq() {
    const faqCards = document.querySelectorAll('.faq-card');
    if (!faqCards.length) return;

    faqCards.forEach((card, idx) => {
      const btn = card.querySelector('.faq-toggle');
      if (!btn) return;
      card.setAttribute('data-open', idx === 0 ? 'true' : 'false');
      btn.setAttribute('aria-expanded', idx === 0 ? 'true' : 'false');

      btn.addEventListener('click', () => {
        const isOpen = card.getAttribute('data-open') === 'true';
        card.setAttribute('data-open', String(!isOpen));
        btn.setAttribute('aria-expanded', String(!isOpen));
      });
    });
  }

  // ========================================================
  // 8. FINANCIAL SERVICES SCHEME PRE-SELECTION & RD MODE
  // ========================================================
  function initFinancialEnhancements() {
    const schemeSelect = document.getElementById('scheme-select');
    if (schemeSelect) {
      document.querySelectorAll('[data-scheme-preset]').forEach((link) => {
        link.addEventListener('click', () => {
          const val = link.getAttribute('data-scheme-preset');
          if (val) schemeSelect.value = val;
        });
      });
    }
  }

  // ========================================================
  // 9. HELPERS & EXPORTS
  // ========================================================
  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function escapeAttr(str) {
    return escapeHtml(str).replace(/'/g, '&#39;');
  }

  window.KadambaApp = {
    addItemToBasket,
    openBasketDrawer,
    closeBasketDrawer,
    showToast
  };

  function boot() {
    const currentYear = String(new Date().getFullYear());
    document.querySelectorAll('.kadamba-copyright-year').forEach((el) => {
      el.textContent = currentYear;
    });
    updateBasketBadges(loadBasket());
    initHeaderEnhancements();
    initDealAndCartIntegration();
    initSupermartFeatures();
    initForms();
    initStoresFaq();
    initFinancialEnhancements();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', boot);
  } else {
    boot();
  }
})();
