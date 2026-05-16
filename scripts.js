// MEGA MENU INJECTION
const _menuLink = document.querySelector('.nav-links a[href="menue.html"]');
if (_menuLink) {
  const menuLi = _menuLink.parentElement;
  menuLi.classList.add('has-mega');
  menuLi.insertAdjacentHTML('beforeend', `
    <div class="mega" id="megaMenu">
      <div class="mega-grid">

        <div class="mega-col">
          <div class="mega-col-header">
            <span class="mega-col-num">I.</span><span class="mega-col-title">Basics</span>
            <span class="mega-col-sub">Regional · Nachhaltig</span>
          </div>
          <div class="mega-cat">
            <span class="mega-cat-label">A · Klassiker</span>
            <ul class="mega-list">
              <li><a href="klassisches-bueffet-1.html">Klassisches Büffet 1</a></li>
              <li><a href="klassisches-bueffet-2.html">Klassisches Büffet 2</a></li>
              <li><a href="koelsches-bueffet.html">Kölsches Büffet</a></li>
              <li><a href="rustikales-bueffet.html">Rustikales Büffet</a></li>
            </ul>
          </div>
          <div class="mega-cat">
            <span class="mega-cat-label">B · International</span>
            <ul class="mega-list">
              <li><a href="mediterranes-bueffet.html">Mediterranes Büffet</a></li>
              <li><a href="asiatisches-bueffet.html">Asiabüffet</a></li>
              <li><a href="tapas-bueffet.html">Kalt-Warme Tapas</a></li>
              <li><a href="laenderbueffets.html">Länderbüffets</a></li>
            </ul>
          </div>
          <div class="mega-cat">
            <span class="mega-cat-label">C · Specials</span>
            <ul class="mega-list">
              <li><a href="grillbueffet.html">Grillbüffet</a></li>
              <li><a href="live-cooking-bueffet.html">Live Cooking</a></li>
              <li><a href="flying-bueffet.html">Flying Büffet</a></li>
              <li><a href="streetfood-bueffet.html">Streetfood-Büffet</a></li>
              <li><a href="kinder-bueffet.html">Kinderbüffet</a></li>
              <li><a href="mottobueffets.html">Mottobüffets</a></li>
            </ul>
          </div>
        </div>

        <div class="mega-col">
          <div class="mega-col-header">
            <span class="mega-col-num">II.</span><span class="mega-col-title">Komfort</span>
            <span class="mega-col-sub">Fitness · Healthy</span>
          </div>
          <div class="mega-cat">
            <ul class="mega-list">
              <li><a href="bowls.html">Bowls</a></li>
              <li><a href="healthy-snacks.html">Healthy Snacks</a></li>
              <li><a href="green-detox-bueffet.html">Green Detox Büffet</a></li>
              <li><a href="mediterrane-balance.html">Mediterrane Balance</a></li>
              <li><a href="ayurveda-light.html">Ayurveda Light</a></li>
              <li><a href="regional-clean.html">Regional &amp; Clean</a></li>
            </ul>
          </div>
          <div class="mega-cat">
            <ul class="mega-list">
              <li><a href="protein-bueffet.html">Protein-Büffet</a></li>
              <li><a href="protein-fingerfood-1.html">Protein Fingerfood ①</a></li>
              <li><a href="protein-fingerfood-2.html">Protein Fingerfood ②</a></li>
              <li><a href="protein-fruehstueck.html">Protein Frühstück</a></li>
            </ul>
          </div>
          <div class="mega-cat">
            <ul class="mega-list">
              <li><a href="vegetarisches-fingerfoodbueffet.html">Vegetarisches Fingerfood</a></li>
              <li><a href="vegetarisches-veganes-bueffet.html">Vegetarisch-Veganes Büffet</a></li>
              <li><a href="veganes-grillbueffet.html">Veganes Grillbüffet</a></li>
              <li><a href="glutenfreies-bueffet.html">Glutenfreies Büffet</a></li>
              <li><a href="laktosefreies-bueffet.html">Laktosefreies Büffet</a></li>
            </ul>
          </div>
        </div>

        <div class="mega-col">
          <div class="mega-col-header">
            <span class="mega-col-num">III.</span><span class="mega-col-title">Business</span>
            <span class="mega-col-sub">Premium · Hochwertig</span>
          </div>
          <div class="mega-cat">
            <ul class="mega-list">
              <li><a href="fingerfood-bueffet-1.html">Fingerfood Büffet ①</a></li>
              <li><a href="fingerfood-bueffet-2.html">Fingerfood Büffet ②</a></li>
              <li><a href="fingerfood-bueffet-3.html">Fingerfood Büffet ③</a></li>
              <li><a href="koelsch-mediterrane-fingerfood.html">Kölsch-mediterrane Fingerfood</a></li>
              <li><a href="snacks-tagungen.html">Snacks für Tagungen</a></li>
            </ul>
          </div>
        </div>

      </div>
      <div class="mega-footer">
        <a href="menue.html" class="mega-cta">Komplettes Menü ansehen <span class="arrow"></span></a>
      </div>
    </div>
  `);

  const megaPanel = menuLi.querySelector('.mega');
  const closeMega = () => {
    megaPanel.classList.add('force-close');
    setTimeout(() => megaPanel.classList.remove('force-close'), 600);
  };
  megaPanel.querySelectorAll('a').forEach(a => a.addEventListener('click', closeMega));
  _menuLink.addEventListener('click', closeMega);
}

