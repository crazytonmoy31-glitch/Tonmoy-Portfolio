(() => {
  'use strict';

  // Resize the embedded Snake Arcade to fit its full game and flag gallery.
  const snakeArcadeFrame = document.getElementById('snakeArcadeFrame');
  if (snakeArcadeFrame) {
    window.addEventListener('message', event => {
      if (event.source !== snakeArcadeFrame.contentWindow || !event.data || event.data.type !== 'tonmoy-game-resize') return;
      const height = Number(event.data.height);
      if (Number.isFinite(height) && height > 400 && height < 10000) snakeArcadeFrame.style.height = `${height}px`;
    });
  }



  // Switch between the six self-contained games without leaving the portfolio.
  const gameFrame = document.getElementById('snakeArcadeFrame');
  const gameLabel = document.getElementById('activeGameLabel');
  const gameChoices = document.querySelectorAll('.game-choice[data-game]');
  const gamePages = {
    snake: { title: 'Snake Arcade', src: 'games/snake-arcade/index.html' },
    ludo: { title: 'Ludo', src: 'games/ludo/index.html' },
    racing: { title: 'Mini Racing', src: 'games/mini-racing/index.html' },
    'number-master': { title: 'Number Master', src: 'games/number-master/index.html' },
    chess: { title: 'Smart Chess', src: 'games/smart-chess/index.html' },
    uno: { title: 'UNO', src: 'games/uno/index.html' }
  };
  gameChoices.forEach(choice => {
    choice.addEventListener('click', () => {
      const selected = gamePages[choice.dataset.game];
      if (!selected || !gameFrame) return;
      gameChoices.forEach(button => {
        const active = button === choice;
        button.classList.toggle('active', active);
        button.setAttribute('aria-pressed', String(active));
      });
      if (gameLabel) gameLabel.textContent = `Now playing: ${selected.title}`;
      gameFrame.title = `TONMOY ${selected.title} game`;
      gameFrame.style.height = window.matchMedia('(max-width: 700px)').matches ? '900px' : '820px';
      gameFrame.src = selected.src;
    });
  });

  /*
   * THEME OPTIONS — light, dark, three original wallpapers, and five anime wallpapers.
   * Custom image themes use the three wallpapers supplied by the site owner.
   */
  const THEME_CONFIG = [
    { id: 'light', name: 'Light Theme', description: 'Bright, clean and readable', type: 'solid',
      colors: { bg: '#f5f7fb', panel: 'rgba(255,255,255,.94)', panel2: 'rgba(235,241,248,.96)', text: '#172333', muted: '#526174', line: 'rgba(25,45,65,.16)', accent: '#2878b9', accent2: '#145b91', shadow: '0 25px 70px rgba(30,55,80,.13)' } },
    { id: 'dark', name: 'Dark Theme', description: 'Premium futuristic dark interface', type: 'solid',
      colors: { bg: '#0b0d12', panel: '#121620', panel2: '#171d29', text: '#f2f4f8', muted: '#a0a8b8', line: 'rgba(255,255,255,.1)', accent: '#b6f36a', accent2: '#d6ff9e', shadow: '0 25px 70px rgba(0,0,0,.3)' } },
    { id: 'custom-image-1', name: 'Custom Image Theme 1', description: 'Your supplied sky and freedom artwork', type: 'image', image: 'assets/wallpapers/custom-theme-1.webp', overlay: 0.34,
      colors: { bg: '#173b56', panel: 'rgba(9,35,55,.88)', panel2: 'rgba(16,55,78,.9)', text: '#f7fbff', muted: '#d1e5f1', line: 'rgba(255,255,255,.22)', accent: '#76d7f5', accent2: '#b7edff', shadow: '0 25px 70px rgba(0,15,30,.38)' } },
    { id: 'custom-image-2', name: 'Custom Image Theme 2', description: 'Your supplied animated freedom artwork', type: 'image', image: 'assets/wallpapers/custom-theme-2.gif', overlay: 0.42,
      colors: { bg: '#153b54', panel: 'rgba(8,31,48,.9)', panel2: 'rgba(14,49,68,.92)', text: '#ffffff', muted: '#d4e7f2', line: 'rgba(255,255,255,.22)', accent: '#5dd6ff', accent2: '#b4efff', shadow: '0 25px 70px rgba(0,12,25,.42)' } },
    { id: 'custom-image-3', name: 'Custom Image Theme 3', description: 'Your supplied Bangladesh flag artwork', type: 'image', image: 'assets/wallpapers/custom-theme-3.webp', overlay: 0.48,
      colors: { bg: '#14271e', panel: 'rgba(10,28,20,.91)', panel2: 'rgba(18,43,30,.93)', text: '#ffffff', muted: '#d2e2d6', line: 'rgba(255,255,255,.2)', accent: '#e34b50', accent2: '#ff8585', shadow: '0 25px 70px rgba(0,12,5,.42)' } }
    ,{ id: 'anime-l', name: 'L — Quiet Mind', description: 'Death Note-inspired monochrome anime mood', type: 'image', image: 'assets/wallpapers/anime-theme-l.webp', overlay: 0.48,
      colors: { bg: '#17191d', panel: 'rgba(20,22,27,.91)', panel2: 'rgba(31,34,41,.94)', text: '#f4f4f4', muted: '#c2c5ca', line: 'rgba(255,255,255,.18)', accent: '#b9c4d1', accent2: '#e2e8ef', shadow: '0 25px 70px rgba(0,0,0,.48)' } },
    { id: 'anime-rain', name: 'Rain — Blue Silence', description: 'A calm rainy anime atmosphere', type: 'image', image: 'assets/wallpapers/anime-theme-rain.webp', overlay: 0.52,
      colors: { bg: '#102638', panel: 'rgba(9,27,42,.92)', panel2: 'rgba(15,43,63,.94)', text: '#f0f8ff', muted: '#b9d0df', line: 'rgba(255,255,255,.2)', accent: '#71c9f4', accent2: '#b5e8ff', shadow: '0 25px 70px rgba(0,0,0,.45)' } },
    { id: 'anime-purple', name: 'Purple — After Dark', description: 'Neon violet night atmosphere', type: 'image', image: 'assets/wallpapers/anime-theme-purple.webp', overlay: 0.55,
      colors: { bg: '#21112d', panel: 'rgba(30,13,43,.93)', panel2: 'rgba(48,20,65,.95)', text: '#fff4ff', muted: '#d7b9e6', line: 'rgba(255,255,255,.2)', accent: '#d18cff', accent2: '#edc4ff', shadow: '0 25px 70px rgba(0,0,0,.5)' } },
    { id: 'anime-summer', name: 'Summer — Soft Light', description: 'Warm and peaceful anime scenery', type: 'image', image: 'assets/wallpapers/anime-theme-summer.webp', overlay: 0.48,
      colors: { bg: '#49351e', panel: 'rgba(50,35,21,.91)', panel2: 'rgba(73,51,29,.94)', text: '#fff8e9', muted: '#ead9b9', line: 'rgba(255,255,255,.2)', accent: '#f3c77a', accent2: '#ffe4aa', shadow: '0 25px 70px rgba(25,13,0,.45)' } },
    { id: 'anime-obito', name: 'Obito — Storm', description: 'A dramatic shinobi-inspired atmosphere', type: 'image', image: 'assets/wallpapers/anime-theme-obito.webp', overlay: 0.58,
      colors: { bg: '#172333', panel: 'rgba(12,26,43,.93)', panel2: 'rgba(20,42,65,.95)', text: '#f1f6ff', muted: '#bac8da', line: 'rgba(255,255,255,.2)', accent: '#f07b45', accent2: '#ffb184', shadow: '0 25px 70px rgba(0,0,0,.5)' } }
  ];

  const STORAGE_KEY = 'tonmoy-portfolio-theme-v1';
  const OVERLAY_KEY = 'tonmoy-portfolio-theme-overlay-v1';
  const root = document.documentElement;
  const body = document.body;
  const themeToggle = document.getElementById('themeToggle');
  if (!body || !themeToggle) return;

  const saved = (() => {
    try { return localStorage.getItem(STORAGE_KEY); } catch (_) { return null; }
  })();
  const savedOverlay = (() => {
    try { return Number(localStorage.getItem(OVERLAY_KEY)); } catch (_) { return NaN; }
  })();
  let activeTheme = THEME_CONFIG.some(theme => theme.id === saved) ? saved : 'dark';
  let overlayAmount = Number.isFinite(savedOverlay) ? Math.min(0.9, Math.max(0, savedOverlay)) : null;

  const panel = document.createElement('section');
  panel.className = 'theme-panel';
  panel.id = 'themePanel';
  panel.hidden = true;
  panel.setAttribute('aria-label', 'Choose website theme');
  panel.innerHTML = `
    <div class="theme-panel-heading">
      <div><span class="theme-panel-kicker">PERSONALIZE</span><h2>Choose a theme</h2></div>
      <button class="theme-panel-close" type="button" aria-label="Close theme selector">×</button>
    </div>
    <div class="theme-options" role="group" aria-label="Available themes"></div>
    <div class="theme-overlay-control" hidden>
      <label for="themeOverlay">Background dimming <output id="themeOverlayValue">60%</output></label>
      <input id="themeOverlay" type="range" min="0" max="90" step="5" value="60">
      <p>Adjust the full-page wallpaper overlay to keep every section readable.</p>
    </div>
    <div class="theme-personalize">
      <label for="themeFont">Interface font
        <select id="themeFont">
          <option value="dm">DM Sans + Space Grotesk</option>
          <option value="inter">Inter</option>
          <option value="rajdhani">Rajdhani</option>
          <option value="space">Space Grotesk</option>
        </select>
      </label>
      <p class="theme-language-hint">Change the interface language from the selector beside Theme Options.</p>
    </div>
    <p class="theme-panel-note">Your theme and preferences are saved on this device.</p>`;
  themeToggle.insertAdjacentElement('afterend', panel);

  const options = panel.querySelector('.theme-options');
  const overlayControl = panel.querySelector('.theme-overlay-control');
  const overlayInput = panel.querySelector('#themeOverlay');
  const overlayValue = panel.querySelector('#themeOverlayValue');
  const fontSelect = panel.querySelector('#themeFont');
  const languageSelect = document.getElementById('globalLanguage');
  const FONT_KEY = 'tonmoy-portfolio-font-v1';
  const LANGUAGE_KEY = 'tonmoy-portfolio-language-v1';

  const fontChoices = {
    dm: { body: "'DM Sans', sans-serif", heading: "'Space Grotesk', sans-serif" },
    inter: { body: "'Inter', sans-serif", heading: "'Inter', sans-serif" },
    rajdhani: { body: "'Rajdhani', sans-serif", heading: "'Rajdhani', sans-serif" },
    space: { body: "'Space Grotesk', sans-serif", heading: "'Space Grotesk', sans-serif" }
  };
  const translations = {
    bn: {'Home':'হোম','Gallery':'গ্যালারি','About':'পরিচিতি','Skills':'দক্ষতা','Projects':'প্রজেক্ট','Explore':'এক্সপ্লোর','Contact Me':'যোগাযোগ','Hobbies':'শখ','Thoughts':'ভাবনা','Learning Journey':'শেখার যাত্রা','Goals & Vision':'লক্ষ্য ও স্বপ্ন','My Creations':'আমার সৃষ্টি','Tech Lab':'টেক ল্যাব','3D Gallery':'3D গ্যালারি','My Setup':'আমার সেটআপ','Favorites':'পছন্দের','Achievements':'অর্জন','Theme Options':'থিম অপশন','Choose a theme':'একটি থিম বেছে নিন','Background dimming':'ব্যাকগ্রাউন্ডের উজ্জ্বলতা কমানো','Interface font':'ইন্টারফেসের ফন্ট','PERSONALIZE':'নিজের মতো সাজান','Your theme and preferences are saved on this device.':'তোমার থিম ও পছন্দ এই ডিভাইসে সংরক্ষিত থাকবে।','PERSONAL PORTFOLIO':'ব্যক্তিগত পোর্টফোলিও','DIGITAL SPACE':'ডিজিটাল জগৎ','Story':'গল্প','Poem':'কবিতা','Stories':'গল্পসমূহ','Poems':'কবিতা','Back to home':'হোমে ফিরে যাও','Language':'ভাষা'},
    en: {},
    fa: {'Home':'خانه','Gallery':'گالری','About':'درباره من','Skills':'مهارت‌ها','Projects':'پروژه‌ها','Explore':'کاوش','Contact Me':'تماس با من','Hobbies':'علاقه‌مندی‌ها','Thoughts':'اندیشه‌ها','Learning Journey':'مسیر یادگیری','Goals & Vision':'اهداف و چشم‌انداز','My Creations':'آثار من','Tech Lab':'آزمایشگاه فناوری','3D Gallery':'گالری سه‌بعدی','My Setup':'محیط کار من','Favorites':'علاقه‌مندی‌ها','Achievements':'دستاوردها','Theme Options':'گزینه‌های پوسته','Choose a theme':'یک پوسته انتخاب کنید','Background dimming':'تیرگی پس‌زمینه','Interface font':'فونت رابط','Story':'داستان','Poem':'شعر','Stories':'داستان‌ها','Poems':'اشعار','Language':'زبان'},
    ur: {'Home':'صفحۂ اول','Gallery':'گیلری','About':'تعارف','Skills':'مہارتیں','Projects':'منصوبے','Explore':'دریافت کریں','Contact Me':'رابطہ کریں','Hobbies':'مشاغل','Thoughts':'خیالات','Learning Journey':'سیکھنے کا سفر','Goals & Vision':'اہداف اور وژن','My Creations':'میری تخلیقات','Tech Lab':'ٹیک لیب','3D Gallery':'تھری ڈی گیلری','My Setup':'میرا سیٹ اپ','Favorites':'پسندیدہ','Achievements':'کامیابیاں','Theme Options':'تھیم کے اختیارات','Choose a theme':'تھیم منتخب کریں','Background dimming':'پس منظر کی تاریکی','Interface font':'انٹرفیس فونٹ','Story':'کہانی','Poem':'نظم','Stories':'کہانیاں','Poems':'نظمیں','Language':'زبان'},
    hi: {'Home':'होम','Gallery':'गैलरी','About':'परिचय','Skills':'कौशल','Projects':'प्रोजेक्ट','Explore':'खोजें','Contact Me':'संपर्क करें','Hobbies':'रुचियाँ','Thoughts':'विचार','Learning Journey':'सीखने की यात्रा','Goals & Vision':'लक्ष्य और दृष्टि','My Creations':'मेरी रचनाएँ','Tech Lab':'टेक लैब','3D Gallery':'3D गैलरी','My Setup':'मेरा सेटअप','Favorites':'पसंदीदा','Achievements':'उपलब्धियाँ','Theme Options':'थीम विकल्प','Choose a theme':'थीम चुनें','Background dimming':'बैकग्राउंड की चमक कम करें','Interface font':'इंटरफ़ेस फ़ॉन्ट','Story':'कहानी','Poem':'कविता','Stories':'कहानियाँ','Poems':'कविताएँ','Language':'भाषा'},
    ps: {'Home':'کورپاڼه','Gallery':'ګالري','About':'زما په اړه','Skills':'مهارتونه','Projects':'پروژې','Explore':'سپړنه','Contact Me':'اړیکه','Hobbies':'شوقونه','Thoughts':'فکرونه','Learning Journey':'د زده کړې سفر','Goals & Vision':'موخې او لیدلوری','My Creations':'زما جوړونې','Tech Lab':'ټیک لابراتوار','3D Gallery':'درې بعدي ګالري','My Setup':'زما کاري چاپېریال','Favorites':'خوښې','Achievements':'لاسته راوړنې','Theme Options':'د بڼې اختیارونه','Choose a theme':'یوه بڼه وټاکئ','Background dimming':'د شالید تیاره کول','Interface font':'د انټرفېس لیکبڼه','Story':'کیسه','Poem':'شعر','Stories':'کیسې','Poems':'شعرونه','Language':'ژبه'},
    mr: {'Home':'मुख्यपृष्ठ','Gallery':'गॅलरी','About':'माझ्याबद्दल','Skills':'कौशल्ये','Projects':'प्रकल्प','Explore':'शोधा','Contact Me':'संपर्क करा','Hobbies':'छंद','Thoughts':'विचार','Learning Journey':'शिकण्याचा प्रवास','Goals & Vision':'ध्येय आणि दृष्टी','My Creations':'माझ्या निर्मिती','Tech Lab':'टेक लॅब','3D Gallery':'3D गॅलरी','My Setup':'माझी मांडणी','Favorites':'आवडते','Achievements':'यश','Theme Options':'थीम पर्याय','Choose a theme':'थीम निवडा','Background dimming':'पार्श्वभूमीचा अंधार','Interface font':'इंटरफेस फॉन्ट','Story':'कथा','Poem':'कविता','Stories':'कथा','Poems':'कविता','Language':'भाषा'}
  };
  function applyFont(id) {
    const choice = fontChoices[id] || fontChoices.dm;
    root.style.setProperty('--ui-font', choice.body);
    root.style.setProperty('--ui-heading-font', choice.heading);
    fontSelect.value = id in fontChoices ? id : 'dm';
    try { localStorage.setItem(FONT_KEY, fontSelect.value); } catch (_) {}
  }
  function applyLanguage(id) {
    const lang = translations[id] ? id : 'en';
    document.documentElement.lang = lang;
    document.documentElement.dir = ['fa','ur','ps'].includes(lang) ? 'rtl' : 'ltr';
    if (languageSelect) languageSelect.value = lang;
    const dictionary = translations[lang] || {};
    const nodes = document.querySelectorAll('.dock-link small, .explore-menu a, .theme-toggle-label, .nav-dropdown-toggle, .nav-dropdown-menu a, .main-nav a, .writing-back, .header-label, .section-heading h2, .section-heading p, .app-name, .section-index, .theme-panel h2, .theme-panel-kicker, .theme-overlay-control label, .theme-personalize label, .theme-panel-note, .eyebrow, .hero h2, .hero-description, .hero-tags span, .global-language-label');
    nodes.forEach(node => {
      if (!node.dataset.originalText) node.dataset.originalText = node.textContent.trim();
      const original = node.dataset.originalText;
      node.textContent = dictionary[original] || original;
    });
    try { localStorage.setItem(LANGUAGE_KEY, lang); } catch (_) {}
  }
  fontSelect.addEventListener('change', () => applyFont(fontSelect.value));
  if (languageSelect) languageSelect.addEventListener('change', () => applyLanguage(languageSelect.value));

  function renderOptions() {
    options.innerHTML = '';
    THEME_CONFIG.forEach(theme => {
      const button = document.createElement('button');
      button.type = 'button';
      button.className = 'theme-option';
      button.dataset.themeChoice = theme.id;
      button.setAttribute('aria-pressed', String(theme.id === activeTheme));
      const preview = document.createElement('span');
      preview.className = `theme-preview theme-preview-${theme.id}`;
      if (theme.image) preview.style.backgroundImage = `url("${theme.image}")`;
      const copy = document.createElement('span');
      copy.className = 'theme-option-copy';
      const name = document.createElement('strong');
      name.textContent = theme.name;
      const description = document.createElement('small');
      description.textContent = theme.description;
      copy.append(name, description);
      const check = document.createElement('span');
      check.className = 'theme-option-check';
      check.setAttribute('aria-hidden', 'true');
      check.textContent = '✓';
      button.append(preview, copy, check);
      button.addEventListener('click', () => applyTheme(theme.id));
      options.appendChild(button);
    });
  }

  function applyTheme(id) {
    const theme = THEME_CONFIG.find(item => item.id === id);
    if (!theme) return;
    activeTheme = id;
    body.dataset.theme = theme.id;
    Object.entries(theme.colors).forEach(([key, value]) => root.style.setProperty(`--${key}`, value));
    if (theme.image) {
      root.style.setProperty('--theme-wallpaper', `url("${theme.image}")`);
    } else {
      root.style.setProperty('--theme-wallpaper', 'none');
    }
    const defaultOverlay = theme.overlay ?? 0;
    const useOverlay = overlayAmount === null ? defaultOverlay : overlayAmount;
    root.style.setProperty('--theme-overlay-opacity', String(theme.type === 'image' ? useOverlay : 0));
    overlayControl.hidden = theme.type !== 'image';
    overlayInput.value = String(Math.round(useOverlay * 100));
    overlayValue.textContent = `${Math.round(useOverlay * 100)}%`;
    themeToggle.textContent = '◐';
    themeToggle.setAttribute('aria-label', 'Open theme selector');
    themeToggle.setAttribute('aria-expanded', String(!panel.hidden));
    try { localStorage.setItem(STORAGE_KEY, id); } catch (_) {}
    renderOptions();
  }

  function openPanel() {
    panel.hidden = false;
    themeToggle.setAttribute('aria-expanded', 'true');
  }
  function closePanel() {
    panel.hidden = true;
    themeToggle.setAttribute('aria-expanded', 'false');
  }

  themeToggle.setAttribute('aria-haspopup', 'dialog');
  themeToggle.setAttribute('aria-controls', 'themePanel');
  themeToggle.addEventListener('click', () => panel.hidden ? openPanel() : closePanel());
  panel.querySelector('.theme-panel-close').addEventListener('click', closePanel);
  document.addEventListener('click', event => {
    if (!panel.hidden && !panel.contains(event.target) && !themeToggle.contains(event.target)) closePanel();
  });
  document.addEventListener('keydown', event => {
    if (event.key === 'Escape' && !panel.hidden) {
      closePanel();
      themeToggle.focus();
    }
  });
  overlayInput.addEventListener('input', () => {
    overlayAmount = Number(overlayInput.value) / 100;
    overlayValue.textContent = `${overlayInput.value}%`;
    root.style.setProperty('--theme-overlay-opacity', String(overlayAmount));
    try { localStorage.setItem(OVERLAY_KEY, String(overlayAmount)); } catch (_) {}
  });

  renderOptions();
  applyTheme(activeTheme);
  let savedFont = 'dm', savedLanguage = 'bn';
  try {
    savedFont = localStorage.getItem(FONT_KEY) || 'dm';
    savedLanguage = localStorage.getItem(LANGUAGE_KEY) || 'en';
  } catch (_) {}
  applyFont(savedFont);
  applyLanguage(savedLanguage);

  // Floating Explore menu and scroll-aware active navigation.
  const moreToggle = document.querySelector('.dock-more-toggle');
  const exploreMenu = document.getElementById('exploreMenu');
  if (moreToggle && exploreMenu) {
    moreToggle.addEventListener('click', () => {
      const opening = exploreMenu.hidden;
      exploreMenu.hidden = !opening;
      moreToggle.setAttribute('aria-expanded', String(opening));
    });
    exploreMenu.querySelectorAll('a').forEach(link => link.addEventListener('click', () => {
      exploreMenu.hidden = true;
      moreToggle.setAttribute('aria-expanded', 'false');
    }));
    document.addEventListener('click', event => {
      if (!exploreMenu.hidden && !exploreMenu.contains(event.target) && !moreToggle.contains(event.target)) {
        exploreMenu.hidden = true;
        moreToggle.setAttribute('aria-expanded', 'false');
      }
    });
    document.addEventListener('keydown', event => {
      if (event.key === 'Escape' && !exploreMenu.hidden) {
        exploreMenu.hidden = true;
        moreToggle.setAttribute('aria-expanded', 'false');
        moreToggle.focus();
      }
    });
  }
  const dockLinks = [...document.querySelectorAll('.floating-nav a[href^="#"]')];
  const trackedSections = [...document.querySelectorAll('main section[id]')];
  if ('IntersectionObserver' in window && dockLinks.length && trackedSections.length) {
    const dockObserver = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          dockLinks.forEach(link => link.classList.toggle('active', link.getAttribute('href') === '#' + entry.target.id));
        }
      });
    }, { rootMargin: '-35% 0px -55% 0px', threshold: 0 });
    trackedSections.forEach(section => dockObserver.observe(section));
  }

  // Hologram gallery: lightweight decorative particles, scoped to its own card.
  document.querySelectorAll('.holo-particles').forEach(layer => {
    for (let i = 0; i < 34; i += 1) {
      const particle = document.createElement('i');
      particle.className = 'holo-particle';
      particle.style.setProperty('--px', `${Math.random() * 100}%`);
      particle.style.setProperty('--py', `${25 + Math.random() * 75}%`);
      particle.style.setProperty('--pt', `${2 + Math.random() * 4}s`);
      particle.style.setProperty('--pd', `${-Math.random() * 5}s`);
      layer.appendChild(particle);
    }
  });

  // Keep optional legacy page behaviors safe on pages that do not contain them.
  const menuToggle = document.getElementById('menuToggle');
  const nav = document.getElementById('nav');
  if (menuToggle && nav) {
    menuToggle.addEventListener('click', () => {
      const isOpen = nav.classList.toggle('open');
      menuToggle.setAttribute('aria-expanded', String(isOpen));
      menuToggle.setAttribute('aria-label', isOpen ? 'Close navigation' : 'Open navigation');
    });
    nav.querySelectorAll('a').forEach(link => link.addEventListener('click', () => {
      nav.classList.remove('open');
      menuToggle.setAttribute('aria-expanded', 'false');
    }));
  }

  const year = document.getElementById('year');
  if (year) year.textContent = new Date().getFullYear();

  if ('IntersectionObserver' in window) {
    const revealObserver = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          revealObserver.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12 });
    document.querySelectorAll('.reveal').forEach(el => revealObserver.observe(el));

    const sections = document.querySelectorAll('main section[id]');
    const navLinks = document.querySelectorAll('.nav-link');
    if (sections.length && navLinks.length) {
      const sectionObserver = new IntersectionObserver(entries => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            navLinks.forEach(link => link.classList.toggle('active', link.getAttribute('href') === `#${entry.target.id}`));
          }
        });
      }, { rootMargin: '-35% 0px -55% 0px' });
      sections.forEach(section => sectionObserver.observe(section));
    }
  }
})();