/**
 * script.js – Mangalam HDPE Pipes Product Page
 * Handles: Sticky Header, Image Carousel + Zoom, App Carousel,
 *          Process Tabs, FAQ Accordion, Mobile Menu
 */

/* ──────────────────────────────────────────────────────────
   1. CAROUSEL DATA (placeholder images – replace with real ones)
────────────────────────────────────────────────────────── */
const carouselImages = [
  {
    src: 'https://images.unsplash.com/photo-1504328345606-18bbc8c9d7d1?w=800&q=80',
    alt: 'HDPE Pipe – Workers on construction site',
  },
  {
    src: 'https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?w=800&q=80',
    alt: 'HDPE Pipe – Industrial installation',
  },
  {
    src: 'https://images.unsplash.com/photo-1611280116974-f99e17849ee7?w=800&q=80',
    alt: 'HDPE Pipe – Pipeline overview',
  },
  {
    src: 'https://images.unsplash.com/photo-1590856029826-c7a73142bbf1?w=800&q=80',
    alt: 'HDPE Pipe – Coiled pipe product',
  },
  {
    src: 'https://images.unsplash.com/photo-1513828583688-c52646db42da?w=800&q=80',
    alt: 'HDPE Pipe – Blue piping system',
  },
  {
    src: 'https://images.unsplash.com/photo-1504328345606-18bbc8c9d7d1?w=800&q=80',
    alt: 'HDPE Pipe – Workers securing pipes',
  },
];

/* ──────────────────────────────────────────────────────────
   2. PRODUCT CAROUSEL INITIALISATION
────────────────────────────────────────────────────────── */
(function initCarousel() {
  const track      = document.getElementById('carouselTrack');
  const thumbsEl   = document.getElementById('carouselThumbs');
  const prevBtn    = document.getElementById('prevBtn');
  const nextBtn    = document.getElementById('nextBtn');
  const zoomOverlay = document.getElementById('zoomOverlay');
  const zoomImg    = document.getElementById('zoomImg');

  if (!track) return;

  let current = 0;

  /* Build slides */
  carouselImages.forEach((img, i) => {
    // Main slide
    const slide = document.createElement('div');
    slide.className = 'carousel__slide';
    slide.setAttribute('role', 'img');
    slide.setAttribute('aria-label', img.alt);
    slide.dataset.index = i;

    const image = document.createElement('img');
    image.src = img.src;
    image.alt = img.alt;
    image.loading = i === 0 ? 'eager' : 'lazy';
    slide.appendChild(image);

    // Hover → zoom
    slide.addEventListener('mouseenter', () => showZoom(img.src, img.alt));
    slide.addEventListener('mouseleave', hideZoom);

    track.appendChild(slide);

    // Thumbnail
    const thumb = document.createElement('div');
    thumb.className = `carousel__thumb${i === 0 ? ' active' : ''}`;
    thumb.setAttribute('role', 'button');
    thumb.setAttribute('aria-label', `View image ${i + 1}`);
    thumb.tabIndex = 0;
    thumb.dataset.index = i;

    const thumbImg = document.createElement('img');
    thumbImg.src = img.src;
    thumbImg.alt = img.alt;
    thumbImg.loading = 'lazy';
    thumb.appendChild(thumbImg);

    thumb.addEventListener('click', () => goTo(i));
    thumb.addEventListener('keydown', (e) => { if (e.key === 'Enter' || e.key === ' ') goTo(i); });

    thumbsEl.appendChild(thumb);
  });

  /* Navigation */
  function goTo(index) {
    current = (index + carouselImages.length) % carouselImages.length;
    track.style.transform = `translateX(-${current * 100}%)`;

    // Update thumb highlight
    document.querySelectorAll('.carousel__thumb').forEach((t, i) => {
      t.classList.toggle('active', i === current);
    });
  }

  prevBtn.addEventListener('click', () => goTo(current - 1));
  nextBtn.addEventListener('click', () => goTo(current + 1));

  /* Keyboard navigation */
  document.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowLeft')  goTo(current - 1);
    if (e.key === 'ArrowRight') goTo(current + 1);
    if (e.key === 'Escape')     hideZoom();
  });

  /* Touch / swipe support */
  let touchStartX = 0;
  const carouselEl = document.getElementById('carousel');
  carouselEl.addEventListener('touchstart', (e) => { touchStartX = e.changedTouches[0].screenX; }, { passive: true });
  carouselEl.addEventListener('touchend', (e) => {
    const diff = touchStartX - e.changedTouches[0].screenX;
    if (Math.abs(diff) > 40) goTo(diff > 0 ? current + 1 : current - 1);
  });

  /* Zoom */
  function showZoom(src, alt) {
    zoomImg.src = src;
    zoomImg.alt = alt;
    zoomOverlay.classList.add('active');
    zoomOverlay.setAttribute('aria-hidden', 'false');
  }

  function hideZoom() {
    zoomOverlay.classList.remove('active');
    zoomOverlay.setAttribute('aria-hidden', 'true');
  }

  // Close zoom on overlay click
  zoomOverlay.addEventListener('click', hideZoom);
})();