// MENU CARD EXPAND
document.querySelectorAll('.menu-card.has-details').forEach(card => {
  card.addEventListener('click', (e) => {
    if (e.target.closest('a')) return;
    card.classList.toggle('open');
  });
});

// TIER TABS — menue.html
const _tierTabs = document.querySelectorAll('.tier-tab');
const _menuTiers = document.querySelectorAll('.menu-tier');
if (_tierTabs.length && _menuTiers.length) {
  const validTiers = ['basics', 'komfort', 'business'];

  const setActiveTier = (tierId, scroll = false) => {
    _menuTiers.forEach(t => {
      t.classList.toggle('tier-hidden', t.id !== tierId);
    });
    _tierTabs.forEach(tab => {
      tab.classList.toggle('active', tab.dataset.tier === tierId);
    });
    if (history.replaceState) history.replaceState(null, '', '#' + tierId);
    if (scroll) {
      const tabsEl = document.getElementById('tierTabs');
      if (tabsEl) {
        const top = tabsEl.getBoundingClientRect().top + window.scrollY - 80;
        window.scrollTo({ top, behavior: 'smooth' });
      }
    }
  };

  _tierTabs.forEach(tab => {
    tab.addEventListener('click', (e) => {
      e.preventDefault();
      setActiveTier(tab.dataset.tier, true);
    });
  });

  // Initialize from URL hash or default to basics
  const initialHash = window.location.hash.replace('#', '');
  const initialTier = validTiers.includes(initialHash) ? initialHash : 'basics';
  setActiveTier(initialTier);
}

// CURSOR
const cursor = document.getElementById('cursor');
const trail  = document.getElementById('cursorTrail');
let mx = -100, my = -100, tx = -100, ty = -100;

