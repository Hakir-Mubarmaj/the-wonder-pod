/**
 * The Wonder Pod — Interactive Kids Portal Logic
 * Zero external dependencies. Supports EN/BN toggle, Web Audio chimes,
 * world filtering, game info modal, and localStorage Explorer Stickers.
 */
(function () {
  "use strict";

  const CFG = window.ARCADE_CONFIG || { games: [], defaultLang: "en" };
  const STORAGE_KEYS = {
    lang: "wonderpod_lang",
    muted: "wonderpod_muted",
    stickers: "wonderpod_stickers_v1",
  };

  const I18N = {
    en: {
      brandSub: "Kids Game World",
      navGames: "Games",
      navHow: "How to Play",
      navParents: "For Parents",
      soundOn: "SFX On",
      soundOff: "Muted",
      langBtn: "বাংলা",
      heroBadge: "Free • Safe • No Ads",
      heroTitlePrefix: "Jump, Swim, Munch & ",
      heroTitleHighlight: "Soar!",
      heroDesc:
        "Welcome to The Wonder Pod! Pick a colorful friend, play straight inside your browser, or download the offline PC version anytime.",
      heroBtnPlay: "🎮 Pick a Game",
      heroBtnHow: "✨ How It Works",
      chipFree: "100% Free",
      chipNoAds: "No Ads or Pop-ups",
      chipNoLogin: "No Sign-Up Needed",
      chipVoices: "Bangla & English Frog!",
      gamesKicker: "4 Cute Worlds",
      gamesTitle: "Choose Your Adventure!",
      gamesSub: "Click any game card to play online in your browser or grab the PC version.",
      filterAll: "🌈 All 4 Games",
      filterOcean: "🐠 Ocean",
      filterPond: "🐸 Pond",
      filterGarden: "🐛 Garden",
      filterSky: "🐉 Sky",
      statusLive: "PLAY NOW",
      statusSoon: "COMING SOON",
      playOnline: "▶ Play Online",
      previewCard: "👀 Sneak Peek",
      pcDownload: "⬇ PC Zip",
      howToPlayBtn: "Guide",
      diffLabels: ["", "★ Easy", "★★ Fun", "★★★ Exciting"],
      stickerTitle: "My Explorer Stickers",
      stickerSub: "Tap a game to play or download and collect all 4 stickers!",
      stickerEarned: (n) => `Yay! You earned the "${n}" sticker!`,
      stickerDoneAll: "All 4 stickers collected! You are a Super Explorer! 🏆",
      howKicker: "Super Simple",
      howTitle: "How to Play in 3 Easy Steps",
      howSub: "Made simple for little hands and big smiles.",
      step1Title: "Pick a World",
      step1Text: "Choose Ocean, Pond, Garden, or Sky — whichever friend looks most fun today!",
      step2Title: "Tap, Move or Hop",
      step2Text: "Use Arrow keys, WASD, or your mouse to swim, hop, munch fruits, and fly safely.",
      step3Title: "Grow & Collect Stars",
      step3Text: "Grab golden treats, unlock power-ups, and beat your own high score!",
      parentsKicker: "Safe & Cozy",
      parentsTitle: "Made for Kids, Trusted by Parents",
      safe1Title: "Zero Ads",
      safe1Text: "No ad banners, no pop-ups, and no surprise purchases anywhere.",
      safe2Title: "No Accounts",
      safe2Text: "Zero sign-up, zero personal data collected. Stickers stay in this browser.",
      safe3Title: "Gentle Audio",
      safe3Text: "Every game has a quick Mute key [M], and our frog speaks Bangla & English!",
      safe4Title: "Browser & PC",
      safe4Text: "Play online with Pygbag web builds or download offline Windows editions.",
      parentsNote:
        "Tip for Parents: Web versions run smoothly on desktop browsers (Chrome, Edge, Firefox) with keyboard or mouse. On older laptops, the offline PC download runs even faster!",
      modalControls: "How to Control",
      modalHighlights: "Fun Features",
      modalCloseAria: "Close guide",
      noReleaseToast:
        "Update githubUsername & githubRepo in assets/js/games-config.js to activate PC Download links!",
      footerCopy: "© 2026 The Wonder Pod by Hakir-Mubarmaj • Handcrafted kid-safe games on GitHub Pages.",
      footerTop: "Back to Top ↑",
      footerRepo: "GitHub Releases",
      mascotOcean: "Ocean",
      mascotPond: "Pond",
      mascotGarden: "Garden",
      mascotSky: "Sky",
    },
    bn: {
      brandSub: "ছোটদের গেম জগৎ",
      navGames: "গেমস",
      navHow: "খেলার নিয়ম",
      navParents: "অভিভাবকদের জন্য",
      soundOn: "সাউন্ড চালু",
      soundOff: "মিউট",
      langBtn: "EN",
      heroBadge: "ফ্রি • নিরাপদ • বিজ্ঞাপনমুক্ত",
      heroTitlePrefix: "লাফ দাও, সাঁতার কাটো, খাও আর ",
      heroTitleHighlight: "উড়ে বেড়াও!",
      heroDesc:
        "দ্য ওয়ান্ডার পড-এ স্বাগতম! তোমার প্রিয় বন্ধু বেছে নাও, ব্রাউজারেই সরাসরি খেলো অথবা পিসিতে অফলাইনে খেলার জন্য ডাউনলোড করো।",
      heroBtnPlay: "🎮 গেম বেছে নাও",
      heroBtnHow: "✨ কীভাবে খেলবে",
      chipFree: "১০০% ফ্রি",
      chipNoAds: "কোনো বিজ্ঞাপন নেই",
      chipNoLogin: "লগইন লাগে না",
      chipVoices: "বাংলা-ইংরেজি বলা ব্যাঙ!",
      gamesKicker: "৪টি মজার জগৎ",
      gamesTitle: "তোমার অ্যাডভেঞ্চার বেছে নাও!",
      gamesSub: "যেকোনো গেমে ক্লিক করে ব্রাউজারে অনলাইনে খেলো অথবা পিসি ভার্সন ডাউনলোড করো।",
      filterAll: "🌈 সব ৪টি গেম",
      filterOcean: "🐠 সমুদ্র",
      filterPond: "🐸 পুকুর",
      filterGarden: "🐛 বাগান",
      filterSky: "🐉 আকাশ",
      statusLive: "এখনই খেলো",
      statusSoon: "শীঘ্রই আসছে",
      playOnline: "▶ অনলাইনে খেলো",
      previewCard: "👀 এক ঝলক দেখো",
      pcDownload: "⬇ পিসি জিপ",
      howToPlayBtn: "নিয়ম",
      diffLabels: ["", "★ সহজ", "★★ মজার", "★★★ দারুণ"],
      stickerTitle: "আমার এক্সপ্লোরার স্টিকার",
      stickerSub: "প্রতিটি গেমে ক্লিক করে ৪টি স্টিকার সংগ্রহ করো!",
      stickerEarned: (n) => `বাহ! তুমি "${n}" স্টিকার জিতেছো!`,
      stickerDoneAll: "সব ৪টি স্টিকার জিতে নিয়েছো! তুমি সুপার এক্সপ্লোরার! 🏆",
      howKicker: "খুবই সহজ",
      howTitle: "মাত্র ৩ ধাপে খেলা শুরু করো",
      howSub: "ছোট্ট হাতের জন্য সহজ আর আনন্দময় ডিজাইন।",
      step1Title: "একটি জগৎ বেছে নাও",
      step1Text: "সমুদ্র, পুকুর, বাগান বা আকাশ—আজ যেটা সবচেয়ে ভালো লাগে সেটাই খোলো!",
      step2Title: "ক্লিক বা অ্যারো চাপো",
      step2Text: "অ্যারো কি, WASD বা মাউস দিয়ে সাঁতার কাটো, লাফ দাও, ফল খাও আর উড়ে বেড়াও।",
      step3Title: "বড় হও ও স্টার জেতো",
      step3Text: "সোনালি উপহার ধরো, পাওয়ার-আপ নাও আর নিজের সেরা স্কোর ভাঙো!",
      parentsKicker: "নিরাপদ ও পরিচ্ছন্ন",
      parentsTitle: "শিশুদের উপযোগী, অভিভাবকদের ভরসা",
      safe1Title: "বিজ্ঞাপনমুক্ত",
      safe1Text: "কোনো অ্যাড ব্যানার, পপ-আপ বা অপ্রয়োজনীয় কেনাকাটা নেই।",
      safe2Title: "অ্যাকাউন্ট লাগে না",
      safe2Text: "কোনো সাইন-আপ বা তথ্য সংগ্রহ নেই। স্টিকার শুধু এই ব্রাউজারেই থাকে।",
      safe3Title: "সহজ সাউন্ড কন্ট্রোল",
      safe3Text: "প্রতিটি গেমেই [M] চেপে সাউন্ড বন্ধ করা যায়, আর ব্যাঙ বাংলা ও ইংরেজি বলে!",
      safe4Title: "ব্রাউজার ও পিসি",
      safe4Text: "অনলাইনে সরাসরি খেলা যাবে, আবার অফলাইন Windows জিপও ডাউনলোড করা যাবে।",
      parentsNote:
        "অভিভাবকদের জন্য টিপস: ওয়েব ভার্সনগুলো কম্পিউটারের ব্রাউজারে (Chrome, Edge, Firefox) কিবোর্ড বা মাউস দিয়ে সবচেয়ে ভালো চলে। পুরোনো ল্যাপটপে অফলাইন পিসি ভার্সন আরও দ্রুত চলবে।",
      modalControls: "কন্ট্রোল করার নিয়ম",
      modalHighlights: "মজার ফিচারসমূহ",
      modalCloseAria: "গাইড বন্ধ করো",
      noReleaseToast:
        "পিসি ডাউনলোড লিংক চালু করতে assets/js/games-config.js-এ আপনার GitHub username ও repo নাম বসান!",
      footerCopy: "© ২০২৬ দ্য ওয়ান্ডার পড (Hakir-Mubarmaj) • শিশুদের জন্য নিরাপদ গেম পোর্টাল।",
      footerTop: "উপরে যাও ↑",
      footerRepo: "GitHub Releases",
      mascotOcean: "সমুদ্র",
      mascotPond: "পুকুর",
      mascotGarden: "বাগান",
      mascotSky: "আকাশ",
    },
  };

  let state = {
    lang: localStorage.getItem(STORAGE_KEYS.lang) || CFG.defaultLang || "en",
    muted: localStorage.getItem(STORAGE_KEYS.muted) === "true",
    filter: "all",
    stickers: loadStickers(),
  };

  if (state.lang !== "en" && state.lang !== "bn") state.lang = "en";

  function loadStickers() {
    try {
      const raw = JSON.parse(localStorage.getItem(STORAGE_KEYS.stickers) || "[]");
      return Array.isArray(raw) ? raw : [];
    } catch (_) {
      return [];
    }
  }

  function saveStickers() {
    try {
      localStorage.setItem(STORAGE_KEYS.stickers, JSON.stringify(state.stickers));
    } catch (_) {}
  }

  // Synthesized cute toybox UI sounds using Web Audio API (no external audio files needed)
  let audioCtx = null;
  function playTone(type) {
    if (state.muted) return;
    try {
      const AC = window.AudioContext || window.webkitAudioContext;
      if (!AC) return;
      if (!audioCtx) audioCtx = new AC();
      if (audioCtx.state === "suspended") audioCtx.resume();
      const now = audioCtx.currentTime;
      const osc = audioCtx.createOscillator();
      const gain = audioCtx.createGain();
      osc.connect(gain);
      gain.connect(audioCtx.destination);

      if (type === "pop") {
        osc.type = "sine";
        osc.frequency.setValueAtTime(420, now);
        osc.frequency.exponentialRampToValueAtTime(760, now + 0.08);
        gain.gain.setValueAtTime(0.11, now);
        gain.gain.exponentialRampToValueAtTime(0.001, now + 0.12);
        osc.start(now);
        osc.stop(now + 0.13);
      } else if (type === "sparkle") {
        osc.type = "triangle";
        osc.frequency.setValueAtTime(660, now);
        osc.frequency.setValueAtTime(880, now + 0.06);
        osc.frequency.setValueAtTime(1120, now + 0.12);
        gain.gain.setValueAtTime(0.09, now);
        gain.gain.exponentialRampToValueAtTime(0.001, now + 0.25);
        osc.start(now);
        osc.stop(now + 0.26);
      } else {
        osc.type = "sine";
        osc.frequency.setValueAtTime(520, now);
        osc.frequency.exponentialRampToValueAtTime(640, now + 0.09);
        gain.gain.setValueAtTime(0.08, now);
        gain.gain.exponentialRampToValueAtTime(0.001, now + 0.12);
        osc.start(now);
        osc.stop(now + 0.13);
      }
    } catch (_) {}
  }

  let toastTimer = null;
  function showToast(message) {
    const el = document.getElementById("toast");
    if (!el) return;
    el.textContent = message;
    el.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => el.classList.remove("show"), 3200);
  }

  function launchConfetti(originX, originY) {
    if (window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      return;
    }
    const colors = ["#ff5d8f", "#ffd43b", "#2ecc71", "#0ea5e9", "#8b5cf6", "#ff8c42"];
    for (let i = 0; i < 18; i++) {
      const p = document.createElement("span");
      p.className = "confetti-piece";
      const angle = (Math.PI * 2 * i) / 18 + (Math.random() - 0.5) * 0.4;
      const dist = 60 + Math.random() * 90;
      p.style.left = `${originX}px`;
      p.style.top = `${originY}px`;
      p.style.background = colors[i % colors.length];
      p.style.setProperty("--tx", `${Math.cos(angle) * dist}px`);
      p.style.setProperty("--ty", `${Math.sin(angle) * dist - 30}px`);
      document.body.appendChild(p);
      setTimeout(() => p.remove(), 1150);
    }
  }

  function unlockSticker(game, event) {
    if (!state.stickers.includes(game.id)) {
      state.stickers.push(game.id);
      saveStickers();
      renderStickers();
      playTone("sparkle");
      const x = event && event.clientX ? event.clientX : window.innerWidth / 2;
      const y = event && event.clientY ? event.clientY : window.innerHeight / 2;
      launchConfetti(x, y);
      const t = I18N[state.lang];
      const msg =
        state.stickers.length === CFG.games.length
          ? t.stickerDoneAll
          : t.stickerEarned(game.sticker[state.lang]);
      showToast(msg);
    }
  }

  function applyTranslations() {
    const t = I18N[state.lang];
    document.documentElement.lang = state.lang;
    document.documentElement.classList.toggle("lang-bn", state.lang === "bn");

    document.querySelectorAll("[data-i18n]").forEach((el) => {
      const key = el.getAttribute("data-i18n");
      if (typeof t[key] === "string") {
        el.textContent = t[key];
      }
    });

    const soundBtn = document.getElementById("soundToggle");
    if (soundBtn) {
      soundBtn.classList.toggle("is-muted", state.muted);
      soundBtn.innerHTML = `${state.muted ? "🔇" : "🔊"} <span>${state.muted ? t.soundOff : t.soundOn}</span>`;
      soundBtn.setAttribute("aria-pressed", String(!state.muted));
    }

    const langBtn = document.getElementById("langToggle");
    if (langBtn) {
      langBtn.innerHTML = `🌐 <span>${t.langBtn}</span>`;
    }

    const repoLink = document.getElementById("footerRepoLink");
    if (repoLink) {
      const url = window.getRepoUrl ? window.getRepoUrl() : "";
      if (url && CFG.showGithubFooterLink) {
        repoLink.href = url + "/releases";
        repoLink.hidden = false;
      } else {
        repoLink.hidden = true;
      }
    }
  }

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function renderGames() {
    const grid = document.getElementById("gamesGrid");
    if (!grid) return;
    const t = I18N[state.lang];

    const list =
      state.filter === "all"
        ? CFG.games
        : CFG.games.filter((g) => g.world === state.filter);

    grid.innerHTML = list
      .map((game) => {
        const gText = game[state.lang] || game.en;
        const isLive = game.status === "live";
        const dlUrl = window.getGameDownloadUrl(game);
        const dlPlaceholder = dlUrl === "#setup-releases-link";
        const diffText = t.diffLabels[game.difficulty] || t.diffLabels[2];

        return `
          <article class="game-card" style="--card-accent:${game.theme.primary};--card-dark:${game.theme.primaryDark};--card-soft:${game.theme.soft};" data-world="${escapeHtml(game.world)}">
            <div class="card-banner">
              <img class="banner-img" src="${escapeHtml(game.banner)}" alt="${escapeHtml(gText.title)} banner" loading="lazy" />
              <span class="banner-world-pill">${escapeHtml(gText.badge)}</span>
              <span class="banner-status-pill ${isLive ? "status-live" : "status-soon"}">${isLive ? t.statusLive : t.statusSoon}</span>
            </div>
            <div class="card-body">
              <div class="card-top-row">
                <img class="card-icon" src="${escapeHtml(game.icon)}" alt="${escapeHtml(gText.title)} icon" width="60" height="60" />
                <div class="card-title-wrap">
                  <h3>${escapeHtml(gText.title)}</h3>
                  <p class="card-tagline">${escapeHtml(gText.tagline)}</p>
                </div>
              </div>
              <div class="card-meta-row">
                <span class="meta-chip">👶 ${escapeHtml(game.age[state.lang])}</span>
                <span class="meta-chip">${escapeHtml(diffText)}</span>
                <span class="meta-chip">${escapeHtml(game.sticker.icon)} ${escapeHtml(game.sticker[state.lang])}</span>
              </div>
              <div class="card-actions">
                <a class="btn btn-play btn-sm" href="${escapeHtml(game.onlineUrl)}" data-action="play" data-id="${escapeHtml(game.id)}">
                  ${isLive ? t.playOnline : t.previewCard}
                </a>
                <a class="btn btn-cream btn-sm btn-pc" href="${escapeHtml(dlUrl)}" ${dlPlaceholder ? "" : 'target="_blank" rel="noopener"'} data-action="download" data-id="${escapeHtml(game.id)}">
                  ${t.pcDownload}
                </a>
                <button type="button" class="btn btn-sun btn-sm btn-icon-only" data-action="guide" data-id="${escapeHtml(game.id)}" aria-label="${escapeHtml(t.howToPlayBtn)}: ${escapeHtml(gText.title)}" title="${escapeHtml(t.howToPlayBtn)}">
                  ℹ️
                </button>
              </div>
            </div>
          </article>
        `;
      })
      .join("");

    grid.querySelectorAll("[data-action]").forEach((el) => {
      el.addEventListener("click", (e) => {
        const id = el.getAttribute("data-id");
        const action = el.getAttribute("data-action");
        const game = CFG.games.find((g) => g.id === id);
        if (!game) return;

        if (action === "guide") {
          playTone("pop");
          openModal(game);
        } else if (action === "download") {
          const url = window.getGameDownloadUrl(game);
          if (url === "#setup-releases-link") {
            e.preventDefault();
            playTone("chime");
            showToast(t.noReleaseToast);
          } else {
            unlockSticker(game, e);
          }
        } else if (action === "play") {
          playTone("pop");
          unlockSticker(game, e);
        }
      });
    });
  }

  function renderStickers() {
    const wrap = document.getElementById("stickerSlots");
    if (!wrap) return;
    wrap.innerHTML = CFG.games
      .map((game) => {
        const got = state.stickers.includes(game.id);
        return `
          <div class="sticker-slot ${got ? "unlocked" : ""}" title="${escapeHtml(game.sticker[state.lang])}">
            <span class="s-emoji">${escapeHtml(game.sticker.icon)}</span>
            <span class="s-name">${escapeHtml(game.sticker[state.lang])}</span>
          </div>
        `;
      })
      .join("");
  }

  // Modal logic
  const modalBackdrop = document.getElementById("gameModal");
  const modalBody = document.getElementById("modalContent");

  function openModal(game) {
    if (!modalBackdrop || !modalBody) return;
    const t = I18N[state.lang];
    const gText = game[state.lang] || game.en;
    const isLive = game.status === "live";
    const dlUrl = window.getGameDownloadUrl(game);
    const dlPlaceholder = dlUrl === "#setup-releases-link";

    modalBody.innerHTML = `
      <img class="modal-banner" src="${escapeHtml(game.banner)}" alt="${escapeHtml(gText.title)}" />
      <div class="modal-content">
        <h2>${escapeHtml(game.sticker.icon)} ${escapeHtml(gText.title)}</h2>
        <p class="modal-desc">${escapeHtml(gText.description)}</p>
        <div class="modal-section-title">🎮 ${escapeHtml(t.modalControls)}</div>
        <ul class="controls-list">
          ${gText.controls
            .map(
              (c) => `<li><span class="ctrl-key">${escapeHtml(c.key)}</span><br/>${escapeHtml(c.label)}</li>`
            )
            .join("")}
        </ul>
        <div class="modal-section-title">✨ ${escapeHtml(t.modalHighlights)}</div>
        <ul class="highlights-list">
          ${gText.highlights.map((h) => `<li>${escapeHtml(h)}</li>`).join("")}
        </ul>
        <div class="modal-actions">
          <a class="btn btn-leaf" href="${escapeHtml(game.onlineUrl)}" id="modalPlayBtn">${isLive ? t.playOnline : t.previewCard}</a>
          <a class="btn btn-sky" href="${escapeHtml(dlUrl)}" ${dlPlaceholder ? "" : 'target="_blank" rel="noopener"'} id="modalDlBtn">${t.pcDownload}</a>
        </div>
      </div>
    `;

    const playBtn = document.getElementById("modalPlayBtn");
    if (playBtn) {
      playBtn.addEventListener("click", (e) => unlockSticker(game, e));
    }
    const dlBtn = document.getElementById("modalDlBtn");
    if (dlBtn) {
      dlBtn.addEventListener("click", (e) => {
        if (dlPlaceholder) {
          e.preventDefault();
          showToast(t.noReleaseToast);
        } else {
          unlockSticker(game, e);
        }
      });
    }

    modalBackdrop.classList.add("open");
    modalBackdrop.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
  }

  function closeModal() {
    if (!modalBackdrop) return;
    modalBackdrop.classList.remove("open");
    modalBackdrop.setAttribute("aria-hidden", "true");
    document.body.style.overflow = "";
  }

  function bindEvents() {
    const soundBtn = document.getElementById("soundToggle");
    if (soundBtn) {
      soundBtn.addEventListener("click", () => {
        state.muted = !state.muted;
        localStorage.setItem(STORAGE_KEYS.muted, String(state.muted));
        applyTranslations();
        if (!state.muted) playTone("pop");
      });
    }

    const langBtn = document.getElementById("langToggle");
    if (langBtn) {
      langBtn.addEventListener("click", () => {
        state.lang = state.lang === "en" ? "bn" : "en";
        localStorage.setItem(STORAGE_KEYS.lang, state.lang);
        applyTranslations();
        renderGames();
        renderStickers();
        playTone("pop");
      });
    }

    document.querySelectorAll(".filter-pill").forEach((pill) => {
      pill.addEventListener("click", () => {
        state.filter = pill.getAttribute("data-filter") || "all";
        document.querySelectorAll(".filter-pill").forEach((p) => p.classList.remove("active"));
        pill.classList.add("active");
        playTone("pop");
        renderGames();
      });
    });

    // Mascot quick jump links set matching filter automatically
    document.querySelectorAll(".mascot-tile").forEach((tile) => {
      tile.addEventListener("click", () => {
        const w = tile.getAttribute("data-filter-target");
        if (w) {
          state.filter = w;
          document.querySelectorAll(".filter-pill").forEach((p) => {
            p.classList.toggle("active", p.getAttribute("data-filter") === w);
          });
          renderGames();
          playTone("pop");
        }
      });
    });

    const closeBtn = document.getElementById("modalCloseBtn");
    if (closeBtn) closeBtn.addEventListener("click", closeModal);
    if (modalBackdrop) {
      modalBackdrop.addEventListener("click", (e) => {
        if (e.target === modalBackdrop) closeModal();
      });
    }
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape") closeModal();
    });
  }

  // Initialize
  applyTranslations();
  renderGames();
  renderStickers();
  bindEvents();
})();