/* ──────────────────────────────────────────────────────────
   3. STICKY HEADER – appears after first fold scroll
────────────────────────────────────────────────────────── */
(function initStickyHeader() {
  const stickyHeader = document.getElementById('stickyHeader');
  const mainNav      = document.getElementById('mainNav');
  if (!stickyHeader || !mainNav) return;

  let prevScrollY = window.scrollY;
  const threshold  = mainNav.offsetHeight + 100; // trigger after nav is hidden

  function onScroll() {
    const currentY = window.scrollY;

    if (currentY > threshold && currentY < prevScrollY) {
      // Scrolling UP past threshold → show sticky
      stickyHeader.classList.add('visible');
      stickyHeader.setAttribute('aria-hidden', 'false');
    } else if (currentY <= threshold || currentY > prevScrollY) {
      // At top or scrolling DOWN → hide sticky
      stickyHeader.classList.remove('visible');
      stickyHeader.setAttribute('aria-hidden', 'true');
    }

    prevScrollY = currentY;
  }

  window.addEventListener('scroll', onScroll, { passive: true });
})();

/* ──────────────────────────────────────────────────────────
   4. MOBILE MENU TOGGLE
────────────────────────────────────────────────────────── */
(function initMobileMenu() {
  const hamburger     = document.getElementById('hamburgerMain');
  const mobileMenu    = document.getElementById('mobileMenu');
  const hamburgerSticky = document.getElementById('hamburger');

  if (!hamburger || !mobileMenu) return;

  function toggleMenu() {
    const isOpen = mobileMenu.classList.toggle('open');
    hamburger.setAttribute('aria-expanded', isOpen);
  }

  hamburger.addEventListener('click', toggleMenu);
  if (hamburgerSticky) hamburgerSticky.addEventListener('click', toggleMenu);

  // Close on link click
  mobileMenu.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => mobileMenu.classList.remove('open'));
  });
})();

/* ──────────────────────────────────────────────────────────
   5. MANUFACTURING PROCESS TABS
────────────────────────────────────────────────────────── */
(function initProcessTabs() {
  const tabs = document.querySelectorAll('.process-tab');
  if (!tabs.length) return;

  const processData = [
    {
      title: 'High-Grade Raw Material Selection',
      desc: 'Vacuum sizing tanks ensure precise outer diameter while internal pressure maintains perfect roundness and wall thickness uniformity.',
      bullets: ['PE100 grade material', 'Optimal molecular weight distribution'],
    },
    {
      title: 'Precision Extrusion Process',
      desc: 'State-of-the-art extruders melt the PE compound at controlled temperatures, ensuring uniform melt flow and consistent pipe wall thickness.',
      bullets: ['Temperature-controlled zones', 'High-output single-screw extruder'],
    },
    {
      title: 'Controlled Cooling System',
      desc: 'The pipe passes through a water cooling trough where precise temperature control ensures optimal crystalline structure formation.',
      bullets: ['Spray and immersion cooling', 'Temperature gradient control'],
    },
    {
      title: 'Accurate Sizing & Calibration',
      desc: 'Vacuum sizing calibration sleeves set the final outer diameter with high precision to meet international standards.',
      bullets: ['Vacuum pressure control', 'Laser diameter measurement'],
    },
    {
      title: 'Rigorous Quality Control',
      desc: 'Each pipe undergoes comprehensive quality checks including pressure testing, dimensional verification, and visual inspection.',
      bullets: ['100% pressure testing', 'Automated defect detection'],
    },
    {
      title: 'Permanent Marking & Coding',
      desc: 'Pipes are marked with key specifications using inkjet printers for clear product traceability throughout the supply chain.',
      bullets: ['IS standard compliance markings', 'Batch traceability codes'],
    },
    {
      title: 'Precision Cutting to Length',
      desc: 'Automated cutting systems cut pipes to exact specified lengths with smooth, perpendicular ends ready for installation.',
      bullets: ['Automatic length control', 'Clean, burr-free cuts'],
    },
    {
      title: 'Protective Packaging',
      desc: 'Finished pipes are bundled, strapped, and protected for transport and storage, maintaining quality until installation.',
      bullets: ['UV-resistant wrapping', 'End-cap protection'],
    },
  ];

  const titleEl   = document.getElementById('processTitle');
  const descEl    = document.getElementById('processDesc');
  const bulletsEl = document.getElementById('processBullets');

  function activateTab(index) {
    tabs.forEach(t => t.classList.remove('active'));
    tabs[index].classList.add('active');

    const data = processData[index];
    titleEl.textContent = data.title;
    descEl.textContent  = data.desc;
    bulletsEl.innerHTML = data.bullets
      .map(b => `<li><span class="check">&#10003;</span> ${b}</li>`)
      .join('');
  }

  tabs.forEach((tab, i) => {
    tab.addEventListener('click', () => activateTab(i));
  });
})();

