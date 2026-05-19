/* Subtle scroll reveal + nav behavior */
(function () {
  const nav = document.querySelector('.nav');
  const onScroll = () => {
    if (!nav) return;
    nav.classList.toggle('scrolled', window.scrollY > 8);
  };
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  // Mobile nav toggle
  const toggle = document.querySelector('.nav-toggle');
  const links = document.querySelector('.nav-links');
  if (toggle && links) {
    toggle.addEventListener('click', () => {
      const open = links.classList.toggle('open');
      toggle.setAttribute('aria-expanded', String(open));
      toggle.textContent = open ? 'Close' : 'Menu';
    });
  }

  // Reveal on scroll
  const items = document.querySelectorAll('.reveal');
  if (!('IntersectionObserver' in window)) {
    items.forEach((el) => el.classList.add('in'));
    return;
  }
  const io = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('in');
          io.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12, rootMargin: '0px 0px -40px 0px' }
  );
  items.forEach((el) => io.observe(el));

  // ---------- Rotating word in the hero ----------
  const rotator = document.querySelector('[data-rotator]');
  if (rotator) {
    const words = (rotator.dataset.words || 'ignore,forget,scroll past,mute')
      .split(',')
      .map((w) => w.trim())
      .filter(Boolean);
    let i = 0;
    const setWord = () => {
      rotator.innerHTML = `<span class="word">${words[i]}</span>`;
      i = (i + 1) % words.length;
    };
    setWord();
    if (words.length > 1 && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setInterval(setWord, 2200);
    }
  }

  // ---------- Animated number counters ----------
  const counters = document.querySelectorAll('[data-count]');
  if (counters.length) {
    const easeOut = (t) => 1 - Math.pow(1 - t, 3);
    const animate = (el) => {
      const target = parseFloat(el.dataset.count);
      const suffix = el.dataset.suffix || '';
      const decimals = (el.dataset.decimals && parseInt(el.dataset.decimals, 10)) || 0;
      const dur = 1400;
      const start = performance.now();
      const step = (now) => {
        const p = Math.min(1, (now - start) / dur);
        const v = target * easeOut(p);
        el.textContent = v.toFixed(decimals) + suffix;
        if (p < 1) requestAnimationFrame(step);
      };
      requestAnimationFrame(step);
    };
    if ('IntersectionObserver' in window) {
      const cIO = new IntersectionObserver((entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) { animate(e.target); cIO.unobserve(e.target); }
        });
      }, { threshold: 0.4 });
      counters.forEach((c) => cIO.observe(c));
    } else {
      counters.forEach(animate);
    }
  }

  // ---------- Duplicate marquee content for seamless loop ----------
  document.querySelectorAll('[data-marquee]').forEach((track) => {
    track.innerHTML = track.innerHTML + track.innerHTML;
  });

  // ---------- Subtle parallax on hero gradient blobs ----------
  const heroBg = document.querySelector('.hero-bg');
  if (heroBg && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    window.addEventListener('mousemove', (e) => {
      const x = (e.clientX / window.innerWidth - 0.5) * 14;
      const y = (e.clientY / window.innerHeight - 0.5) * 14;
      heroBg.style.transform = `translate(${x}px, ${y}px)`;
    }, { passive: true });
  }

  // Contact form: open mail client with prefilled body
  const form = document.querySelector('.contact-form');
  if (form) {
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const data = new FormData(form);
      const name = (data.get('name') || '').toString().trim();
      const email = (data.get('email') || '').toString().trim();
      const msg = (data.get('message') || '').toString().trim();
      const subject = encodeURIComponent(`New enquiry from ${name || 'a visitor'}`);
      const body = encodeURIComponent(
        `Hi Priyanka,\n\n${msg}\n\n— ${name}\n${email}`
      );
      window.location.href = `mailto:priyanka.goswami@cogentpro.in?subject=${subject}&body=${body}`;
    });
  }
})();
