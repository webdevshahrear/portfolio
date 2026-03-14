/* ═══════════════════════════════════════════════
   IMTIAZ BARSHON — Portfolio JS
   Dependencies: Bootstrap 5 (bootstrap.bundle.min.js)
═══════════════════════════════════════════════ */

/* ──────────────────────────────────────
   FILMS DATA (Real Filmography)
────────────────────────────────────── */
const movies = [
  {
    id: 1,
    title: "Kaiser",
    year: 2022,
    genre: "Thriller",
    role: "Barrister / Mokhtar Mahmud Zaffery (Villain)",
    img: "./poster-kaiser.png",
    summary: "Imtiaz's breakout role. As the cold, calculating Barrister villain in this gripping Hoichoi web series, his controlled performance earned him nationwide acclaim. A mystery thriller that kept audiences on edge throughout.",
    links: {
      hoichoi: "https://www.hoichoi.tv/shows/kaiser",
      chorki: "https://chorki.com",
      youtube: "https://www.youtube.com/results?search_query=Kaiser+web+series+Bangladesh",
      facebook: "https://www.facebook.com/imtiazBarshon/"
    }
  },
  {
    id: 2,
    title: "Nishwas",
    year: 2022,
    genre: "Thriller",
    role: "Husband / Religious Extremist",
    img: "./poster-nishwas.png",
    summary: "Directed by Raihan Rafi, this daring Chorki web film follows a terrorist attack in a Dhaka hospital. Imtiaz delivers an unsettling portrayal of a man consumed by extremism — Bangladesh's first film on this theme.",
    links: {
      chorki: "https://www.chorki.com/videos/nishwas-bangla-movie",
      hoichoi: "https://hoichoi.tv",
      youtube: "https://www.youtube.com/results?search_query=Nishwas+Chorki+Raihan+Rafi",
      facebook: "https://www.facebook.com/imtiazBarshon/"
    }
  },
  {
    id: 3,
    title: "Kaalpurush",
    year: 2024,
    genre: "Mystery",
    role: "SI Jahangir",
    img: "./poster-kaalpurush.png",
    summary: "Chorki original series. SI Miraj unravels a twisted murder case blurring past and present. Imtiaz plays SI Jahangir with commanding presence alongside Chanchal Chowdhury in this sci-fi mystery.",
    links: {
      chorki: "https://www.chorki.com/series/kaalpurush",
      hoichoi: "https://hoichoi.tv",
      youtube: "https://www.youtube.com/results?search_query=Kaalpurush+Chorki+web+series",
      facebook: "https://www.facebook.com/imtiazBarshon/"
    }
  },
  {
    id: 4,
    title: "Unoponchash Batash",
    year: 2020,
    genre: "Drama",
    role: "Ayon (Lead Role)",
    img: "./poster-batash.png",
    summary: "Imtiaz Barshon's debut feature film by Masud Hasan Ujjal (Red October Films). Won International Jury Award at 19th Dhaka International Film Festival. Starring opposite Sharlin Farzana.",
    links: {
      chorki: "https://chorki.com",
      hoichoi: "https://hoichoi.tv",
      youtube: "https://www.youtube.com/results?search_query=Unoponchash+Batash+full+movie",
      facebook: "https://www.facebook.com/imtiazBarshon/"
    }
  },
  {
    id: 5,
    title: "Ora 7 Jon",
    year: 2022,
    genre: "Drama",
    role: "Freedom Fighter",
    img: "https://image.chorkicdn.com/uploads/images/2024/07/09/thumbnail_backgrounds_7544ca749d4978d648bf540a3731d00e_goplay_nishwas_poster_landscape_horizontal_without_mnemonic_3840x2160.jpg?w=600&q=80",
    summary: "Directed by Khijir Hayat Khan, this film depicts the 1971 liberation war. Imtiaz plays a freedom fighter — a role he had always dreamed of. Released in December 2022 in theatres across Bangladesh.",
    links: {
      chorki: "https://chorki.com",
      hoichoi: "https://hoichoi.tv",
      youtube: "https://www.youtube.com/results?search_query=Ora+7+Jon+Bangladeshi+film",
      facebook: "https://www.facebook.com/imtiazBarshon/"
    }
  },
  {
    id: 6,
    title: "Opolap",
    year: 2023,
    genre: "Crime",
    role: "Murder Victim / Lead",
    img: "https://image.chorkicdn.com/uploads/images/2024/07/09/thumbnail_backgrounds_20cde6b8dd8db2e166a584d4c0278a6f_goplay_kalpurush_poster_landscape_horizontal_without_mnemonic_3840x2160.jpg?w=600&q=80",
    summary: "Deepto Play original. Starring alongside Nipun Akter as a modern urban couple. Barshon's character becomes a murder victim in a gripping story that captivated audiences with its raw emotional honesty.",
    links: {
      chorki: "https://chorki.com",
      hoichoi: "https://hoichoi.tv",
      youtube: "https://www.youtube.com/results?search_query=Opolap+Deepto+Play+Imtiaz+Barshon",
      facebook: "https://www.facebook.com/imtiazBarshon/"
    }
  }
];