/* ──────────────────────────────────────────────────────────
   6. APPLICATIONS CAROUSEL (industry cards)
────────────────────────────────────────────────────────── */
(function initAppCarousel() {
  const carousel = document.getElementById('appCarousel');
  const prevBtn  = document.getElementById('appPrev');
  const nextBtn  = document.getElementById('appNext');
  if (!carousel || !prevBtn) return;

  let offset = 0;

  function getCardWidth() {
    const card = carousel.querySelector('.app-card');
    if (!card) return 0;
    return card.offsetWidth + 20; // card width + gap
  }

  function getMaxOffset() {
    const cards     = carousel.querySelectorAll('.app-card');
    const visible   = window.innerWidth > 1024 ? 4 : window.innerWidth > 600 ? 2 : 1;
    const maxSteps  = Math.max(0, cards.length - visible);
    return maxSteps * getCardWidth();
  }

  function slide(dir) {
    const step = getCardWidth();
    offset += dir * step;
    offset = Math.max(0, Math.min(offset, getMaxOffset()));
    carousel.style.transform = `translateX(-${offset}px)`;
  }

  prevBtn.addEventListener('click', () => slide(-1));
  nextBtn.addEventListener('click', () => slide(1));

  // Touch support
  let touchX = 0;
  carousel.addEventListener('touchstart', e => { touchX = e.changedTouches[0].screenX; }, { passive: true });
  carousel.addEventListener('touchend', e => {
    const diff = touchX - e.changedTouches[0].screenX;
    if (Math.abs(diff) > 40) slide(diff > 0 ? 1 : -1);
  });
})();

/* ──────────────────────────────────────────────────────────
   7. FAQ ACCORDION
────────────────────────────────────────────────────────── */
(function initFAQ() {
  const faqItems = document.querySelectorAll('.faq-item');
  if (!faqItems.length) return;

  faqItems.forEach(item => {
    const btn = item.querySelector('.faq-question');
    const icon = item.querySelector('.faq-icon');

    btn.addEventListener('click', () => {
      const isOpen = item.classList.contains('open');

      // Close all
      faqItems.forEach(i => {
        i.classList.remove('open');
        const ic = i.querySelector('.faq-icon');
        if (ic) ic.textContent = '⌄';
      });

      // Toggle clicked
      if (!isOpen) {
        item.classList.add('open');
        if (icon) icon.textContent = '⌃';
      }
    });

    btn.setAttribute('aria-expanded', item.classList.contains('open'));
  });
})();

/* ──────────────────────────────────────────────────────────
   8. SCROLL REVEAL (simple IntersectionObserver)
────────────────────────────────────────────────────────── */
(function initScrollReveal() {
  // Add fade-up class to key sections
  const targets = document.querySelectorAll(
    '.feature-card, .portfolio-card, .testimonial-card, .resource-item, .app-card'
  );

  const style = document.createElement('style');
  style.textContent = `
    .reveal { opacity: 0; transform: translateY(28px); transition: opacity 0.5s ease, transform 0.5s ease; }
    .reveal.visible { opacity: 1; transform: none; }
  `;
  document.head.appendChild(style);

  targets.forEach((el, i) => {
    el.classList.add('reveal');
    el.style.transitionDelay = `${(i % 3) * 80}ms`;
  });

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12 }
  );

  targets.forEach(el => observer.observe(el));
})();

