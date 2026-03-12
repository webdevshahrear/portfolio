/* ═══════════════════════════════════════════════════════
   ALEXANDER NOIR — Portfolio JS
   Dependencies: Bootstrap 5 (bootstrap.bundle.min.js)
═══════════════════════════════════════════════════════ */

/* ──────────────────────────────────────
   DATA
────────────────────────────────────── */
const movies = [
  {
    id: 1,
    title: "The Last Meridian",
    year: 2023,
    genre: "Thriller",
    role: "Detective Elias Cross",
    img: "https://images.unsplash.com/photo-1489599849927-2ee91cede3ba?w=600&q=80",
    summary: "A relentless detective pursues a phantom across three continents, only to discover the trail leads back to himself. A taut psychological thriller that subverts every expectation.",
    links: {
      youtube: "https://youtube.com",
      netflix: "https://netflix.com",
      facebook: "https://facebook.com",
      instagram: "https://instagram.com"
    }
  },
  {
    id: 2,
    title: "Embers of Vienna",
    year: 2022,
    genre: "Drama",
    role: "Franz Hauber",
    img: "https://images.unsplash.com/photo-1518676590629-3dcbd9952ad6?w=600&q=80",
    summary: "Set against post-war Vienna, a disgraced composer rebuilds his life through a forbidden partnership with a young prodigy. An achingly beautiful story of redemption.",
    links: {
      youtube: "https://youtube.com",
      netflix: "https://netflix.com",
      facebook: "https://facebook.com",
      instagram: "https://instagram.com"
    }
  },
  {
    id: 3,
    title: "Ghost Protocol Zero",
    year: 2022,
    genre: "Action",
    role: "Agent Marcus Veil",
    img: "https://images.unsplash.com/photo-1534447677768-be436bb09401?w=600&q=80",
    summary: "When the global intelligence network goes dark, one rogue operative must outrun both his enemies and his own agency to prevent a catastrophic cyber-attack.",
    links: {
      youtube: "https://youtube.com",
      netflix: "https://netflix.com",
      facebook: "https://facebook.com",
      instagram: "https://instagram.com"
    }
  },
  {
    id: 4,
    title: "Midnight Cartography",
    year: 2021,
    genre: "Drama",
    role: "Dr. Owen Marsh",
    img: "https://images.unsplash.com/photo-1476514525535-07fb3b4ae5f1?w=600&q=80",
    summary: "A cartographer mapping forgotten borders in Patagonia confronts the uncharted territories of grief, love, and the maps we draw to make sense of loss.",
    links: {
      youtube: "https://youtube.com",
      netflix: "https://netflix.com",
      facebook: "https://facebook.com",
      instagram: "https://instagram.com"
    }
  },
  {
    id: 5,
    title: "The Obsidian Cipher",
    year: 2021,
    genre: "Crime",
    role: "Victor Crane",
    img: "https://images.unsplash.com/photo-1493809842364-78817add7ffb?w=600&q=80",
    summary: "An art thief in Paris's underworld finds himself framed for a murder he didn't commit — and hunted by the one person he ever trusted.",
    links: {
      youtube: "https://youtube.com",
      netflix: "https://netflix.com",
      facebook: "https://facebook.com",
      instagram: "https://instagram.com"
    }
  },
  {
    id: 6,
    title: "Starfall Sequence",
    year: 2020,
    genre: "Sci-Fi",
    role: "Commander Noah Rex",
    img: "https://images.unsplash.com/photo-1446776877081-d282a0f896e2?w=600&q=80",
    summary: "On the edge of a dying solar system, the last crew of the Meridian must choose between Earth's salvation and their own humanity in this sweeping space epic.",
    links: {
      youtube: "https://youtube.com",
      netflix: "https://netflix.com",
      facebook: "https://facebook.com",
      instagram: "https://instagram.com"
    }
  }
];