/* ──────────────────────────────────────
   RECOGNITION / ACCLAIM DATA
────────────────────────────────────── */
const awards = [
  {
    img: "./poster-kaiser.png",
    org: "National OTT Audience",
    name: "Breakthrough Performance",
    film: "Kaiser (2022)",
    year: "2022",
    icon: "bi-trophy-fill"
  },
  {
    img: "./poster-kaiser.png",
    org: "The Business Standard",
    name: "Outstanding Villain Role",
    film: "Kaiser — Barrister",
    year: "2022",
    icon: "bi-award-fill"
  },
  {
    img: "./poster-batash.png",
    org: "19th Dhaka Int'l Film Festival",
    name: "International Jury Award",
    film: "Unoponchash Batash (2020)",
    year: "2020",
    icon: "bi-star-fill"
  },
  {
    img: "./poster-nishwas.png",
    org: "Chorki OTT Platform",
    name: "Most Watched Performance",
    film: "Nishwas (2022)",
    year: "2022",
    icon: "bi-eye-fill"
  },
  {
    img: "https://image.chorkicdn.com/uploads/images/2024/07/09/thumbnails_5045d8da1294f6090e1fe3b4544af745_goplay_nishwas_poster_landscape_horizontal_with_mnemonic_1200x675.jpg?w=200&q=80",
    org: "FAME School of Drama",
    name: "Acting Excellence Certificate",
    film: "Theatre & Drama Training",
    year: "2018",
    icon: "bi-patch-check-fill"
  },
  {
    img: "https://image.chorkicdn.com/uploads/images/2024/07/09/thumbnail_backgrounds_20cde6b8dd8db2e166a584d4c0278a6f_goplay_kalpurush_poster_landscape_horizontal_without_mnemonic_3840x2160.jpg?w=200&q=80",
    org: "Red October Production BD",
    name: "Best Ensemble Cast",
    film: "Kaalpurush (2024)",
    year: "2024",
    icon: "bi-people-fill"
  }
];

/* ──────────────────────────────────────
   PRESS / TESTIMONIALS DATA
────────────────────────────────────── */
const testimonials = [
  {
    avatar: "https://image.chorkicdn.com/uploads/images/2024/06/26/thumbnails_42bf148d63b34caa46926c0351d83fd9_goplay_2bbf1efe_0507_48c3_9753_afaccfcf1982.jpg?w=160&q=80",
    text: "Imtiaz Barshon is fast becoming a familiar face for his outstanding work in gritty roles. With a deep voice and bold appearance, he brings something rare — an uncompromising presence that makes audiences believe.",
    name: "The Business Standard",
    role: "Entertainment Review, 2022"
  },
  {
    avatar: "https://image.chorkicdn.com/uploads/images/2024/07/09/thumbnails_7ad83e11e28e8db430727f20f31cd068_goplay_kalpurush_poster_landscape_horizontal_with_mnemonic_1200x675.jpg?w=160&q=80",
    text: "As the villain of Kaiser, his cold yet charming persona drew people's attention easily. He wasn't selected out of nowhere — his dedication and audition proved every bit of his talent.",
    name: "Tanim Noor",
    role: "Director, Kaiser (2022)"
  },
  {
    avatar: "https://image.chorkicdn.com/uploads/images/2024/07/09/thumbnails_5045d8da1294f6090e1fe3b4544af745_goplay_nishwas_poster_landscape_horizontal_with_mnemonic_1200x675.jpg?w=160&q=80",
    text: "Imtiaz brings both genres to life with equal conviction — whether playing a calm-headed villain in Kaiser or a religious extremist in Nishwas. He does justice to every character he is given.",
    name: "Raihan Rafi",
    role: "Director, Nishwas (2022)"
  }
];