/* ──────────────────────────────────────────────────────────
   9. DOWNLOAD FULL TECHNICAL DATASHEET BUTTON
────────────────────────────────────────────────────────── */
(function initDownloadDatasheet() {
  const btn = document.getElementById('downloadDatasheet');
  if (!btn) return;

  btn.addEventListener('click', function (e) {
    e.preventDefault();

    const originalHTML = btn.innerHTML;

    // Show loading spinner state
    btn.classList.add('downloading');
    btn.innerHTML = `
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none"
        stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"
        style="animation:spin 0.8s linear infinite;width:19px;height:19px;">
        <path d="M21 12a9 9 0 1 1-6.219-8.56"/>
      </svg>
      Preparing Download…`;

    // Inject spinner keyframe once
    if (!document.getElementById('spinStyle')) {
      const s = document.createElement('style');
      s.id = 'spinStyle';
      s.textContent = '@keyframes spin { to { transform: rotate(360deg); } }';
      document.head.appendChild(s);
    }

    setTimeout(() => {
      // Build datasheet text content
      const content = [
        'MANGALAM HDPE PIPES',
        'Full Technical Datasheet',
        '=========================================',
        '',
        'Product      : Premium HDPE Pipes & Coils for Modern Infrastructure',
        'Category     : Two For One Twister',
        'Certifications: BIS Certified | ISO Certified | CE Certified',
        '',
        '-----------------------------------------',
        'TECHNICAL SPECIFICATIONS',
        '-----------------------------------------',
        'Parameter                  | Specification',
        '-----------------------------------------',
        'Pipe Diameter Range        | 20mm to 1600mm (3/4" to 63")',
        'Pressure Ratings           | PN 2.5, PN 4, PN 6, PN 8, PN 10, PN 12.5, PN 16',
        'Standard Dimension Ratio   | SDR 33, SDR 26, SDR 21, SDR 17, SDR 13.6, SDR 11',
        'Operating Temperature      | -40°C to +80°C (-40°F to +176°F)',
        'Service Life               | 50+ Years (at 20°C, PN 10)',
        'Material Density           | 0.95 – 0.96 g/cm³',
        'Certification Standards    | IS 5984, ISO 4427, ASTM D3035',
        '',
        '-----------------------------------------',
        'KEY FEATURES',
        '-----------------------------------------',
        '• Leak-Proof Fusion Joints',
        '• Superior Chemical Resistance',
        '• 50+ Year Service Life',
        '• Flexible Installation',
        '• UV & Weather Resistant',
        '• Environmentally Sustainable',
        '',
        '-----------------------------------------',
        'PRICING',
        '-----------------------------------------',
        'Price Range : ₹4,80,000 – ₹7,90,000',
        'Shipping    : 6–12 days',
        'Returns     : Within 7 days',
        '',
        '-----------------------------------------',
        'CONTACT',
        '-----------------------------------------',
        'Address : 2126, Road No. 2, GIDC Sachin, Surat – 394 230, Gujarat, India',
        'Phone   : +91-XXX-XXX-XXXX',
        'Email   : info@meeraind.com',
        'Support : support@meeraind.com',
        '',
        '=========================================',
        '© 2025 Mangalam HDPE Pipes. All Rights Reserved.',
      ].join('\n');

      // Trigger browser download
      const blob = new Blob([content], { type: 'text/plain;charset=utf-8' });
      const url  = URL.createObjectURL(blob);
      const a    = document.createElement('a');
      a.href     = url;
      a.download = 'Mangalam_HDPE_Technical_Datasheet.txt';
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      URL.revokeObjectURL(url);

      // Show success state
      btn.classList.remove('downloading');
      btn.innerHTML = `
        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none"
          stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"
          style="width:19px;height:19px;">
          <path d="M20 6L9 17l-5-5"/>
        </svg>
        Downloaded Successfully!`;
      btn.style.borderColor = '#4ade80';
      btn.style.color = '#4ade80';

      // Reset after 3 seconds
      setTimeout(() => {
        btn.innerHTML = originalHTML;
        btn.style.borderColor = '';
        btn.style.color = '';
      }, 3000);

    }, 1200); // simulate brief loading
  });
})();

/* ──────────────────────────────────────────────────────────
   10. CATALOGUE FORM – basic validation
────────────────────────────────────────────────────────── */
(function initCatalogueForm() {
  const form = document.querySelector('.catalogue-cta__form');
  if (!form) return;

  const input = form.querySelector('input[type="email"]');
  const btn   = form.querySelector('.btn-primary');

  btn.addEventListener('click', () => {
    if (!input || !input.value.includes('@')) {
      input.style.borderColor = '#e11d48';
      input.focus();
      return;
    }
    input.style.borderColor = '#22c55e';
    btn.textContent = 'Sent! ✓';
    btn.style.background = '#166534';
    setTimeout(() => {
      btn.textContent = 'Request Catalogue';
      btn.style.background = '';
      input.value = '';
      input.style.borderColor = '';
    }, 3000);
  });
})();