const awards = [
  {
    img: "https://images.unsplash.com/photo-1567427017947-545c5f8d16ad?w=200&q=80",
    org: "Cannes Film Festival",
    name: "Best Actor Award",
    film: "Embers of Vienna",
    year: "2022",
    icon: "bi-trophy-fill"
  },
  {
    img: "https://images.unsplash.com/photo-1598300042247-d088f8ab3a91?w=200&q=80",
    org: "BAFTA Awards",
    name: "Outstanding Performance",
    film: "The Last Meridian",
    year: "2023",
    icon: "bi-award-fill"
  },
  {
    img: "https://images.unsplash.com/photo-1574267432553-4b4628081c31?w=200&q=80",
    org: "Venice Film Festival",
    name: "Golden Lion Performance",
    film: "Midnight Cartography",
    year: "2021",
    icon: "bi-star-fill"
  },
  {
    img: "https://images.unsplash.com/photo-1567427017947-545c5f8d16ad?w=200&q=80",
    org: "Screen Actors Guild",
    name: "Outstanding Lead Actor",
    film: "The Obsidian Cipher",
    year: "2021",
    icon: "bi-person-badge-fill"
  },
  {
    img: "https://images.unsplash.com/photo-1598300042247-d088f8ab3a91?w=200&q=80",
    org: "Critics' Choice Awards",
    name: "Best Actor in a Film",
    film: "Ghost Protocol Zero",
    year: "2022",
    icon: "bi-patch-check-fill"
  },
  {
    img: "https://images.unsplash.com/photo-1574267432553-4b4628081c31?w=200&q=80",
    org: "Hollywood Foreign Press",
    name: "Golden Globe Nominee",
    film: "Starfall Sequence",
    year: "2020",
    icon: "bi-globe"
  }
];

const testimonials = [
  {
    avatar: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=160&q=80",
    text: "Alexander doesn't just inhabit a character — he becomes them. Working with him redefined what I thought possible on screen. There is no one else like him.",
    name: "Isabelle Fontaine",
    role: "Director, Embers of Vienna"
  },
  {
    avatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=160&q=80",
    text: "In twenty years of film criticism, I have rarely encountered a performance as searingly committed. He does not act — he transforms. A singular talent of our generation.",
    name: "James Harlow",
    role: "Chief Critic, Sight & Sound"
  },
  {
    avatar: "https://images.unsplash.com/photo-1487412720507-e7ab37603c6f?w=160&q=80",
    text: "The camera falls in love with Alexander. His absolute precision — every micro-expression calculated yet utterly natural — separates him from every actor working today.",
    name: "Renata Kim",
    role: "Director of Photography"
  }
];

/* ──────────────────────────────────────
   RENDER MOVIES
────────────────────────────────────── */
function renderMovies(filter = 'all') {
  const grid = document.getElementById('moviesGrid');
  const list = filter === 'all' ? movies : movies.filter(m => m.genre === filter);

  grid.innerHTML = '';

  list.forEach((m, i) => {
    const col = document.createElement('div');
    col.className = 'col-sm-6 col-lg-4';
    col.innerHTML = `
      <div class="movie-card reveal" style="transition-delay:${i * 0.08}s" onclick="openFilmModal(${m.id})">
        <div class="movie-ribbon">Featured</div>
        <div class="movie-poster">
          <img src="${m.img}" alt="${m.title}" loading="lazy">
          <div class="movie-poster-overlay"></div>
          <div class="movie-genre-badge">
            <i class="bi bi-tag me-1"></i>${m.genre}
          </div>
          <div class="movie-year">${m.year}</div>
        </div>
        <div class="movie-body">
          <div class="movie-title">${m.title}</div>
          <div class="movie-role">
            <i class="bi bi-person me-1"></i>As ${m.role}
          </div>
          <p class="movie-summary">${m.summary}</p>
          <div class="movie-footer">
            <span class="movie-footer-txt">
              <i class="bi bi-play-circle me-1"></i>Watch Film
            </span>
            <div class="movie-arrow">
              <i class="bi bi-arrow-right"></i>
            </div>
          </div>
        </div>
      </div>`;
    grid.appendChild(col);
  });

  // Re-observe new cards
  setTimeout(() => {
    document.querySelectorAll('#moviesGrid .reveal').forEach(el => {
      revealObserver.observe(el);
    });
  }, 60);
}