/* ──────────────────────────────────────
   RENDER FILMS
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
            <i class="bi bi-person me-1"></i>${m.role}
          </div>
          <p class="movie-summary">${m.summary}</p>
          <div class="movie-footer">
            <span class="movie-footer-txt">
              <i class="bi bi-play-circle me-1"></i>Watch Now
            </span>
            <div class="movie-arrow">
              <i class="bi bi-arrow-right"></i>
            </div>
          </div>
        </div>
      </div>`;
    grid.appendChild(col);
  });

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

  document.getElementById('mImg').src = m.img;
  document.getElementById('mImg').alt = m.title;
  document.getElementById('mGenre').textContent = m.genre;
  document.getElementById('mYear').textContent = m.year;
  document.getElementById('mTitle').textContent = m.title;
  document.getElementById('mRole').innerHTML = `<i class="bi bi-person me-1"></i>${m.role}`;
  document.getElementById('mDesc').textContent = m.summary;

  const platforms = [
    { name: 'Chorki', href: m.links.chorki, icon: 'bi-play-circle-fill', color: '#E94560' },
    { name: 'Hoichoi', href: m.links.hoichoi, icon: 'bi-play-circle-fill', color: '#FF6B35' },
    { name: 'YouTube', href: m.links.youtube, icon: 'bi-youtube', color: '#FF0000' },
    { name: 'Facebook', href: m.links.facebook, icon: 'bi-facebook', color: '#1877F2' },
  ];

  document.getElementById('mPlats').innerHTML = platforms
    .filter(p => p.href)
    .map(p => `
      <div class="col-6">
        <a href="${p.href}" target="_blank" rel="noopener" class="plat-btn d-flex align-items-center gap-3">
          <i class="bi ${p.icon}" style="color:${p.color}; font-size:1.4rem"></i>
          <span class="plat-btn-name">${p.name}</span>
          <i class="bi bi-box-arrow-up-right ms-auto" style="font-size:.7rem; opacity:.5"></i>
        </a>
      </div>`).join('');

  if (!bsModal) {
    bsModal = new bootstrap.Modal(document.getElementById('filmModal'));
  }
  bsModal.show();
}

/* ──────────────────────────────────────
   RENDER RECOGNITION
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
   RENDER PRESS / TESTIMONIALS
────────────────────────────────────── */
function renderTestimonials() {
  document.getElementById('testiGrid').innerHTML = testimonials.map((t, i) => `
    <div class="col-md-4">
      <div class="v2-testi-card reveal" style="transition-delay:${i * 0.14}s">
        <div class="v2-testi-quote-icon">
          <i class="bi bi-quote"></i>
        </div>
        <p class="testi-text">${t.text}</p>
        <div class="d-flex align-items-center gap-3 mt-4">
          <div class="v2-testi-avatar-wrapper">
             <img class="testi-avatar" src="${t.avatar}" alt="${t.name}" loading="lazy">
          </div>
          <div>
            <div class="testi-name">${t.name}</div>
            <div class="testi-role">${t.role}</div>
          </div>
        </div>
      </div>
    </div>`).join('');
}

/* ──────────────────────────────────────
   SCROLL REVEAL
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
   GENRE FILTER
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
   NAVBAR SCROLL
────────────────────────────────────── */
function initNavScroll() {
  window.addEventListener('scroll', () => {
    document.getElementById('mainNav').classList.toggle('scrolled', scrollY > 60);

    // Parallax Effect
    const actor = document.getElementById('heroActor');
    if (actor) {
      actor.style.transform = `translateY(${scrollY * 0.12}px)`;
    }

    const title = document.getElementById('heroTitle');
    if (title) {
      title.style.transform = `translateY(${scrollY * 0.25}px)`;
    }
  });
}

