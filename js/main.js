/* ==========================================================================
   Address — द Bungalow | Vanilla JS Motion & Interaction Engine
   Replicates vivmgmt.com choreography with zero framework dependencies
   ========================================================================== */

(function () {
  'use strict';

  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const mainEl = document.getElementById('main-content');
  const mainInner = document.querySelector('.main');
  const pageType = document.body.dataset.page || 'home';

  function clamp(val, min, max) {
    return Math.min(max, Math.max(min, val));
  }

  function lerp(a, b, t) {
    return a + (b - a) * t;
  }

  /* --------------------------------------------------------------------------
     1. Smooth Page Fade-In
     -------------------------------------------------------------------------- */
  if (mainInner) {
    requestAnimationFrame(function () {
      mainInner.classList.add('is-ready');
    });
  }

  /* --------------------------------------------------------------------------
     2. Mobile Menu Drawer Toggle
     -------------------------------------------------------------------------- */
  (function initMobileMenu() {
    const burger = document.getElementById('js-burger');
    const mobileMenu = document.getElementById('js-mobile-menu');
    if (!burger || !mobileMenu) return;

    function closeMenu() {
      document.body.classList.remove('is-menu-open');
      burger.setAttribute('aria-expanded', 'false');
      mobileMenu.setAttribute('aria-hidden', 'true');
    }

    burger.addEventListener('click', function () {
      const open = !document.body.classList.contains('is-menu-open');
      document.body.classList.toggle('is-menu-open', open);
      burger.setAttribute('aria-expanded', String(open));
      mobileMenu.setAttribute('aria-hidden', String(!open));
    });

    mobileMenu.querySelectorAll('a, button').forEach(function (el) {
      el.addEventListener('click', closeMenu);
    });

    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape') closeMenu();
    });
  })();

  /* --------------------------------------------------------------------------
     3. Full-Screen Experiences Overlay
     -------------------------------------------------------------------------- */
  (function initExperiencesOverlay() {
    const toggleBtn = document.getElementById('js-navbar-experiences-toggle');
    const mobileTrigger = document.getElementById('js-mobile-experiences-trigger');
    const overlay = document.getElementById('js-experiences-overlay');
    const closeBtn = document.getElementById('js-experiences-close');
    if (!overlay || !closeBtn) return;

    const items = Array.from(overlay.querySelectorAll('.c-experiences__scroll-item'));
    const pillars = Array.from(overlay.querySelectorAll('[data-pillar]')).filter(function (el) {
      return el.tagName.toLowerCase() === 'span';
    });

    function setActiveItem(activeItem) {
      items.forEach(function (item) {
        item.setAttribute('data-active', item === activeItem ? 'true' : 'false');
      });

      if (!activeItem) {
        overlay.style.backgroundColor = '';
        pillars.forEach(function (p) { p.classList.remove('is-inactive'); });
        return;
      }

      const bg = activeItem.dataset.color || '';
      const pillar = activeItem.dataset.pillar || '';
      if (bg) overlay.style.backgroundColor = bg;
      pillars.forEach(function (p) {
        p.classList.toggle('is-inactive', p.dataset.pillar !== pillar);
      });
    }

    function openOverlay() {
      document.documentElement.classList.add('is-experiences');
      overlay.classList.add('is-open');
      overlay.setAttribute('aria-hidden', 'false');
      if (toggleBtn) toggleBtn.setAttribute('aria-expanded', 'true');
      if (items[0]) setActiveItem(items[0]);
    }

    function closeOverlay() {
      document.documentElement.classList.remove('is-experiences');
      overlay.classList.remove('is-open');
      overlay.setAttribute('aria-hidden', 'true');
      if (toggleBtn) toggleBtn.setAttribute('aria-expanded', 'false');
      setActiveItem(null);
    }

    if (toggleBtn) toggleBtn.addEventListener('click', openOverlay);
    if (mobileTrigger) mobileTrigger.addEventListener('click', openOverlay);
    closeBtn.addEventListener('click', closeOverlay);

    items.forEach(function (item) {
      item.addEventListener('mouseenter', function () { setActiveItem(item); });
      item.addEventListener('focusin', function () { setActiveItem(item); });
    });

    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && overlay.classList.contains('is-open')) {
        closeOverlay();
      }
    });
  })();

  /* --------------------------------------------------------------------------
     4. Progressive Image Fade-In
     -------------------------------------------------------------------------- */
  function revealImageWhenReady(img) {
    if (!img) return;
    function markLoaded() {
      img.classList.add('is-loaded');
    }
    if (img.complete && img.naturalWidth > 0) {
      markLoaded();
    } else {
      img.addEventListener('load', markLoaded, { once: true });
      img.addEventListener('error', markLoaded, { once: true });
    }
  }

  /* --------------------------------------------------------------------------
     5. Home Hero Crest Reveal, 5-Col Showcase & Strapline
     -------------------------------------------------------------------------- */
  if (pageType === 'home') {
    (function initHomeHeroAndShowcase() {
      const heroRect = document.getElementById('clip-hero-rect');
      const heroRow = document.getElementById('js-hero-logo-row');
      const heroTagline = document.getElementById('js-hero-tagline');
      const parallaxWrap = document.getElementById('js-home-parallax');
      const parallaxInner = document.getElementById('js-home-parallax-inner');
      const galleryEl = document.getElementById('js-home-gallery');

      const pillarsData = [
        {
          title: 'Crafted Coffee',
          sub: 'Slow-Drip & Iced',
          href: './pages/menu.html?filter=coffee',
          media: [
            { src: './assets/images/espresso_coldbrew_bar.png', alt: 'Slow-drip cold brew tower & espresso bar inside Address — द Bungalow' },
            { src: './assets/images/iced_espresso.png', alt: 'Iced espresso on the rocks at Address — द Bungalow' },
            { src: './assets/images/matcha_salted_coffee.png', alt: 'Salted Vietnamese iced coffee & matcha pairing' }
          ]
        },
        {
          title: 'Matcha Bar',
          sub: 'Ceremonial & Blue Pea',
          href: './pages/menu.html?filter=matcha',
          media: [
            { src: './assets/images/blue_pea_matcha.png', alt: 'Iced Blue Pea Matcha Latte — Menu Trials Series #01' },
            { src: './assets/images/ceremonial_matcha.png', alt: 'Ceremonial Grade Iced Matcha in stoneware cup' },
            { src: './assets/images/strawberry_matcha_tiramisu.png', alt: 'Strawberry Matcha Tiramisu in glass bowl' }
          ]
        },
        {
          title: 'The Bungalow',
          sub: 'SB Road, Pune',
          href: './pages/visit.html',
          isCenter: true,
          media: [
            { src: './assets/images/bungalow_exterior.png', alt: 'Address — द Bungalow exterior facade, glass corner & tropical palms' },
            { src: './assets/images/bungalow_night_sign.png', alt: 'Illuminated Address — द Bungalow signboard tucked among palms' },
            { src: './assets/images/signboard.png', alt: 'ADDRESS द BUNGALOW entrance sign at night' }
          ]
        },
        {
          title: 'Goan & Brunch',
          sub: 'Chef Kitchen',
          href: './pages/menu.html?filter=goan',
          media: [
            { src: './assets/images/goan_ros_omelette.png', alt: 'Goan Ros Omelette & fresh local poi' },
            { src: './assets/images/pesto_omelette.png', alt: 'Pesto & Cream Cheese Omelette — Menu Trials Series #03' },
            { src: './assets/images/avocado_burrata_poi.png', alt: 'Avocado & Burrata Sourdough Toast with stuffed poi and chips' }
          ]
        },
        {
          title: 'Desserts & Tables',
          sub: 'Bakery & Courtyard',
          href: './pages/menu.html?filter=european',
          media: [
            { src: './assets/images/coconut_tiramisu.png', alt: 'Coconut Tiramisu — Menu Trials Series #02' },
            { src: './assets/images/tiramisu_brioche.png', alt: 'Mascarpone Tiramisu Brioche dusted with cocoa' },
            { src: './assets/images/bungalow_brunch_table.png', alt: 'Bungalow brunch spread with skillet cookie and citrus salad' }
          ]
        }
      ];

      if (galleryEl) {
        pillarsData.forEach(function (colData, idx) {
          const col = document.createElement('div');
          col.className = 'c-home__gallery-col' + (colData.isCenter ? ' c-home__gallery-col--center' : '');

          const item = document.createElement('a');
          item.className = 'c-home__gallery-item';
          item.href = colData.href;
          item.dataset.col = String(idx + 1);

          colData.media.slice(0, 3).forEach(function (m, mIdx) {
            const wrap = document.createElement('div');
            wrap.className = 'c-home__gallery-media-wrap';

            const img = document.createElement('img');
            img.className = 'c-home__gallery-media';
            img.src = m.src;
            img.alt = m.alt;
            if (mIdx > 0) img.loading = 'lazy';
            wrap.appendChild(img);
            item.appendChild(wrap);
          });

          const caption = document.createElement('span');
          caption.className = 'c-home__gallery-item-name';
          caption.innerHTML =
            '<span>' + colData.title + '</span><span class="c-home__gallery-item-sub">' + colData.sub + '</span>';
          item.appendChild(caption);

          col.appendChild(item);
          galleryEl.appendChild(col);
        });
      }

      // Hero SVG clip-path wipe + gentle reveal
      const galleryImgs = Array.from(document.querySelectorAll('.c-home__gallery-media'));
      if (prefersReducedMotion) {
        if (heroRect) heroRect.setAttribute('width', '540');
        if (heroTagline) heroTagline.classList.add('is-visible');
        galleryImgs.forEach(revealImageWhenReady);
      } else {
        if (parallaxWrap) {
          parallaxWrap.style.transform = 'scale(1.06) translateY(2vh)';
          parallaxWrap.style.transition = 'transform 1.3s cubic-bezier(0.16, 1, 0.3, 1)';
        }
        if (heroRow) {
          heroRow.style.transform = 'scale(1.04) translateY(1vh)';
          heroRow.style.transition = 'transform 1.3s cubic-bezier(0.16, 1, 0.3, 1)';
        }

        const wipeStart = performance.now() + 160;
        const wipeDuration = 1250;
        function animateHeroWipe(now) {
          const elapsed = now - wipeStart;
          if (elapsed < 0) {
            requestAnimationFrame(animateHeroWipe);
            return;
          }
          const t = clamp(elapsed / wipeDuration, 0, 1);
          const eased = t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
          if (heroRect) heroRect.setAttribute('width', (540 * eased).toFixed(2));
          if (t < 1) {
            requestAnimationFrame(animateHeroWipe);
          } else if (heroTagline) {
            heroTagline.classList.add('is-visible');
          }
        }
        requestAnimationFrame(animateHeroWipe);

        setTimeout(function () {
          if (parallaxWrap) parallaxWrap.style.transform = 'scale(1) translateY(0)';
          if (heroRow) heroRow.style.transform = 'scale(1) translateY(0)';
          galleryImgs.forEach(revealImageWhenReady);
        }, 200);
      }

      // Desktop horizontal pointer-pan & differential vertical column parallax
      if (parallaxWrap && parallaxInner && !prefersReducedMotion) {
        let currentX = 0;
        let targetX = 0;
        let centerX = 0;
        let maxPanX = 0;
        let dragMoved = false;
        let pointerDownX = 0;

        function measurePan() {
          if (window.matchMedia('(max-width: 991.98px)').matches) {
            parallaxInner.style.transform = '';
            return;
          }
          maxPanX = Math.max(0, parallaxInner.scrollWidth - parallaxWrap.clientWidth);
          centerX = -maxPanX / 2;
          currentX = centerX;
          targetX = centerX;
          parallaxInner.style.transform = 'translate3d(' + currentX.toFixed(2) + 'px, 0, 0)';
        }

        measurePan();
        window.addEventListener('resize', measurePan, { passive: true });

        parallaxWrap.addEventListener('mousemove', function (e) {
          if (window.matchMedia('(max-width: 991.98px)').matches) return;
          const rect = parallaxWrap.getBoundingClientRect();
          const ratio = clamp((e.clientX - rect.left) / rect.width, 0, 1);
          targetX = -maxPanX * ratio;
        }, { passive: true });

        parallaxWrap.addEventListener('mouseleave', function () {
          targetX = centerX;
        }, { passive: true });

        parallaxWrap.addEventListener('pointerdown', function (e) {
          pointerDownX = e.clientX;
          dragMoved = false;
        });
        parallaxWrap.addEventListener('pointermove', function (e) {
          if (Math.abs(e.clientX - pointerDownX) > 6) dragMoved = true;
        });
        parallaxWrap.addEventListener('click', function (e) {
          if (dragMoved) e.preventDefault();
        });

        const colItems = Array.from(document.querySelectorAll('.c-home__gallery-item'));
        const colSpeeds = [0.05, -0.06, 0.02, -0.06, 0.05];

        function rafLoop() {
          if (!window.matchMedia('(max-width: 991.98px)').matches) {
            currentX = lerp(currentX, targetX, 0.055);
            parallaxInner.style.transform = 'translate3d(' + currentX.toFixed(2) + 'px, 0, 0)';
          }
          if (mainEl) {
            const sy = mainEl.scrollTop;
            colItems.forEach(function (el, idx) {
              const offset = clamp(sy * colSpeeds[idx % colSpeeds.length], -72, 72);
              el.style.transform = 'translate3d(0, ' + offset.toFixed(2) + 'px, 0)';
            });
          }
          requestAnimationFrame(rafLoop);
        }
        requestAnimationFrame(rafLoop);
      }

      // Scroll-scrubbed Word & Character Strapline Reveal
      const straplineEl = document.getElementById('js-strapline');
      if (straplineEl) {
        const rawText = straplineEl.textContent.trim();
        const italicWords = new Set(['specialty', 'coffee', 'crafted', 'dining.', 'calm', 'bungalow', 'slow', 'mornings,', 'focused', 'work,', 'open-air', 'evenings.']);
        const words = rawText.split(/\s+/);
        const chars = [];
        straplineEl.innerHTML = '';

        words.forEach(function (word, wIdx) {
          const wSpan = document.createElement('span');
          wSpan.className = 'c-home__strapline-word';
          if (italicWords.has(word.toLowerCase())) {
            wSpan.style.fontStyle = 'italic';
          }
          Array.from(word).forEach(function (ch) {
            const cSpan = document.createElement('span');
            cSpan.className = 'c-home__strapline-char';
            cSpan.textContent = ch;
            if (!prefersReducedMotion) {
              cSpan.dataset.rot = String((Math.random() * 28 - 14).toFixed(2));
              cSpan.style.opacity = '0.08';
              cSpan.style.transform = 'scale(0.68) rotate(' + cSpan.dataset.rot + 'deg)';
            }
            chars.push(cSpan);
            wSpan.appendChild(cSpan);
          });
          straplineEl.appendChild(wSpan);
          if (wIdx < words.length - 1) straplineEl.appendChild(document.createTextNode(' '));
        });

        if (!prefersReducedMotion && mainEl) {
          function updateStrapline() {
            const rect = straplineEl.getBoundingClientRect();
            const vh = window.innerHeight;
            const progress = clamp((vh - rect.top) / (vh * 0.78 + rect.height * 0.5), 0, 1);
            const total = chars.length;

            chars.forEach(function (cSpan, idx) {
              const start = (idx / total) * 0.65;
              const local = clamp((progress - start) / 0.35, 0, 1);
              const eased = 1 - Math.pow(1 - local, 3);
              const rot = parseFloat(cSpan.dataset.rot || '0') * (1 - eased);
              const sc = lerp(0.68, 1, eased);
              cSpan.style.opacity = lerp(0.08, 1, eased).toFixed(3);
              cSpan.style.transform = 'scale(' + sc.toFixed(3) + ') rotate(' + rot.toFixed(2) + 'deg)';
            });
          }

          mainEl.addEventListener('scroll', updateStrapline, { passive: true });
          window.addEventListener('resize', updateStrapline, { passive: true });
          updateStrapline();
        }
      }

      // Interactive Menu Category Tabs on Home Page
      const homeTabs = Array.from(document.querySelectorAll('#js-home-menu-tabs .c-menu-tab'));
      const homeCards = Array.from(document.querySelectorAll('#js-home-menu-grid .c-menu-card'));
      if (homeTabs.length && homeCards.length) {
        homeTabs.forEach(function (tab) {
          tab.addEventListener('click', function () {
            const cat = tab.dataset.filter || 'all';
            homeTabs.forEach(function (t) {
              const active = t === tab;
              t.classList.toggle('is-active', active);
              t.setAttribute('aria-selected', String(active));
            });
            homeCards.forEach(function (card) {
              card.style.display = (cat === 'all' || card.dataset.category === cat) ? '' : 'none';
            });
          });
        });
      }
    })();
  }

  /* --------------------------------------------------------------------------
     6. Menu Page Filter Drawer & Category Tabs
     -------------------------------------------------------------------------- */
  if (pageType === 'menu') {
    (function initMenuFilters() {
      const toggleBtn = document.getElementById('js-menu-filter-toggle');
      const filterDrawer = document.getElementById('js-menu-filters');
      const filterSymbol = document.getElementById('js-filter-symbol');
      const filterBtns = Array.from(document.querySelectorAll('#js-menu-tabs .c-menu-tab'));
      const cards = Array.from(document.querySelectorAll('#js-menu-grid .c-menu-card'));
      const countEl = document.getElementById('js-menu-count');

      if (toggleBtn && filterDrawer && filterSymbol) {
        toggleBtn.addEventListener('click', function () {
          const isOpen = filterDrawer.classList.toggle('is-open');
          toggleBtn.setAttribute('aria-expanded', String(isOpen));
          filterSymbol.textContent = isOpen ? '−' : '+';
        });
      }

      function applyFilter(cat) {
        let visibleCount = 0;
        cards.forEach(function (card) {
          const show = cat === 'all' || card.dataset.category === cat;
          card.style.display = show ? '' : 'none';
          if (show) visibleCount += 1;
        });
        if (countEl) countEl.textContent = '(' + visibleCount + ')';
        filterBtns.forEach(function (btn) {
          const active = btn.dataset.filter === cat;
          btn.classList.toggle('is-active', active);
          btn.setAttribute('aria-selected', String(active));
        });
      }

      filterBtns.forEach(function (btn) {
        btn.addEventListener('click', function () {
          applyFilter(btn.dataset.filter || 'all');
        });
      });

      const params = new URLSearchParams(window.location.search);
      const initial = params.get('filter');
      if (initial && ['coffee', 'matcha', 'goan', 'european'].includes(initial)) {
        applyFilter(initial);
      }
    })();
  }

  /* --------------------------------------------------------------------------
     7. Click-to-Zoom Lightbox Modal
     -------------------------------------------------------------------------- */
  (function initLightbox() {
    const lightbox = document.getElementById('js-zoom-lightbox');
    const zoomImg = document.getElementById('js-zoom-img');
    const zoomCaption = document.getElementById('js-zoom-caption');
    const closeBtn = document.getElementById('js-zoom-close');
    if (!lightbox || !zoomImg || !zoomCaption) return;

    function openLightbox(src, caption) {
      zoomImg.src = src;
      zoomImg.alt = caption || 'Address — द Bungalow detail';
      zoomCaption.textContent = caption || '';
      lightbox.classList.add('is-open');
      lightbox.setAttribute('aria-hidden', 'false');
    }

    function closeLightbox() {
      lightbox.classList.remove('is-open');
      lightbox.setAttribute('aria-hidden', 'true');
      zoomImg.src = '';
    }

    document.addEventListener('click', function (e) {
      const trigger = e.target.closest('[data-zoom-src]');
      if (!trigger) return;
      e.preventDefault();
      openLightbox(trigger.dataset.zoomSrc, trigger.dataset.zoomCaption);
    });

    lightbox.addEventListener('click', function (e) {
      if (e.target === lightbox || e.target === closeBtn) closeLightbox();
    });

    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && lightbox.classList.contains('is-open')) closeLightbox();
    });
  })();

  /* --------------------------------------------------------------------------
     8. Full-Viewport Footer Parallax, Crest Wipe & Cursor Hover-Reveal
     -------------------------------------------------------------------------- */
  (function initFooterEffects() {
    const footer = document.querySelector('[data-footer-parallax]');
    const footerInner = document.querySelector('[data-footer-parallax-inner]');
    const footerDark = document.querySelector('[data-footer-parallax-dark]');
    const footerRect = document.getElementById('clip-footer-rect');

    if (footer && mainEl && !prefersReducedMotion) {
      function onScrollFooter() {
        const rect = footer.getBoundingClientRect();
        const vh = window.innerHeight;
        const progress = clamp((vh - rect.top) / vh, 0, 1);

        if (footerInner) {
          const yPct = lerp(-25, 0, progress);
          footerInner.style.transform = 'translate3d(0, ' + yPct.toFixed(2) + '%, 0)';
        }
        if (footerDark) {
          footerDark.style.opacity = lerp(0.18, 0.05, progress).toFixed(3);
        }

        document.documentElement.classList.toggle('is-nav-hidden', progress > 0.52);
      }

      mainEl.addEventListener('scroll', onScrollFooter, { passive: true });
      window.addEventListener('resize', onScrollFooter, { passive: true });
      onScrollFooter();
    }

    // Footer SVG logo wipe reveal
    if (footerRect) {
      if (prefersReducedMotion || !('IntersectionObserver' in window)) {
        footerRect.setAttribute('width', '540');
      } else {
        const logoObserver = new IntersectionObserver(
          function (entries) {
            entries.forEach(function (entry) {
              if (!entry.isIntersecting) return;
              logoObserver.disconnect();
              const start = performance.now();
              const dur = 1300;
              function wipeFooterLogo(now) {
                const t = clamp((now - start) / dur, 0, 1);
                const eased = t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
                footerRect.setAttribute('width', (540 * eased).toFixed(2));
                if (t < 1) requestAnimationFrame(wipeFooterLogo);
              }
              requestAnimationFrame(wipeFooterLogo);
            });
          },
          { root: mainEl || null, threshold: 0.1 }
        );
        logoObserver.observe(footerRect.closest('svg'));
      }
    }

    // Cursor-following .hover-reveal preview on footer experience links
    const previewLinks = Array.from(document.querySelectorAll('.c-footer__links-link[data-img]'));
    if (previewLinks.length && footer && !window.matchMedia('(hover: none)').matches) {
      const revealBox = document.createElement('div');
      revealBox.className = 'hover-reveal';
      revealBox.innerHTML = '<div class="hover-reveal__inner"><div class="hover-reveal__img"></div></div>';
      document.body.appendChild(revealBox);
      const imgDiv = revealBox.querySelector('.hover-reveal__img');

      function positionPreview(e) {
        const top = Math.min(window.innerHeight - 315, e.clientY + 20);
        const left = Math.min(window.innerWidth - 240, e.clientX + 20);
        revealBox.style.top = top + 'px';
        revealBox.style.left = left + 'px';
      }

      previewLinks.forEach(function (link) {
        link.addEventListener('mouseenter', function (e) {
          imgDiv.style.backgroundImage = 'url("' + link.dataset.img + '")';
          positionPreview(e);
          revealBox.classList.add('is-active');
          if (link.dataset.color) footer.style.backgroundColor = link.dataset.color;
        });

        link.addEventListener('mousemove', positionPreview, { passive: true });

        link.addEventListener('mouseleave', function () {
          revealBox.classList.remove('is-active');
          footer.style.backgroundColor = '';
        });
      });
    }
  })();

  /* --------------------------------------------------------------------------
     9. Visit Us Reservation Form Validation & Confirmation
     -------------------------------------------------------------------------- */
  if (pageType === 'visit') {
    (function initReservationForm() {
      const form = document.getElementById('js-reserve-form');
      const statusEl = document.getElementById('js-reserve-status');
      const dateInput = document.getElementById('res-date');
      if (!form || !statusEl) return;

      if (dateInput && !dateInput.value) {
        const tomorrow = new Date(Date.now() + 86400000);
        tomorrow.setHours(11, 0, 0, 0);
        dateInput.value = tomorrow.toISOString().slice(0, 16);
      }

      form.addEventListener('submit', function (e) {
        e.preventDefault();
        const name = (document.getElementById('res-name').value || '').trim();
        const phone = (document.getElementById('res-phone').value || '').trim();
        const dt = (document.getElementById('res-date').value || '').trim();
        const guests = document.getElementById('res-guests').value;
        const zone = document.getElementById('res-zone').value;

        if (!name || phone.length < 7 || !dt) {
          statusEl.textContent = 'Please enter your name, a valid phone number, and preferred date & time.';
          statusEl.classList.add('is-visible');
          return;
        }

        const code = 'ATB-' + Math.floor(1000 + Math.random() * 9000);
        statusEl.textContent =
          'Table request ' +
          code +
          ' noted for ' +
          name +
          ' (' +
          guests +
          ' · ' +
          zone +
          '). Show this code at the SB Road reception or DM @address.pune to modify.';
        statusEl.classList.add('is-visible');
        form.reset();
      });
    })();
  }
})();