/* ──────────────────────────────────────
   FILM MODAL
────────────────────────────────────── */
let bsModal = null;

function openFilmModal(id) {
  const m = movies.find(x => x.id === id);
  if (!m) return;

  // Populate modal fields
  document.getElementById('mImg').src   = m.img;
  document.getElementById('mImg').alt   = m.title;
  document.getElementById('mGenre').textContent = m.genre;
  document.getElementById('mYear').textContent  = m.year;
  document.getElementById('mTitle').textContent = m.title;
  document.getElementById('mRole').innerHTML    = `<i class="bi bi-person me-1"></i>Role: ${m.role}`;
  document.getElementById('mDesc').textContent  = m.summary;

  // Platform buttons
  const platforms = [
    { name: 'Netflix',   href: m.links.netflix,   icon: 'bi-collection-play-fill', color: '#E50914' },
    { name: 'YouTube',   href: m.links.youtube,   icon: 'bi-youtube',              color: '#FF0000' },
    { name: 'Facebook',  href: m.links.facebook,  icon: 'bi-facebook',             color: '#1877F2' },
    { name: 'Instagram', href: m.links.instagram, icon: 'bi-instagram',            color: '#E1306C' },
  ];

  document.getElementById('mPlats').innerHTML = platforms.map(p => `
    <div class="col-6">
      <a href="${p.href}" target="_blank" rel="noopener" class="plat-btn d-flex align-items-center gap-3">
        <i class="bi ${p.icon}" style="color:${p.color}; font-size:1.4rem"></i>
        <span class="plat-btn-name">${p.name}</span>
        <i class="bi bi-box-arrow-up-right ms-auto" style="font-size:.7rem; opacity:.5"></i>
      </a>
    </div>`).join('');

  // Show Bootstrap modal
  if (!bsModal) {
    bsModal = new bootstrap.Modal(document.getElementById('filmModal'));
  }
  bsModal.show();
}

/* ──────────────────────────────────────
   RENDER AWARDS
────────────────────────────────────── */
function renderAwards() {
  document.getElementById('awardsGrid').innerHTML = awards.map((a, i) => `
    <div class="col-md-4 p-0">
      <div class="award-card reveal" style="transition-delay:${i * 0.1}s">
        <img class="award-card-img" src="${a.img}" alt="${a.org}" loading="lazy">
        <div class="award-org">
          <i class="bi ${a.icon} me-1"></i>${a.org}
        </div>
        <div class="award-name">${a.name}</div>
        <div class="award-film">
          <i class="bi bi-film me-1"></i>${a.film}
        </div>
        <div class="award-year">${a.year}</div>
      </div>
    </div>`).join('');
}

/* ──────────────────────────────────────
   RENDER TESTIMONIALS
────────────────────────────────────── */
function renderTestimonials() {
  document.getElementById('testiGrid').innerHTML = testimonials.map((t, i) => `
    <div class="col-md-4">
      <div class="testi-card reveal" style="transition-delay:${i * 0.14}s">
        <p class="testi-text">"${t.text}"</p>
        <div class="d-flex align-items-center gap-3">
          <img class="testi-avatar" src="${t.avatar}" alt="${t.name}" loading="lazy">
          <div>
            <div class="testi-name">
              <i class="bi bi-person-check me-1" style="color:var(--gold)"></i>${t.name}
            </div>
            <div class="testi-role">${t.role}</div>
          </div>
        </div>
      </div>
    </div>`).join('');
}

/* ──────────────────────────────────────
   SCROLL REVEAL (IntersectionObserver)
────────────────────────────────────── */
const revealObserver = new IntersectionObserver(entries => {
  entries.forEach(e => {
    if (e.isIntersecting) e.target.classList.add('visible');
  });
}, { threshold: 0.1 });

function observeAll() {
  document.querySelectorAll('.reveal, .reveal-l, .reveal-r').forEach(el => {
    revealObserver.observe(el);
  });
}

/* ──────────────────────────────────────
   FILM GENRE FILTER
────────────────────────────────────── */
function initFilters() {
  document.querySelectorAll('.filter-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      renderMovies(btn.dataset.filter);
      setTimeout(observeAll, 80);
    });
  });
}