/* ──────────────────────────────────────
   PAGE LOADER
────────────────────────────────────── */
function initLoader() {
  const loader = document.getElementById('pageLoader');
  if (!loader) return;
  setTimeout(() => loader.classList.add('gone'), 2200);
}

/* ──────────────────────────────────────
   MARQUEE TICKER
────────────────────────────────────── */
function initMarquee() {
  const track = document.getElementById('marqueeTrack');
  if (!track) return;
  const items = [
    { icon: 'bi-camera-video', text: 'Kaiser — Hoichoi' },
    { icon: 'bi-film', text: 'Nishwas — Chorki' },
    { icon: 'bi-collection', text: 'Kaalpurush — Chorki' },
    { icon: 'bi-star', text: 'Unoponchash Batash' },
    { icon: 'bi-play-circle', text: 'Ora 7 Jon — 2022' },
    { icon: 'bi-trophy', text: 'DIFF Jury Award' },
    { icon: 'bi-geo-alt', text: 'Chittagong · Dhaka' },
    { icon: 'bi-mic', text: 'Theatre · OTT · Film' },
  ];
  // Duplicate for seamless loop
  const all = [...items, ...items];
  track.innerHTML = all.map(i =>
    `<div class="marquee-item">
      <i class="bi ${i.icon}"></i>
      <span>${i.text}</span>
    </div>`
  ).join('');
}