if (cursor && trail && window.matchMedia('(min-width:901px)').matches) {
  document.addEventListener('mousemove', (e) => {
    mx = e.clientX; my = e.clientY;
    cursor.style.left = mx + 'px';
    cursor.style.top  = my + 'px';
  });
  const animTrail = () => {
    tx += (mx - tx) * .12;
    ty += (my - ty) * .12;
    trail.style.left = tx + 'px';
    trail.style.top  = ty + 'px';
    requestAnimationFrame(animTrail);
  };
  animTrail();

  const interactive = 'a, button, .gallery-item, .service-card, .why-item, .process-step, .partner-card, .menu-card, .tile, [data-magnetic]';
  document.querySelectorAll(interactive).forEach(el => {
    el.addEventListener('mouseenter', () => cursor.classList.add('large'));
    el.addEventListener('mouseleave', () => cursor.classList.remove('large'));
  });

  const darkSections = document.querySelectorAll('.why, .contact, footer, .marquee, .hero, .tier-business, .page-header.dark');
  if (darkSections.length){
    const darkObs = new IntersectionObserver((entries) => {
      entries.forEach(e => {
        if (e.isIntersecting && e.intersectionRatio > .3) {
          cursor.classList.add('dark');
          trail.style.borderColor = '#FBF8F0';
        }
      });
    }, { threshold: [.3, .5] });
    darkSections.forEach(s => darkObs.observe(s));
  }

  const lightSections = document.querySelectorAll('.about, .services, .process, .gallery, .testimonials, .press, .page-header, .tier-basics, .tier-komfort, .menu-intro, .tiles');
  if (lightSections.length){
    const lightObs = new IntersectionObserver((entries) => {
      entries.forEach(e => {
        if (e.isIntersecting && e.intersectionRatio > .3) {
          cursor.classList.remove('dark');
          trail.style.borderColor = '';
        }
      });
    }, { threshold: [.3, .5] });
    lightSections.forEach(s => lightObs.observe(s));
  }
}

// MAGNETIC BUTTONS
document.querySelectorAll('[data-magnetic]').forEach(btn => {
  btn.addEventListener('mousemove', (e) => {
    const r = btn.getBoundingClientRect();
    const x = e.clientX - r.left - r.width / 2;
    const y = e.clientY - r.top - r.height / 2;
    btn.style.transform = `translate(${x * .15}px, ${y * .25}px)`;
  });
  btn.addEventListener('mouseleave', () => btn.style.transform = '');
});

// PROGRESS
const progress = document.getElementById('progress');
if (progress){
  window.addEventListener('scroll', () => {
    const h = document.documentElement;
    const pct = (h.scrollTop / (h.scrollHeight - h.clientHeight)) * 100;
    progress.style.width = pct + '%';
  });
}

// NAV
const nav = document.getElementById('nav');
if (nav){
  window.addEventListener('scroll', () => {
    nav.classList.toggle('scrolled', window.scrollY > 40);
  });
}

const navToggle = document.getElementById('navToggle');
const navLinks  = document.getElementById('navLinks');
if (navToggle && navLinks){
  navToggle.addEventListener('click', () => navLinks.classList.toggle('open'));
  navLinks.querySelectorAll('a').forEach(a =>
    a.addEventListener('click', () => navLinks.classList.remove('open'))
  );
}

// REVEAL
const io = new IntersectionObserver((entries) => {
  entries.forEach((e, i) => {
    if (e.isIntersecting) {
      setTimeout(() => e.target.classList.add('in'), i * 70);
      io.unobserve(e.target);
    }
  });
}, { threshold: .1, rootMargin: '0px 0px -60px 0px' });
document.querySelectorAll('.reveal, .reveal-img').forEach(el => io.observe(el));

// COUNTER
const counters = document.querySelectorAll('.counter');
if (counters.length){
  const counterObs = new IntersectionObserver((entries) => {
    entries.forEach(e => {
      if (!e.isIntersecting) return;
      const el = e.target;
      const to = +el.dataset.to;
      const dur = 1800;
      const start = performance.now();
      const tick = (t) => {
        const p = Math.min((t - start) / dur, 1);
        const eased = 1 - Math.pow(1 - p, 3);
        el.textContent = Math.floor(eased * to).toLocaleString('de-DE');
        if (p < 1) requestAnimationFrame(tick);
      };
      requestAnimationFrame(tick);
      counterObs.unobserve(el);
    });
  }, { threshold: .4 });
  counters.forEach(c => counterObs.observe(c));
}