/* ──────────────────────────────────────
   NAVBAR SCROLL BEHAVIOUR
────────────────────────────────────── */
function initNavScroll() {
  window.addEventListener('scroll', () => {
    document.getElementById('mainNav').classList.toggle('scrolled', scrollY > 60);

    // Subtle parallax on hero actor + glow
    const actor = document.getElementById('heroActor');
    if (actor) actor.style.transform = `translateX(0) translateY(${scrollY * 0.13}px)`;

    const glow = document.querySelector('.hero-glow');
    if (glow) glow.style.transform = `translateY(${scrollY * 0.22}px)`;
  });
}

/* ──────────────────────────────────────
   CUSTOM CURSOR
────────────────────────────────────── */
function initCursor() {
  let mx = 0, my = 0, rx = 0, ry = 0;
  const dot  = document.getElementById('cDot');
  const ring = document.getElementById('cRing');

  document.addEventListener('mousemove', e => {
    mx = e.clientX;
    my = e.clientY;
    dot.style.cssText = `left:${mx}px; top:${my}px`;
  });

  // Smooth ring animation
  (function animRing() {
    rx += (mx - rx) * 0.12;
    ry += (my - ry) * 0.12;
    ring.style.cssText = `left:${rx}px; top:${ry}px`;
    requestAnimationFrame(animRing);
  })();

  // Hover expansion
  document.querySelectorAll('a, button, .movie-card, .gal-item, .filter-btn').forEach(el => {
    el.addEventListener('mouseenter', () => document.body.classList.add('hov'));
    el.addEventListener('mouseleave', () => document.body.classList.remove('hov'));
  });
}

/* ──────────────────────────────────────
   SHOWREEL CLICK
────────────────────────────────────── */
function initShowreel() {
  const btn = document.getElementById('reelBtn');
  if (!btn) return;

  btn.addEventListener('click', function () {
    this.innerHTML = `
      <div class="text-center p-4">
        <img
          src="https://images.unsplash.com/photo-1485846234645-a62644f84728?w=200&q=80"
          style="width:90px; height:90px; object-fit:cover; border:1px solid rgba(201,168,76,.4);
                 margin: 0 auto 14px; display:block;">
        <div style="font-family:'Cormorant Garamond',serif; font-size:1rem; color:var(--gold)">
          <i class="bi bi-info-circle me-2"></i>
          Replace the video src in the &lt;video&gt; tag to activate.
        </div>
      </div>`;
    this.style.cursor = 'default';
  });
}

/* ──────────────────────────────────────
   CONTACT FORM SUBMIT
────────────────────────────────────── */
function handleSubmit(e) {
  e.preventDefault();
  const btn = e.target.querySelector('.btn-submit-gold span');
  btn.innerHTML = '<i class="bi bi-hourglass-split me-2"></i>Sending...';
  setTimeout(() => {
    btn.innerHTML = '<i class="bi bi-check-circle me-2"></i>Sent Successfully!';
    e.target.reset();
    setTimeout(() => {
      btn.innerHTML = '<i class="bi bi-send me-2"></i>Send Inquiry';
    }, 3000);
  }, 1200);
}

/* ──────────────────────────────────────
   HERO IMAGE LOAD HANDLERS
────────────────────────────────────── */
function initHeroImages() {
  const bgImg = document.getElementById('heroBgImg');
  bgImg.onload = () => bgImg.classList.add('loaded');

  const actorImg = document.getElementById('heroActor');
  actorImg.onload = () => actorImg.classList.add('in');
  if (actorImg.complete) actorImg.classList.add('in');
}

/* ──────────────────────────────────────
   INIT — runs on DOMContentLoaded
────────────────────────────────────── */
document.addEventListener('DOMContentLoaded', () => {
  // Render dynamic sections
  renderMovies();
  renderAwards();
  renderTestimonials();

  // Features
  initFilters();
  initNavScroll();
  initCursor();
  initShowreel();
  initHeroImages();

  // Start reveal observer after a short tick
  setTimeout(observeAll, 120);
});