/* ──────────────────────────────────────
   CUSTOM CURSOR (with trail)
────────────────────────────────────── */
function initCursor() {
  let mx = 0, my = 0, rx = 0, ry = 0, tx = 0, ty = 0;
  const dot = document.getElementById('cDot');
  const ring = document.getElementById('cRing');
  const trail = document.getElementById('cTrail');

  document.addEventListener('mousemove', e => {
    mx = e.clientX;
    my = e.clientY;
    if (dot) dot.style.cssText = `left:${mx}px; top:${my}px`;
  });

  (function animCursor() {
    rx += (mx - rx) * 0.13;
    ry += (my - ry) * 0.13;
    if (ring) ring.style.cssText = `left:${rx}px; top:${ry}px`;

    tx += (mx - tx) * 0.06;
    ty += (my - ty) * 0.06;
    if (trail) trail.style.cssText = `left:${tx}px; top:${ty}px`;

    requestAnimationFrame(animCursor);
  })();

  document.querySelectorAll('a, button, .movie-card, .gal-item, .filter-btn, .upcoming-card, .testi-card').forEach(el => {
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
        <i class="bi bi-info-circle" style="font-size:2.5rem; color:var(--gold); display:block; margin-bottom:14px"></i>
        <div style="font-family:'Cormorant Garamond',serif; font-size:1rem; color:var(--gold)">
          Replace this with Imtiaz Barshon's real showreel video URL.
        </div>
      </div>`;
    this.style.cursor = 'default';
  });
}

/* ──────────────────────────────────────
   CONTACT FORM
────────────────────────────────────── */
function handleSubmit(e) {
  e.preventDefault();
  const btn = e.target.querySelector('.btn-submit-gold span');
  btn.innerHTML = '<i class="bi bi-hourglass-split me-2"></i>Sending...';
  setTimeout(() => {
    btn.innerHTML = '<i class="bi bi-check-circle me-2"></i>Message Sent!';
    e.target.reset();
    setTimeout(() => {
      btn.innerHTML = '<i class="bi bi-send me-2"></i>Send Message';
    }, 3000);
  }, 1200);
}

/* ──────────────────────────────────────
   HERO IMAGE LOAD
────────────────────────────────────── */
function initHeroImages() {
  const bgImg = document.getElementById('heroBgImg');
  bgImg.onload = () => bgImg.classList.add('loaded');

  const actorImg = document.getElementById('heroActor');
  actorImg.onload = () => actorImg.classList.add('in');
  if (actorImg.complete) actorImg.classList.add('in');
}

/* ──────────────────────────────────────
   INIT
────────────────────────────────────── */
document.addEventListener('DOMContentLoaded', () => {
  initLoader();
  initMarquee();
  renderMovies();
  renderAwards();
  renderTestimonials();
  renderUpcoming();
  initFilters();
  initNavScroll();
  initCursor();
  initShowreel();
  initHeroImages();
  initThemeToggle();
  setTimeout(observeAll, 120);
});

/* ──────────────────────────────────────
   UPCOMING FILMS DATA (Real Projects)
────────────────────────────────────── */
const upcomingMovies = [
  {
    id: "u1",
    title: "Ekhane Rajnoitik Alap Joruri",
    titleBn: "এখানে রাজনৈতিক আলাপ জরুরি",
    year: "2026",
    releaseDate: "Now Showing",
    platform: "Theatres (Star Cineplex)",
    status: "soon",
    statusLabel: "Now Showing",
    role: "Nur (Lead Role)",
    director: "Ahmed Hasan Sunny",
    genre: "Political Drama",
    desc: "Imtiaz leads as Nur — a Bangladeshi man living abroad who returns home and unravels the nation's political history from colonial rule to the 2024 student uprising. Set against the backdrop of the July 2024 revolution, this is his most ambitious film yet.",
    img: "https://image.chorkicdn.com/uploads/images/2024/06/26/thumbnails_42bf148d63b34caa46926c0351d83fd9_goplay_2bbf1efe_0507_48c3_9753_afaccfcf1982.jpg?w=900&q=80",
    trailer: "https://www.youtube.com/results?search_query=Ekhane+Rajnoitik+Alap+Joruri+trailer",
    notify: "https://www.facebook.com/imtiazBarshon/",
    featured: true
  },
  {
    id: "u2",
    title: "Omimangshito",
    titleBn: "অমীমাংসিত",
    year: "2025",
    releaseDate: "Dec 15, 2025",
    platform: "Kanon Films / OTT",
    status: "announced",
    statusLabel: "Released",
    role: "Lead Actor",
    director: "Raihan Rafi",
    genre: "Crime Mystery",
    desc: "A long-delayed web film finally cleared censorship after years. Imtiaz stars alongside Tanzika Amin in this crime mystery exploring unsolved cases in Bangladesh — a passion project that Barshon fought years to see released.",
    img: "https://image.chorkicdn.com/uploads/images/2024/07/09/thumbnails_5045d8da1294f6090e1fe3b4544af745_goplay_nishwas_poster_landscape_horizontal_with_mnemonic_1200x675.jpg?w=600&q=80",
    trailer: "https://www.youtube.com/results?search_query=Omimangshito+Imtiaz+Barshon",
    notify: "https://www.facebook.com/imtiazBarshon/",
    featured: false
  },
  {
    id: "u3",
    title: "New Web Project",
    titleBn: "নতুন প্রজেক্ট",
    year: "2026",
    releaseDate: "TBA — 2026",
    platform: "OTT Platform TBA",
    status: "filming",
    statusLabel: "In Development",
    role: "Role TBA",
    director: "TBA",
    genre: "TBA",
    desc: "Imtiaz Barshon has confirmed he is currently working on multiple new OTT web projects. Title and platform are yet to be officially announced. Follow his official Facebook page for the latest updates.",
    img: "https://image.chorkicdn.com/uploads/images/2024/07/09/thumbnail_backgrounds_20cde6b8dd8db2e166a584d4c0278a6f_goplay_kalpurush_poster_landscape_horizontal_without_mnemonic_3840x2160.jpg?w=600&q=80",
    trailer: null,
    notify: "https://www.facebook.com/imtiazBarshon/",
    featured: false
  }
];

/* ──────────────────────────────────────
   RENDER UPCOMING SECTION
────────────────────────────────────── */
function renderUpcoming() {
  const grid = document.getElementById('upcomingGrid');
  if (!grid) return;

  grid.innerHTML = '';

  upcomingMovies.forEach((m, i) => {
    if (m.featured) {
      // Full-width featured card
      const col = document.createElement('div');
      col.className = 'col-12 mb-4';
      col.innerHTML = `
        <div class="v2-upcoming-featured reveal" style="transition-delay:${i * 0.1}s">
          <div class="row g-0 align-items-stretch">
            <div class="col-lg-6 position-relative overflow-hidden">
              <div class="upcoming-featured-poster">
                <img src="${m.img}" alt="${m.title}" loading="lazy">
                <div class="v2-upcoming-glass-overlay"></div>
              </div>
            </div>
            <div class="col-lg-6 d-flex flex-column justify-content-center">
              <div class="v2-upcoming-content">
                <div class="upcoming-platform mb-3">
                  <i class="bi bi-collection-play-fill me-2"></i>${m.platform}
                </div>
                <div class="d-flex align-items-center gap-3 mb-4 flex-wrap">
                  <div class="v2-upcoming-status ${m.status}">
                    <span class="v2-dot"></span>${m.statusLabel}
                  </div>
                  <span class="v2-genre-tag">
                    <i class="bi bi-tag-fill me-1"></i>${m.genre}
                  </span>
                </div>
                <h3 class="v2-upcoming-title mb-2">${m.title}</h3>
                <div class="v2-upcoming-subtitle mb-3">${m.titleBn}</div>
                <div class="v2-upcoming-role mb-4"><i class="bi bi-person-fill me-2"></i>${m.role}</div>
                <p class="v2-upcoming-desc mb-4">${m.desc}</p>
                
                <div class="v2-upcoming-actions d-flex gap-3">
                  <a href="${m.notify}" target="_blank" rel="noopener" class="v2-btn-notify">
                    <i class="bi bi-bell-fill me-2"></i>Stay Updated
                  </a>
                  ${m.trailer ? `<a href="${m.trailer}" target="_blank" rel="noopener" class="v2-btn-trailer">
                    <i class="bi bi-play-fill me-1"></i>Watch Trailer
                  </a>` : ''}
                </div>

                <div class="v2-upcoming-director mt-5">
                   <div class="d-flex justify-content-between border-top border-white-5 pt-3">
                     <span>Director: <strong class="text-white">${m.director}</strong></span>
                     <span>Release: <strong class="text-white">${m.releaseDate}</strong></span>
                   </div>
                </div>
              </div>
            </div>
          </div>
        </div>`;
      grid.appendChild(col);

    } else {
      // Regular card
      const col = document.createElement('div');
      col.className = 'col-lg-6';
      col.innerHTML = `
        <div class="v2-upcoming-card reveal" style="transition-delay:${i * 0.1}s">
          <div class="upcoming-poster">
            <img src="${m.img}" alt="${m.title}" loading="lazy">
            <div class="v2-upcoming-card-overlay"></div>
            <div class="v2-upcoming-status ${m.status} position-absolute top-0 start-0 m-3">
              <span class="v2-dot"></span>${m.statusLabel}
            </div>
            <div class="v2-upcoming-date-badge position-absolute bottom-0 end-0 m-3">
              ${m.releaseDate}
            </div>
          </div>
          <div class="v2-upcoming-body">
            <div class="upcoming-platform mb-2">
              <i class="bi bi-broadcast me-2"></i>${m.platform}
            </div>
            <h4 class="v2-upcoming-card-title">${m.title}</h4>
            <div class="v2-upcoming-role mb-3"><i class="bi bi-person me-2"></i>${m.role}</div>
            <p class="v2-upcoming-desc mb-4">${m.desc}</p>
            <div class="d-flex justify-content-between align-items-center">
               <a href="${m.notify}" target="_blank" rel="noopener" class="v2-btn-notify sm">
                 <i class="bi bi-bell-fill me-1"></i>Notify Me
               </a>
               <span class="v2-genre-tag sm">${m.genre}</span>
            </div>
          </div>
        </div>`;
      grid.appendChild(col);
    }
  });

  setTimeout(observeAll, 100);
}

/* ──────────────────────────────────────
   THEME TOGGLE (LIGHT / DARK)
────────────────────────────────────── */
function initThemeToggle() {
  const btn = document.getElementById('themeToggle');
  if (!btn) return;

  const body = document.body;
  const icon = btn.querySelector('i');

  // Load saved theme
  const savedTheme = localStorage.getItem('theme');
  if (savedTheme === 'light') {
    body.classList.add('light-mode');
    if (icon) icon.className = 'bi bi-sun';
  }

  btn.addEventListener('click', () => {
    // Cinematic transition overlay
    const overlay = document.createElement('div');
    overlay.className = 'theme-transition-overlay';
    document.body.appendChild(overlay);

    document.body.classList.add('theme-transition-active');

    setTimeout(() => {
      body.classList.toggle('light-mode');
      const isLight = body.classList.contains('light-mode');
      localStorage.setItem('theme', isLight ? 'light' : 'dark');
      if (icon) icon.className = isLight ? 'bi bi-sun' : 'bi bi-moon-stars';

      setTimeout(() => {
        document.body.classList.remove('theme-transition-active');
        setTimeout(() => overlay.remove(), 500);
      }, 50);
    }, 200);

    btn.classList.add('pulse');
    setTimeout(() => btn.classList.remove('pulse'), 400);
  });
}

/* ──────────────────────────────────────
   V2 LIQUID SCROLL (Smooth Lerping)
────────────────────────────────────── */
function initLiquidScroll() {
  const wrapper = document.getElementById('v2ScrollWrapper');
  if (!wrapper || window.innerWidth < 1024) return;

  let targetY = 0;
  let currentY = 0;
  const lerp = 0.08;

  window.addEventListener('scroll', () => {
    targetY = window.scrollY;
  });

  function update() {
    currentY += (targetY - currentY) * lerp;
    wrapper.style.transform = `translate3d(0, -${currentY}px, 0)`;
    requestAnimationFrame(update);
  }

  // To allow page height to be felt by the browser
  document.body.style.height = `${wrapper.scrollHeight}px`;

  // Update body height on resize
  window.addEventListener('resize', () => {
    document.body.style.height = `${wrapper.scrollHeight}px`;
  });

  update();
}

/* ──────────────────────────────────────
   V2 HERO PARALLAX (Monolith Experience)
────────────────────────────────────── */
function initHeroParallax() {
  const scene = document.getElementById('heroScene');
  if (!scene) return;

  const layers = scene.querySelectorAll('[data-depth]');

  scene.addEventListener('mousemove', (e) => {
    const { clientX, clientY } = e;
    const centerX = window.innerWidth / 2;
    const centerY = window.innerHeight / 2;

    layers.forEach(layer => {
      const depth = parseFloat(layer.getAttribute('data-depth'));
      const moveX = (clientX - centerX) * depth * 0.15;
      const moveY = (clientY - centerY) * depth * 0.1;

      layer.style.transform = `translate3d(${moveX}px, ${moveY}px, 0)`;
    });


  });
}

/* ──────────────────────────────────────
   V2 MAGNETIC BUTTONS
────────────────────────────────────── */
function initMagneticButtons() {
  const buttons = document.querySelectorAll('.v2-btn-primary, .v2-btn-outline, .v2-theme-btn');

  buttons.forEach(btn => {
    btn.addEventListener('mousemove', (e) => {
      const { offsetX, offsetY, target } = e;
      const { clientWidth, clientHeight } = target;

      const moveX = (offsetX - clientWidth / 2) * 0.3;
      const moveY = (offsetY - clientHeight / 2) * 0.3;

      btn.style.transform = `translate3d(${moveX}px, ${moveY}px, 0) scale(1.05)`;
    });

    btn.addEventListener('mouseleave', () => {
      btn.style.transform = 'translate3d(0,0,0) scale(1)';
    });
  });
}

// Global Initialization Update
document.addEventListener('DOMContentLoaded', () => {
  // Original Initializations
  renderMovies();
  renderAwards();
  renderTestimonials();
  renderUpcoming();
  initThemeToggle();
  observeAll();


  // V2 Upgrades
  // initHeroParallax(); // User requested to turn off hero mouse effects
  initMagneticButtons();
  // initLiquidScroll(); // Optional: depend on user feedback for "feel"

  // Dynamic Glow
  document.addEventListener('mousemove', (e) => {
    document.documentElement.style.setProperty('--mx', `${(e.clientX / window.innerWidth) * 100}%`);
    document.documentElement.style.setProperty('--my', `${(e.clientY / window.innerHeight) * 100}%`);
  });
});