// TESTIMONIALS
const testiTextEl = document.getElementById('testiText');
if (testiTextEl){
  const testimonials = [
    {
      text: 'Klein\'s Catering hat unsere Hochzeit zu einem unvergesslichen Erlebnis gemacht. Das Büffet war wunderschön aufgebaut, die Speisen frisch und köstlich — und das Team war von Anfang bis Ende professionell und herzlich. Absolute Empfehlung!',
      author: 'Sandra & Thomas M.',
      role: 'Hochzeit · Köln',
      img: 'https://images.unsplash.com/photo-1519741497674-611481863552?w=600&q=90'
    },
    {
      text: 'Seit fünf Jahren vertrauen wir bei unseren Firmenevents auf Klein\'s Catering. Pünktlich, zuverlässig, qualitativ top — und die Gäste sind jedes Mal begeistert. Ein Partner, auf den man sich wirklich verlassen kann.',
      author: 'Dr. Petra K.',
      role: 'Marketingleiterin · Köln',
      img: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=600&q=90'
    },
    {
      text: 'Das Churrasco Live Cooking war das Highlight meiner Geburtstagsfeier! Alle Gäste waren begeistert. Klein\'s Catering hat alles perfekt organisiert — vom Aufbau bis zum letzten Teller. Vielen Dank!',
      author: 'Michael B.',
      role: 'Geburtstagsfeier · Bonn',
      img: 'https://images.unsplash.com/photo-1560250097-0b93528c311a?w=600&q=90'
    }
  ];

  const tEls = {
    text:   testiTextEl,
    author: document.getElementById('testiAuthor'),
    img:    document.getElementById('testiImg'),
    now:    document.getElementById('testiNow'),
    total:  document.getElementById('testiTotal')
  };
  tEls.total.textContent = String(testimonials.length).padStart(2, '0');
  let tIdx = 0;
  let tTimer;

  const renderTesti = (i) => {
    tIdx = (i + testimonials.length) % testimonials.length;
    const t = testimonials[tIdx];
    [tEls.text, tEls.author, tEls.img].forEach(el => el.style.opacity = 0);
    setTimeout(() => {
      tEls.text.textContent = t.text;
      tEls.author.innerHTML = `${t.author}<span class="testi-role">${t.role}</span>`;
      tEls.img.src = t.img;
      tEls.now.textContent = String(tIdx + 1).padStart(2, '0');
      [tEls.text, tEls.author, tEls.img].forEach(el => el.style.opacity = 1);
    }, 280);
  };
  [tEls.text, tEls.author, tEls.img].forEach(el => el.style.transition = 'opacity .4s ease');

  const prev = document.getElementById('testiPrev');
  const next = document.getElementById('testiNext');
  const resetTimer = () => {
    clearInterval(tTimer);
    tTimer = setInterval(() => renderTesti(tIdx + 1), 7000);
  };
  if (prev) prev.addEventListener('click', () => { renderTesti(tIdx - 1); resetTimer(); });
  if (next) next.addEventListener('click', () => { renderTesti(tIdx + 1); resetTimer(); });
  resetTimer();
}

// CONTACT FORM
const contactForm = document.getElementById('contactForm');
if (contactForm){
  contactForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const btn = e.target.querySelector('button');
    const original = btn.innerHTML;
    btn.innerHTML = 'Wird gesendet...';
    btn.style.opacity = .6;
    setTimeout(() => {
      btn.innerHTML = '✓ Anfrage erhalten — wir melden uns';
      btn.style.background = 'rgba(251,248,240,.95)';
      btn.style.color = 'var(--ink)';
      e.target.reset();
      setTimeout(() => {
        btn.innerHTML = original;
        btn.style = '';
      }, 4000);
    }, 900);
  });
}

// NEWSLETTER FORM
const newsletterForm = document.getElementById('newsletterForm');
if (newsletterForm){
  newsletterForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const btn = e.target.querySelector('button');
    const original = btn.textContent;
    btn.textContent = '✓ Vielen Dank';
    e.target.querySelector('input').value = '';
    setTimeout(() => btn.textContent = original, 3000);
  });
}
