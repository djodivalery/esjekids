(() => {
  "use strict";

  const STORAGE_KEY = "esjekids_v1_state";

  // ====== CURRICULUM DATA ======
  const DATA = {
    huruf: [
      { key: "A", lower: "a", word: "Apel", emoji: "🍎", color: "#ef4444" },
      { key: "B", lower: "b", word: "Bola", emoji: "⚽", color: "#3b82f6" },
      { key: "C", lower: "c", word: "Cerita", emoji: "📖", color: "#f59e0b" },
      { key: "D", lower: "d", word: "Domba", emoji: "🐑", color: "#14b8a6" },
      { key: "E", lower: "e", word: "Elang", emoji: "🦅", color: "#8b5cf6" },
      { key: "F", lower: "f", word: "Foto", emoji: "📷", color: "#ec4899" },
      { key: "G", lower: "g", word: "Gajah", emoji: "🐘", color: "#64748b" },
      { key: "H", lower: "h", word: "Harimau", emoji: "🐯", color: "#f97316" },
      { key: "I", lower: "i", word: "Ikan", emoji: "🐟", color: "#0ea5e9" },
      { key: "J", lower: "j", word: "Jeruk", emoji: "🍊", color: "#f97316" },
      { key: "K", lower: "k", word: "Kucing", emoji: "🐱", color: "#d97706" },
      { key: "L", lower: "l", word: "Lampu", emoji: "💡", color: "#eab308" },
      { key: "M", lower: "m", word: "Mobil", emoji: "🚗", color: "#ef4444" },
      { key: "N", lower: "n", word: "Nanas", emoji: "🍍", color: "#eab308" },
      { key: "O", lower: "o", word: "Obat", emoji: "💊", color: "#10b981" },
      { key: "P", lower: "p", word: "Pisang", emoji: "🍌", color: "#f59e0b" },
      { key: "Q", lower: "q", word: "Quran", emoji: "📗", color: "#16a34a" },
      { key: "R", lower: "r", word: "Roti", emoji: "🍞", color: "#b45309" },
      { key: "S", lower: "s", word: "Sapi", emoji: "🐮", color: "#0d9488" },
      { key: "T", lower: "t", word: "Topi", emoji: "🧢", color: "#2563eb" },
      { key: "U", lower: "u", word: "Ular", emoji: "🐍", color: "#22c55e" },
      { key: "V", lower: "v", word: "Vas", emoji: "🏺", color: "#db2777" },
      { key: "W", lower: "w", word: "Wortel", emoji: "🥕", color: "#ea580c" },
      { key: "X", lower: "x", word: "Xilofon", emoji: "🎶", color: "#8b5cf6" },
      { key: "Y", lower: "y", word: "Yoyo", emoji: "🪀", color: "#e11d48" },
      { key: "Z", lower: "z", word: "Zebra", emoji: "🦓", color: "#475569" }
    ],
    angka: [
      { key: "1", word: "Satu", emoji: "🍎", count: 1, color: "#ef4444" },
      { key: "2", word: "Dua", emoji: "🍓", count: 2, color: "#f43f5e" },
      { key: "3", word: "Tiga", emoji: "🍊", count: 3, color: "#f97316" },
      { key: "4", word: "Empat", emoji: "🍌", count: 4, color: "#eab308" },
      { key: "5", word: "Lima", emoji: "⭐", count: 5, color: "#f59e0b" },
      { key: "6", word: "Enam", emoji: "🎈", count: 6, color: "#3b82f6" },
      { key: "7", word: "Tujuh", emoji: "🦋", count: 7, color: "#14b8a6" },
      { key: "8", word: "Delapan", emoji: "🍒", count: 8, color: "#ec4899" },
      { key: "9", word: "Sembilan", emoji: "🌼", count: 9, color: "#84cc16" },
      { key: "10", word: "Sepuluh", emoji: "🍪", count: 10, color: "#b45309" }
    ],
    warna: [
      { key: "Merah", hex: "#ef4444", example: "Apel merah", emoji: "🍎" },
      { key: "Biru", hex: "#3b82f6", example: "Langit biru", emoji: "🐳" },
      { key: "Kuning", hex: "#facc15", example: "Pisang kuning", emoji: "🍌" },
      { key: "Hijau", hex: "#22c55e", example: "Daun hijau", emoji: "🐸" },
      { key: "Oranye", hex: "#f97316", example: "Jeruk oranye", emoji: "🍊" },
      { key: "Ungu", hex: "#a855f7", example: "Anggur ungu", emoji: "🍇" },
      { key: "Merah Muda", hex: "#f472b6", example: "Bunga merah muda", emoji: "🌸" },
      { key: "Cokelat", hex: "#92400e", example: "Beruang cokelat", emoji: "🧸" }
    ],
    bentuk: [
      {
        key: "Lingkaran",
        example: "Seperti bola dan jam dinding",
        color: "#f43f5e",
        svg: `<svg width="130" height="130" viewBox="0 0 120 120"><circle cx="60" cy="60" r="46" fill="#f43f5e" stroke="#be123c" stroke-width="6"/></svg>`
      },
      {
        key: "Persegi",
        example: "Punya 4 sisi sama panjang",
        color: "#3b82f6",
        svg: `<svg width="130" height="130" viewBox="0 0 120 120"><rect x="18" y="18" width="84" height="84" rx="12" fill="#3b82f6" stroke="#1d4ed8" stroke-width="6"/></svg>`
      },
      {
        key: "Segitiga",
        example: "Seperti atap rumah",
        color: "#f59e0b",
        svg: `<svg width="130" height="130" viewBox="0 0 120 120"><polygon points="60,14 106,102 14,102" fill="#f59e0b" stroke="#b45309" stroke-width="6" stroke-linejoin="round"/></svg>`
      },
      {
        key: "Persegi Panjang",
        example: "Seperti buku dan pintu",
        color: "#14b8a6",
        svg: `<svg width="140" height="110" viewBox="0 0 140 100"><rect x="10" y="18" width="120" height="64" rx="10" fill="#14b8a6" stroke="#0f766e" stroke-width="6"/></svg>`
      },
      {
        key: "Bintang",
        example: "Bersinar di langit malam",
        color: "#eab308",
        svg: `<svg width="130" height="130" viewBox="0 0 120 120"><polygon points="60,10 75,42 110,46 84,71 91,106 60,89 29,106 36,71 10,46 45,42" fill="#facc15" stroke="#ca8a04" stroke-width="5" stroke-linejoin="round"/></svg>`
      },
      {
        key: "Hati",
        example: "Simbol sayang untuk Ayah dan Bunda",
        color: "#ec4899",
        svg: `<svg width="130" height="130" viewBox="0 0 120 120"><path d="M60 102 C22 76 12 46 28 28 C41 13 56 22 60 32 C64 22 79 13 92 28 C108 46 98 76 60 102 Z" fill="#ec4899" stroke="#be185d" stroke-width="5" stroke-linejoin="round"/></svg>`
      }
    ],
    hewan: [
      { key: "Kucing", emoji: "🐱", sound: "Meong! Meong!", fact: "Suka bermain dan tidur siang." },
      { key: "Anjing", emoji: "🐶", sound: "Guk! Guk!", fact: "Teman yang setia dan ceria." },
      { key: "Sapi", emoji: "🐮", sound: "Mooo!", fact: "Menghasilkan susu segar." },
      { key: "Bebek", emoji: "🦆", sound: "Kwek! Kwek!", fact: "Pandai berenang di air." },
      { key: "Ayam", emoji: "🐔", sound: "Petok! Petok!", fact: "Bangun pagi-pagi sekali." },
      { key: "Singa", emoji: "🦁", sound: "Roaaar!", fact: "Hewan gagah di padang rumput." },
      { key: "Gajah", emoji: "🐘", sound: "Preett!", fact: "Punya belalai panjang." },
      { key: "Katak", emoji: "🐸", sound: "Krok! Krok!", fact: "Suka melompat di dekat kolam." }
    ],
    hijaiyah: [
      { key: "Alif", glyph: "ا", fatha: "أَ", read: "a" },
      { key: "Ba", glyph: "ب", fatha: "بَ", read: "ba" },
      { key: "Ta", glyph: "ت", fatha: "تَ", read: "ta" },
      { key: "Tsa", glyph: "ث", fatha: "ثَ", read: "tsa" },
      { key: "Jim", glyph: "ج", fatha: "جَ", read: "ja" },
      { key: "Ha", glyph: "ح", fatha: "حَ", read: "ha" },
      { key: "Kha", glyph: "خ", fatha: "خَ", read: "kha" },
      { key: "Dal", glyph: "د", fatha: "دَ", read: "da" },
      { key: "Dzal", glyph: "ذ", fatha: "ذَ", read: "dza" },
      { key: "Ra", glyph: "ر", fatha: "رَ", read: "ra" },
      { key: "Zai", glyph: "ز", fatha: "زَ", read: "za" },
      { key: "Sin", glyph: "س", fatha: "سَ", read: "sa" },
      { key: "Syin", glyph: "ش", fatha: "شَ", read: "sya" },
      { key: "Shad", glyph: "ص", fatha: "صَ", read: "sha" },
      { key: "Dhad", glyph: "ض", fatha: "ضَ", read: "dha" },
      { key: "Tha", glyph: "ط", fatha: "طَ", read: "tha" },
      { key: "Zha", glyph: "ظ", fatha: "ظَ", read: "zha" },
      { key: "'Ain", glyph: "ع", fatha: "عَ", read: "'a" },
      { key: "Ghain", glyph: "غ", fatha: "غَ", read: "gha" },
      { key: "Fa", glyph: "ف", fatha: "فَ", read: "fa" },
      { key: "Qaf", glyph: "ق", fatha: "قَ", read: "qa" },
      { key: "Kaf", glyph: "ك", fatha: "كَ", read: "ka" },
      { key: "Lam", glyph: "ل", fatha: "لَ", read: "la" },
      { key: "Mim", glyph: "م", fatha: "مَ", read: "ma" },
      { key: "Nun", glyph: "ن", fatha: "نَ", read: "na" },
      { key: "Wau", glyph: "و", fatha: "وَ", read: "wa" },
      { key: "Ha", glyph: "ه", fatha: "هَ", read: "ha" },
      { key: "Ya", glyph: "ي", fatha: "يَ", read: "ya" }
    ],
    inggris: [
      { key: "Apple", indo: "Apel", emoji: "🍎", read: "e-pel" },
      { key: "Ball", indo: "Bola", emoji: "⚽", read: "bol" },
      { key: "Cat", indo: "Kucing", emoji: "🐱", read: "ket" },
      { key: "Dog", indo: "Anjing", emoji: "🐶", read: "dog" },
      { key: "Sun", indo: "Matahari", emoji: "☀️", read: "san" },
      { key: "Star", indo: "Bintang", emoji: "⭐", read: "star" },
      { key: "Moon", indo: "Bulan", emoji: "🌙", read: "mun" },
      { key: "Car", indo: "Mobil", emoji: "🚗", read: "kar" },
      { key: "Fish", indo: "Ikan", emoji: "🐟", read: "fish" },
      { key: "Book", indo: "Buku", emoji: "📖", read: "buk" },
      { key: "Milk", indo: "Susu", emoji: "🥛", read: "milk" },
      { key: "Flower", indo: "Bunga", emoji: "🌸", read: "flau-wer" }
    ]
  };

  const PUZZLE_POOL = [
    { id: "apple", emoji: "🍎", label: "Apel" },
    { id: "cat", emoji: "🐱", label: "Kucing" },
    { id: "star", emoji: "⭐", label: "Bintang" },
    { id: "car", emoji: "🚗", label: "Mobil" },
    { id: "duck", emoji: "🦆", label: "Bebek" },
    { id: "flower", emoji: "🌸", label: "Bunga" },
    { id: "balloon", emoji: "🎈", label: "Balon" },
    { id: "sun", emoji: "☀️", label: "Matahari" }
  ];

  const MODULE_META = {
    huruf: { title: "Huruf A–Z", speakLabel: "Belajar Huruf" },
    angka: { title: "Angka 1–10", speakLabel: "Belajar Angka" },
    warna: { title: "Warna Ceria", speakLabel: "Belajar Warna" },
    bentuk: { title: "Bentuk Seru", speakLabel: "Belajar Bentuk" },
    hewan: { title: "Dunia Hewan", speakLabel: "Dunia Hewan" },
    hijaiyah: { title: "Huruf Hijaiyah", speakLabel: "Belajar Hijaiyah" },
    inggris: { title: "Bahasa Inggris", speakLabel: "Bahasa Inggris Dasar" }
  };

  const STICKERS = [
    { id: "s1", emoji: "🌈", title: "Pelangi Ceria", req: 1 },
    { id: "s2", emoji: "🐥", title: "Anak Ayam Lucu", req: 3 },
    { id: "s3", emoji: "🚀", title: "Roket Pintar", req: 6 },
    { id: "s4", emoji: "🧁", title: "Kue Bintang", req: 10 },
    { id: "s5", emoji: "🦄", title: "Kuda Ajaib", req: 15 },
    { id: "s6", emoji: "🐬", title: "Lumba-lumba", req: 20 },
    { id: "s7", emoji: "🦖", title: "Dino Ramah", req: 25 },
    { id: "s8", emoji: "👑", title: "Juara EsjeKids", req: 35 }
  ];

  // ====== STATE ======
  const defaultState = {
    childName: "",
    stars: 0,
    soundOn: true,
    timerMinutes: 15,
    quizzesCompleted: 0,
    best: { huruf: 0, angka: 0, warna: 0, bentuk: 0, hewan: 0, hijaiyah: 0, inggris: 0 }
  };

  let state = loadState();
  let currentModule = "huruf";
  let currentIndex = 0;
  let currentMode = "learn";
  let countedMap = {};
  let quiz = null;
  let gateAnswer = 7;
  let sessionStartMs = Date.now();
  let breakTimerId = null;

  // ====== AUDIO ENGINE (Web Audio + Web Speech API) ======
  let audioCtx = null;

  function ensureAudioCtx() {
    if (!audioCtx && (window.AudioContext || window.webkitAudioContext)) {
      const Ctx = window.AudioContext || window.webkitAudioContext;
      audioCtx = new Ctx();
    }
    if (audioCtx && audioCtx.state === "suspended") {
      audioCtx.resume().catch(() => {});
    }
    return audioCtx;
  }

  function playTone(freq, duration = 0.12, type = "sine", delay = 0, vol = 0.14) {
    if (!state.soundOn) return;
    const ctx = ensureAudioCtx();
    if (!ctx) return;
    const now = ctx.currentTime + delay;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(freq, now);
    gain.gain.setValueAtTime(0.001, now);
    gain.gain.exponentialRampToValueAtTime(vol, now + 0.015);
    gain.gain.exponentialRampToValueAtTime(0.001, now + duration);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(now);
    osc.stop(now + duration + 0.02);
  }

  function playClick() {
    playTone(520, 0.07, "triangle", 0, 0.09);
  }

  function playSuccess() {
    playTone(523.25, 0.12, "triangle", 0, 0.14);
    playTone(659.25, 0.12, "triangle", 0.09, 0.14);
    playTone(783.99, 0.18, "triangle", 0.18, 0.16);
  }

  function playFanfare() {
    playTone(523.25, 0.13, "triangle", 0, 0.14);
    playTone(659.25, 0.13, "triangle", 0.1, 0.14);
    playTone(783.99, 0.13, "triangle", 0.2, 0.14);
    playTone(1046.5, 0.32, "triangle", 0.3, 0.16);
  }

  function playWrong() {
    playTone(260, 0.14, "sine", 0, 0.12);
    playTone(210, 0.18, "sine", 0.11, 0.11);
  }

  function speak(text, lang = "id-ID") {
    if (!state.soundOn) return;
    if (!("speechSynthesis" in window)) return;
    try {
      window.speechSynthesis.cancel();
      const utter = new SpeechSynthesisUtterance(text);
      utter.lang = lang;
      utter.rate = lang === "en-US" ? 0.88 : 0.92;
      utter.pitch = 1.06;
      window.speechSynthesis.speak(utter);
    } catch (_) {
      // Ignore speech errors on restricted devices
    }
  }

  // ====== STORAGE ======
  function loadState() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return structuredClone(defaultState);
      const parsed = JSON.parse(raw);
      return {
        ...structuredClone(defaultState),
        ...parsed,
        best: { ...defaultState.best, ...(parsed.best || {}) }
      };
    } catch (_) {
      return structuredClone(defaultState);
    }
  }

  function saveState() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch (_) {}
  }

  // ====== DOM HELPERS ======
  const $ = (id) => document.getElementById(id);

  function showView(viewId) {
    document.querySelectorAll(".view").forEach((v) => v.classList.remove("view-active"));
    $(viewId).classList.add("view-active");
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function launchConfetti(count = 24) {
    const layer = $("confetti-layer");
    const colors = ["#f59e0b", "#f43f5e", "#14b8a6", "#3b82f6", "#22c55e", "#ec4899"];
    for (let i = 0; i < count; i++) {
      const piece = document.createElement("div");
      piece.className = "confetti-piece";
      piece.style.left = `${Math.random() * 100}%`;
      piece.style.background = colors[i % colors.length];
      piece.style.width = `${8 + Math.random() * 9}px`;
      piece.style.height = `${8 + Math.random() * 9}px`;
      piece.style.animationDelay = `${Math.random() * 0.25}s`;
      piece.style.animationDuration = `${1.15 + Math.random() * 0.7}s`;
      layer.appendChild(piece);
      setTimeout(() => piece.remove(), 2200);
    }
  }

  function refreshHeaderAndHome() {
    const name = state.childName.trim();
    $("greeting-title").textContent = name ? `Halo, ${name}! 👋` : "Halo, Adik Hebat! 👋";
    $("star-count").textContent = state.stars;
    $("sticker-star-total").textContent = state.stars;
    $("sound-icon").textContent = state.soundOn ? "🔊" : "🔇";
    $("btn-toggle-sfx-parent").textContent = state.soundOn ? "Suara: Aktif" : "Suara: Mati";

    ["huruf", "angka", "warna", "bentuk", "hewan", "hijaiyah", "inggris"].forEach((mod) => {
      const el = $(`badge-${mod}`);
      if (el) el.textContent = `${state.best[mod] || 0}/5`;
    });
  }

  // ====== OPEN MODULE ======
  function openModule(mod, mode = "learn") {
    playClick();
    if (mod === "gambar") {
      showView("view-draw");
      initCanvasOnce();
      speak("Ayo menggambar sesukamu!");
      return;
    }
    if (mod === "puzzle") {
      showView("view-puzzle");
      startPuzzleGame(puzzlePairsTarget);
      speak("Ayo cocokkan gambar yang sama!");
      return;
    }
    currentModule = mod;
    currentIndex = 0;
    countedMap = {};
    $("activity-title").textContent = MODULE_META[mod].title;
    showView("view-activity");
    setMode(mode);
  }

  function setMode(mode) {
    currentMode = mode;
    const isLearn = mode === "learn";
    $("tab-learn").classList.toggle("active", isLearn);
    $("tab-learn").setAttribute("aria-selected", String(isLearn));
    $("tab-quiz").classList.toggle("active", !isLearn);
    $("tab-quiz").setAttribute("aria-selected", String(!isLearn));

    $("panel-learn").classList.toggle("hidden", !isLearn);
    $("panel-quiz").classList.toggle("hidden", isLearn);

    if (isLearn) {
      renderLearnStrip();
      renderLearnCard();
    } else {
      startQuiz();
    }
  }

  // ====== LEARN MODE ======
  function getLearnSpeech(mod, item) {
    switch (mod) {
      case "huruf":
        return `${item.key}. Untuk ${item.word}.`;
      case "angka":
        return `Angka ${item.key}, ${item.word}.`;
      case "warna":
        return `Ini warna ${item.key}. Seperti ${item.example}.`;
      case "bentuk":
        return `Ini bentuk ${item.key}. ${item.example}.`;
      case "hewan":
        return `Ini ${item.key}. Suaranya ${item.sound}`;
      case "hijaiyah":
        return `Huruf ${item.key}. Dibaca ${item.read}.`;
      case "inggris":
        return item.key;
      default:
        return item.key;
    }
  }

  function speakLearnItem(mod, item) {
    if (mod === "inggris") {
      speak(item.key, "en-US");
    } else {
      speak(getLearnSpeech(mod, item), "id-ID");
    }
  }

  function renderLearnStrip() {
    const strip = $("learn-strip");
    strip.innerHTML = "";
    const items = DATA[currentModule];
    items.forEach((item, idx) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "strip-btn" + (idx === currentIndex ? " active" : "") + (currentModule === "hijaiyah" ? " arabic-glyph" : "");
      if (currentModule === "hewan") {
        btn.textContent = item.emoji;
      } else if (currentModule === "hijaiyah") {
        btn.textContent = item.glyph;
      } else if (currentModule === "inggris") {
        btn.textContent = item.emoji;
      } else {
        btn.textContent = item.key;
      }
      btn.title = item.key;
      btn.addEventListener("click", () => {
        playClick();
        currentIndex = idx;
        countedMap = {};
        renderLearnStrip();
        renderLearnCard(true);
      });
      strip.appendChild(btn);
    });
  }

  function renderLearnCard(shouldSpeak = false) {
    const card = $("learn-card");
    const item = DATA[currentModule][currentIndex];
    let html = "";

    if (currentModule === "huruf") {
      html = `
        <div class="learn-big-letter" style="color:${item.color}">${item.key}${item.lower}</div>
        <div class="learn-emoji">${item.emoji}</div>
        <div class="learn-word">${item.word}</div>
        <div class="learn-sub">Ketuk kartu untuk mendengar lagi</div>
      `;
    } else if (currentModule === "angka") {
      let dotsHtml = `<div class="count-grid" id="count-grid">`;
      for (let i = 1; i <= item.count; i++) {
        const isCounted = !!countedMap[i];
        dotsHtml += `
          <button type="button" class="count-item ${isCounted ? "counted" : ""}" data-n="${i}" aria-label="Hitung ${i}">
            ${item.emoji}
            ${isCounted ? `<span class="count-num">${countedMap[i]}</span>` : ""}
          </button>
        `;
      }
      dotsHtml += `</div>`;
      html = `
        <div class="learn-big-letter" style="color:${item.color}">${item.key}</div>
        <div class="learn-word">${item.word}</div>
        ${dotsHtml}
        <div class="learn-sub">Ketuk gambarnya satu per satu untuk menghitung!</div>
      `;
    } else if (currentModule === "warna") {
      html = `
        <div class="color-swatch-lg" style="background:${item.hex}"></div>
        <div class="learn-word">${item.key}</div>
        <div class="learn-sub">${item.emoji} ${item.example}</div>
      `;
    } else if (currentModule === "bentuk") {
      html = `
        <div style="margin-bottom:10px">${item.svg}</div>
        <div class="learn-word">${item.key}</div>
        <div class="learn-sub">${item.example}</div>
      `;
    } else if (currentModule === "hewan") {
      html = `
        <div class="learn-emoji">${item.emoji}</div>
        <div class="learn-word">${item.key}</div>
        <div class="learn-sound-tag">${item.sound}</div>
        <div class="learn-sub">${item.fact}</div>
      `;
    } else if (currentModule === "hijaiyah") {
      html = `
        <div class="arabic-glyph-lg">${item.glyph}</div>
        <div class="learn-word">${item.key}</div>
        <div class="learn-sound-tag" style="background:#d1fae5;color:#065f46">Fathah: <span class="arabic-glyph" style="font-size:1.35rem;margin-inline:4px">${item.fatha}</span> (${item.read})</div>
        <div class="learn-sub">Ketuk kartu untuk mendengar lagi</div>
      `;
    } else if (currentModule === "inggris") {
      html = `
        <div class="learn-emoji">${item.emoji}</div>
        <div class="learn-word">${item.key}</div>
        <div class="learn-sub">Artinya: <strong>${item.indo}</strong></div>
        <div class="english-pronounce-tag">Cara baca: "${item.read}"</div>
      `;
    }

    card.innerHTML = html;

    // Bind counting items if angka
    if (currentModule === "angka") {
      card.querySelectorAll(".count-item").forEach((el) => {
        el.addEventListener("click", (e) => {
          e.stopPropagation();
          const id = el.dataset.n;
          if (!countedMap[id]) {
            const nextNum = Object.keys(countedMap).length + 1;
            countedMap[id] = nextNum;
            playTone(440 + nextNum * 38, 0.09, "triangle", 0, 0.12);
            speak(String(nextNum));
            renderLearnCard(false);
            if (nextNum === item.count) {
              setTimeout(() => {
                playSuccess();
                launchConfetti(14);
                speak(`Hebat! Semuanya ada ${item.count}`);
              }, 320);
            }
          }
        });
      });
    }

    if (shouldSpeak) {
      speakLearnItem(currentModule, item);
    }
  }

  // ====== QUIZ ENGINE ======
  function shuffle(arr) {
    const a = [...arr];
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
  }

  function startQuiz() {
    const pool = shuffle(DATA[currentModule]).slice(0, 5);
    quiz = {
      mod: currentModule,
      questions: pool,
      index: 0,
      score: 0,
      locked: false
    };
    renderQuizStep();
  }

  function renderQuizStep() {
    const dots = $("quiz-dots");
    dots.innerHTML = "";
    for (let i = 0; i < quiz.questions.length; i++) {
      const d = document.createElement("div");
      d.className = "quiz-dot" + (i < quiz.index ? " done" : i === quiz.index ? " current" : "");
      dots.appendChild(d);
    }
    $("quiz-score-label").textContent = `Bintang: ${quiz.score}`;
    $("quiz-feedback").textContent = "";

    const optsWrap = $("quiz-options");
    optsWrap.innerHTML = "";

    if (quiz.index >= quiz.questions.length) {
      finishQuiz();
      return;
    }

    const target = quiz.questions[quiz.index];
    const distractors = shuffle(DATA[quiz.mod].filter((x) => x.key !== target.key)).slice(0, 3);
    const options = shuffle([target, ...distractors]);

    let questionText = "";
    let visualHtml = "";

    if (quiz.mod === "huruf") {
      questionText = `Mana huruf ${target.key} untuk ${target.word}?`;
      visualHtml = `<div class="quiz-visual">${target.emoji}</div>`;
    } else if (quiz.mod === "angka") {
      questionText = `Ada berapa ${target.emoji} di bawah ini?`;
      visualHtml = `<div class="quiz-visual">${target.emoji.repeat(target.count)}</div>`;
    } else if (quiz.mod === "warna") {
      questionText = `Mana warna ${target.key}?`;
    } else if (quiz.mod === "bentuk") {
      questionText = `Mana bentuk ${target.key}?`;
    } else if (quiz.mod === "hewan") {
      questionText = `Hewan apa yang bersuara "${target.sound}"?`;
    } else if (quiz.mod === "hijaiyah") {
      questionText = `Mana huruf Hijaiyah "${target.key}"?`;
    } else if (quiz.mod === "inggris") {
      questionText = `Bahasa Inggrisnya "${target.indo}" adalah?`;
      visualHtml = `<div class="quiz-visual">${target.emoji}</div>`;
    }

    const promptCard = document.querySelector(".quiz-prompt-card");
    promptCard.innerHTML = `
      <p class="quiz-question" id="quiz-question">${questionText}</p>
      ${visualHtml}
      <button id="btn-repeat-question" class="btn-tactile btn-cream btn-sm" type="button">
        <span aria-hidden="true">🔊</span> Ulangi Soal
      </button>
    `;
    $("btn-repeat-question").addEventListener("click", () => {
      playClick();
      speak(questionText);
    });

    speak(questionText);

    options.forEach((opt) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "quiz-opt";

      if (quiz.mod === "huruf") {
        btn.innerHTML = `<span style="font-size:2.8rem;color:${opt.color}">${opt.key}</span>`;
      } else if (quiz.mod === "angka") {
        btn.innerHTML = `<span style="font-size:2.6rem;color:${opt.color}">${opt.key}</span><small>${opt.word}</small>`;
      } else if (quiz.mod === "warna") {
        btn.innerHTML = `<span style="width:68px;height:68px;border-radius:20px;background:${opt.hex};display:block;border:4px solid #fff;box-shadow:0 4px 10px rgba(0,0,0,0.12)"></span>`;
      } else if (quiz.mod === "bentuk") {
        btn.innerHTML = `<div style="transform:scale(0.68);line-height:0">${opt.svg}</div>`;
      } else if (quiz.mod === "hewan") {
        btn.innerHTML = `<span style="font-size:2.9rem">${opt.emoji}</span><small>${opt.key}</small>`;
      } else if (quiz.mod === "hijaiyah") {
        btn.innerHTML = `<span class="arabic-glyph" style="font-size:3.6rem;color:#059669;line-height:1">${opt.glyph}</span>`;
      } else if (quiz.mod === "inggris") {
        btn.innerHTML = `<span style="font-size:1.8rem;color:#0284c7">${opt.key}</span><small style="color:#6f5d57">(${opt.read})</small>`;
      }

      btn.addEventListener("click", () => handleQuizAnswer(btn, opt.key === target.key, target));
      optsWrap.appendChild(btn);
    });
  }

  function handleQuizAnswer(btn, isCorrect, target) {
    if (quiz.locked) return;
    if (isCorrect) {
      quiz.locked = true;
      btn.classList.add("correct");
      quiz.score += 1;
      state.stars += 1;
      saveState();
      refreshHeaderAndHome();
      playSuccess();
      launchConfetti(18);
      const praises = ["Hebat sekali!", "Pintar!", "Benar! Keren!", "Bagus sekali!"];
      const praise = praises[Math.floor(Math.random() * praises.length)];
      $("quiz-feedback").textContent = `🌟 ${praise}`;
      $("quiz-feedback").style.color = "#15803d";
      speak(praise);

      setTimeout(() => {
        quiz.index += 1;
        quiz.locked = false;
        renderQuizStep();
      }, 1150);
    } else {
      btn.classList.add("wrong");
      playWrong();
      $("quiz-feedback").textContent = `Hampir benar! Coba lagi ya 😊`;
      $("quiz-feedback").style.color = "#be123c";
      speak(`Coba lagi ya`);
      setTimeout(() => btn.classList.remove("wrong"), 500);
    }
  }

  function finishQuiz() {
    state.quizzesCompleted += 1;
    if (quiz.score > (state.best[quiz.mod] || 0)) {
      state.best[quiz.mod] = quiz.score;
    }
    saveState();
    refreshHeaderAndHome();
    playFanfare();
    launchConfetti(42);
    speak(`Selamat! Kamu mendapat ${quiz.score} bintang!`);

    const promptCard = document.querySelector(".quiz-prompt-card");
    promptCard.innerHTML = `<p class="quiz-question">Kuis Selesai! 🎉</p>`;

    $("quiz-options").innerHTML = `
      <div class="quiz-complete-card">
        <div style="font-size:4rem">🏆</div>
        <h3>Kamu Hebat!</h3>
        <p style="font-size:1.15rem;font-weight:700;color:#6f5d57">Kamu berhasil dapat <strong>${quiz.score} dari 5</strong> bintang!</p>
        <div class="quiz-complete-actions">
          <button id="btn-replay-quiz" class="btn-tactile btn-amber" type="button">🔄 Main Lagi</button>
          <button id="btn-home-after-quiz" class="btn-tactile btn-teal" type="button">🏠 Pilih Permainan Lain</button>
        </div>
      </div>
    `;
    $("btn-replay-quiz").addEventListener("click", () => {
      playClick();
      startQuiz();
    });
    $("btn-home-after-quiz").addEventListener("click", () => {
      playClick();
      showView("view-home");
    });
  }

  // ====== STICKER BOOK ======
  function renderStickers() {
    $("sticker-star-total").textContent = state.stars;
    const grid = $("sticker-grid");
    grid.innerHTML = "";
    STICKERS.forEach((s) => {
      const unlocked = state.stars >= s.req;
      const card = document.createElement("div");
      card.className = `sticker-card ${unlocked ? "unlocked" : "locked"}`;
      card.innerHTML = `
        <div class="sticker-emoji">${unlocked ? s.emoji : "🎁"}</div>
        <div class="sticker-title">${unlocked ? s.title : "Terkunci"}</div>
        <div class="sticker-req">${unlocked ? "Sudah Didapat!" : `Butuh ${s.req} 🌟`}</div>
      `;
      grid.appendChild(card);
    });
  }

  // ====== DRAWING BOARD ======
  let canvasReady = false;
  let drawTool = "brush";
  let drawColor = "#ef4444";
  let brushSize = 10;
  let drawing = false;
  let lastPt = null;

  const DRAW_COLORS = [
    "#ef4444", "#f97316", "#facc15", "#22c55e",
    "#0ea5e9", "#3b82f6", "#a855f7", "#3b2f2f"
  ];

  function initCanvasOnce() {
    if (canvasReady) return;
    canvasReady = true;

    const palette = $("color-palette");
    DRAW_COLORS.forEach((hex, idx) => {
      const sw = document.createElement("button");
      sw.type = "button";
      sw.className = "palette-swatch" + (idx === 0 ? " active" : "");
      sw.style.background = hex;
      sw.setAttribute("aria-label", `Pilih warna ${hex}`);
      sw.addEventListener("click", () => {
        playClick();
        drawColor = hex;
        drawTool = "brush";
        updateToolUI();
        palette.querySelectorAll(".palette-swatch").forEach((s) => s.classList.remove("active"));
        sw.classList.add("active");
      });
      palette.appendChild(sw);
    });

    const canvas = $("draw-canvas");
    const ctx = canvas.getContext("2d");
    fillWhiteBg(ctx, canvas);

    function getPos(e) {
      const rect = canvas.getBoundingClientRect();
      const scaleX = canvas.width / rect.width;
      const scaleY = canvas.height / rect.height;
      return {
        x: (e.clientX - rect.left) * scaleX,
        y: (e.clientY - rect.top) * scaleY
      };
    }

    function drawStar(cx, cy, spikes, outerR, innerR, color) {
      let rot = (Math.PI / 2) * 3;
      const step = Math.PI / spikes;
      ctx.beginPath();
      ctx.moveTo(cx, cy - outerR);
      for (let i = 0; i < spikes; i++) {
        ctx.lineTo(cx + Math.cos(rot) * outerR, cy + Math.sin(rot) * outerR);
        rot += step;
        ctx.lineTo(cx + Math.cos(rot) * innerR, cy + Math.sin(rot) * innerR);
        rot += step;
      }
      ctx.closePath();
      ctx.fillStyle = color;
      ctx.fill();
    }

    canvas.addEventListener("pointerdown", (e) => {
      const pt = getPos(e);
      if (drawTool === "stamp") {
        playTone(680, 0.08, "triangle", 0, 0.1);
        drawStar(pt.x, pt.y, 5, brushSize * 2.2, brushSize, drawColor);
        return;
      }
      drawing = true;
      lastPt = pt;
      canvas.setPointerCapture(e.pointerId);
    });

    canvas.addEventListener("pointermove", (e) => {
      if (!drawing || drawTool === "stamp") return;
      const pt = getPos(e);
      ctx.beginPath();
      ctx.moveTo(lastPt.x, lastPt.y);
      ctx.lineTo(pt.x, pt.y);
      ctx.lineCap = "round";
      ctx.lineJoin = "round";
      ctx.lineWidth = drawTool === "eraser" ? brushSize * 2.6 : brushSize;
      ctx.strokeStyle = drawTool === "eraser" ? "#ffffff" : drawColor;
      ctx.stroke();
      lastPt = pt;
    });

    const stopDraw = () => {
      drawing = false;
      lastPt = null;
    };
    canvas.addEventListener("pointerup", stopDraw);
    canvas.addEventListener("pointercancel", stopDraw);

    $("btn-tool-brush").addEventListener("click", () => { playClick(); drawTool = "brush"; updateToolUI(); });
    $("btn-tool-stamp").addEventListener("click", () => { playClick(); drawTool = "stamp"; updateToolUI(); });
    $("btn-tool-eraser").addEventListener("click", () => { playClick(); drawTool = "eraser"; updateToolUI(); });

    $("btn-brush-size").addEventListener("click", () => {
      playClick();
      const dot = $("brush-size-dot");
      if (brushSize === 6) {
        brushSize = 10;
        dot.className = "size-dot md";
      } else if (brushSize === 10) {
        brushSize = 18;
        dot.className = "size-dot lg";
      } else {
        brushSize = 6;
        dot.className = "size-dot sm";
      }
    });

    $("btn-clear-canvas").addEventListener("click", () => {
      playClick();
      fillWhiteBg(ctx, canvas);
    });

    $("btn-save-drawing").addEventListener("click", () => {
      playSuccess();
      const link = document.createElement("a");
      link.download = `karya-esjekids-${Date.now()}.png`;
      link.href = canvas.toDataURL("image/png");
      link.click();
    });
  }

  function fillWhiteBg(ctx, canvas) {
    ctx.fillStyle = "#ffffff";
    ctx.fillRect(0, 0, canvas.width, canvas.height);
  }

  function updateToolUI() {
    $("btn-tool-brush").classList.toggle("active", drawTool === "brush");
    $("btn-tool-stamp").classList.toggle("active", drawTool === "stamp");
    $("btn-tool-eraser").classList.toggle("active", drawTool === "eraser");
  }

  // ====== PUZZLE MATCHING GAME ======
  let puzzlePairsTarget = 4;
  let puzzleState = {
    cards: [],
    flippedIndices: [],
    matchedCount: 0,
    moves: 0,
    locked: false
  };

  function startPuzzleGame(pairsCount = 4) {
    puzzlePairsTarget = pairsCount;
    $("btn-puzzle-easy").classList.toggle("active", pairsCount === 4);
    $("btn-puzzle-medium").classList.toggle("active", pairsCount === 6);

    const chosen = shuffle(PUZZLE_POOL).slice(0, pairsCount);
    const deck = shuffle([...chosen, ...chosen]).map((item, idx) => ({
      ...item,
      uid: idx,
      flipped: false,
      matched: false
    }));

    puzzleState = {
      cards: deck,
      flippedIndices: [],
      matchedCount: 0,
      moves: 0,
      locked: false
    };

    const board = $("puzzle-board");
    board.className = `puzzle-board ${pairsCount === 4 ? "level-easy" : "level-medium"}`;
    $("puzzle-feedback").textContent = "Ketuk dua kartu untuk mencari pasangan yang sama!";
    $("puzzle-feedback").style.color = "#6f5d57";
    updatePuzzleStats();
    renderPuzzleBoard();
  }

  function updatePuzzleStats() {
    $("puzzle-pairs").textContent = `${puzzleState.matchedCount}/${puzzlePairsTarget}`;
    $("puzzle-moves").textContent = String(puzzleState.moves);
  }

  function renderPuzzleBoard() {
    const board = $("puzzle-board");
    board.innerHTML = "";
    puzzleState.cards.forEach((card, idx) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = `puzzle-card${card.flipped ? " flipped" : ""}${card.matched ? " matched" : ""}`;
      btn.setAttribute("aria-label", card.flipped || card.matched ? card.label : "Kartu tertutup");
      btn.innerHTML = `
        <div class="puzzle-face puzzle-front">?</div>
        <div class="puzzle-face puzzle-back">
          <span class="puzzle-emoji">${card.emoji}</span>
          <span class="puzzle-label">${card.label}</span>
        </div>
      `;
      btn.addEventListener("click", () => handlePuzzleFlip(idx));
      board.appendChild(btn);
    });
  }

  function handlePuzzleFlip(idx) {
    if (puzzleState.locked) return;
    const card = puzzleState.cards[idx];
    if (!card || card.flipped || card.matched) return;

    playClick();
    card.flipped = true;
    puzzleState.flippedIndices.push(idx);
    const domCards = $("puzzle-board").children;
    domCards[idx].classList.add("flipped");
    domCards[idx].setAttribute("aria-label", card.label);
    speak(card.label);

    if (puzzleState.flippedIndices.length === 2) {
      puzzleState.moves += 1;
      updatePuzzleStats();
      puzzleState.locked = true;

      const [i1, i2] = puzzleState.flippedIndices;
      const c1 = puzzleState.cards[i1];
      const c2 = puzzleState.cards[i2];

      if (c1.id === c2.id) {
        c1.matched = true;
        c2.matched = true;
        puzzleState.matchedCount += 1;
        puzzleState.flippedIndices = [];
        updatePuzzleStats();

        setTimeout(() => {
          domCards[i1].classList.add("matched");
          domCards[i2].classList.add("matched");
          playSuccess();
          launchConfetti(14);
          $("puzzle-feedback").textContent = `Yay! Ketemu pasangan ${c1.label}! 🌟`;
          $("puzzle-feedback").style.color = "#15803d";
          puzzleState.locked = false;

          if (puzzleState.matchedCount === puzzlePairsTarget) {
            state.stars += 2;
            saveState();
            refreshHeaderAndHome();
            playFanfare();
            launchConfetti(42);
            $("puzzle-feedback").textContent = "Hebat! Semua pasangan ketemu! +2 Bintang 🏆";
            speak("Hebat! Semua pasangan gambar berhasil kamu temukan!");
          }
        }, 280);
      } else {
        setTimeout(() => {
          c1.flipped = false;
          c2.flipped = false;
          domCards[i1].classList.remove("flipped");
          domCards[i2].classList.remove("flipped");
          domCards[i1].setAttribute("aria-label", "Kartu tertutup");
          domCards[i2].setAttribute("aria-label", "Kartu tertutup");
          puzzleState.flippedIndices = [];
          puzzleState.locked = false;
          $("puzzle-feedback").textContent = "Belum sama, coba ingat letaknya ya 😊";
          $("puzzle-feedback").style.color = "#be123c";
          playWrong();
        }, 780);
      }
    }
  }

  // ====== PARENT GATE & TIMER ======
  function openParentGate() {
    playClick();
    const a = 2 + Math.floor(Math.random() * 5);
    const b = 1 + Math.floor(Math.random() * 5);
    gateAnswer = a + b;
    $("gate-question").textContent = `${a} + ${b} = ?`;
    $("gate-input").value = "";
    $("gate-error").classList.add("hidden");
    $("modal-gate").classList.remove("hidden");
    setTimeout(() => $("gate-input").focus(), 80);
  }

  function openParentDashboard() {
    $("modal-gate").classList.add("hidden");
    $("p-total-stars").textContent = state.stars;
    $("p-quizzes-done").textContent = state.quizzesCompleted;
    const elapsedMin = Math.max(1, Math.round((Date.now() - sessionStartMs) / 60000));
    $("p-screen-time").textContent = `${elapsedMin} mnt`;
    $("input-child-name").value = state.childName;
    $("select-timer").value = String(state.timerMinutes);
    $("btn-toggle-sfx-parent").textContent = state.soundOn ? "Suara: Aktif" : "Suara: Mati";
    $("modal-parent").classList.remove("hidden");
  }

  function scheduleBreakTimer() {
    if (breakTimerId) clearTimeout(breakTimerId);
    if (state.timerMinutes > 0) {
      breakTimerId = setTimeout(() => {
        $("modal-break").classList.remove("hidden");
        speak("Waktunya istirahat mata sebentar ya, sayang.");
      }, state.timerMinutes * 60 * 1000);
    }
  }

  // ====== EVENT WIRING ======
  function bindEvents() {
    $("btn-home").addEventListener("click", () => { playClick(); showView("view-home"); });
    $("btn-back-home").addEventListener("click", () => { playClick(); showView("view-home"); });
    $("btn-back-from-draw").addEventListener("click", () => { playClick(); showView("view-home"); });
    $("btn-back-from-puzzle").addEventListener("click", () => { playClick(); showView("view-home"); });
    $("btn-back-from-stickers").addEventListener("click", () => { playClick(); showView("view-home"); });

    $("btn-restart-puzzle").addEventListener("click", () => { playClick(); startPuzzleGame(puzzlePairsTarget); });
    $("btn-puzzle-easy").addEventListener("click", () => { playClick(); startPuzzleGame(4); });
    $("btn-puzzle-medium").addEventListener("click", () => { playClick(); startPuzzleGame(6); });

    $("btn-quick-play").addEventListener("click", () => openModule("huruf", "learn"));
    $("btn-sticker-book").addEventListener("click", () => {
      playClick();
      renderStickers();
      showView("view-stickers");
    });
    $("btn-stars").addEventListener("click", () => {
      playClick();
      renderStickers();
      showView("view-stickers");
    });

    $("btn-sound").addEventListener("click", () => {
      state.soundOn = !state.soundOn;
      saveState();
      refreshHeaderAndHome();
      if (state.soundOn) {
        playClick();
        speak("Suara aktif");
      }
    });

    document.querySelectorAll(".module-card").forEach((card) => {
      card.addEventListener("click", () => openModule(card.dataset.module, "learn"));
      card.addEventListener("pointermove", (e) => {
        if (e.pointerType !== "mouse") return;
        const rect = card.getBoundingClientRect();
        const x = (e.clientX - rect.left) / rect.width - 0.5;
        card.style.setProperty("--tilt-y", `${(x * 12).toFixed(2)}deg`);
      });
      card.addEventListener("pointerleave", () => {
        card.style.setProperty("--tilt-y", "0deg");
      });
    });

    $("tab-learn").addEventListener("click", () => { playClick(); setMode("learn"); });
    $("tab-quiz").addEventListener("click", () => { playClick(); setMode("quiz"); });
    $("btn-start-quiz-from-learn").addEventListener("click", () => { playClick(); setMode("quiz"); });

    $("btn-prev-item").addEventListener("click", () => {
      playClick();
      const len = DATA[currentModule].length;
      currentIndex = (currentIndex - 1 + len) % len;
      countedMap = {};
      renderLearnStrip();
      renderLearnCard(true);
    });

    $("btn-next-item").addEventListener("click", () => {
      playClick();
      const len = DATA[currentModule].length;
      currentIndex = (currentIndex + 1) % len;
      countedMap = {};
      renderLearnStrip();
      renderLearnCard(true);
    });

    $("btn-speak-item").addEventListener("click", () => {
      playClick();
      speakLearnItem(currentModule, DATA[currentModule][currentIndex]);
    });

    $("learn-card").addEventListener("click", () => {
      playClick();
      speakLearnItem(currentModule, DATA[currentModule][currentIndex]);
    });

    // Parent Gate
    $("btn-parent").addEventListener("click", openParentGate);
    $("btn-close-gate").addEventListener("click", () => $("modal-gate").classList.add("hidden"));
    $("btn-close-parent").addEventListener("click", () => $("modal-parent").classList.add("hidden"));

    $("btn-submit-gate").addEventListener("click", () => {
      const val = parseInt($("gate-input").value, 10);
      if (val === gateAnswer) {
        playSuccess();
        openParentDashboard();
      } else {
        playWrong();
        $("gate-error").classList.remove("hidden");
      }
    });

    $("gate-input").addEventListener("keydown", (e) => {
      if (e.key === "Enter") $("btn-submit-gate").click();
    });

    $("btn-toggle-sfx-parent").addEventListener("click", () => {
      state.soundOn = !state.soundOn;
      saveState();
      refreshHeaderAndHome();
    });

    $("btn-save-parent").addEventListener("click", () => {
      state.childName = $("input-child-name").value.trim().slice(0, 20);
      state.timerMinutes = parseInt($("select-timer").value, 10) || 0;
      saveState();
      refreshHeaderAndHome();
      scheduleBreakTimer();
      playSuccess();
      $("modal-parent").classList.add("hidden");
    });

    $("btn-reset-progress").addEventListener("click", () => {
      if (confirm("Yakin ingin mengulang semua bintang dan stiker dari awal?")) {
        state = {
          ...structuredClone(defaultState),
          childName: state.childName,
          soundOn: state.soundOn,
          timerMinutes: state.timerMinutes
        };
        saveState();
        refreshHeaderAndHome();
        openParentDashboard();
      }
    });

    $("btn-lock-app").addEventListener("click", () => {
      if (confirm("Kunci kembali aplikasi dan tampilkan layar Kode Akses?")) {
        try { localStorage.removeItem(ACCESS_STORAGE_KEY); } catch (_) {}
        $("modal-parent").classList.add("hidden");
        showAccessLock();
      }
    });

    $("btn-dismiss-break").addEventListener("click", () => {
      playClick();
      $("modal-break").classList.add("hidden");
      scheduleBreakTimer();
    });

    $("btn-unlock-app").addEventListener("click", handleUnlockSubmit);
    $("access-code-input").addEventListener("keydown", (e) => {
      if (e.key === "Enter") handleUnlockSubmit();
    });
  }

  // ====== ACCESS CODE LOCK (LYNK.ID) ======
  const ACCESS_STORAGE_KEY = "esjekids_unlocked_v1";
  // SHA-256 hashes of valid Lynk.id access codes
  const VALID_ACCESS_HASHES = [
    "78becd96618089811ee07defaa6f834146a227fd31aa60873dd533ad31624f56",
    "6dac0656ae43f5f3470d62cfb69f039adaf9529a537fcf181fbea65d9bf34b0c"
  ];

  function isAppUnlocked() {
    try {
      return localStorage.getItem(ACCESS_STORAGE_KEY) === "1";
    } catch (_) {
      return false;
    }
  }

  function showAccessLock() {
    $("modal-access-lock").classList.remove("hidden");
    document.body.classList.add("app-locked");
    $("access-code-input").value = "";
    $("access-error").classList.add("hidden");
    setTimeout(() => $("access-code-input").focus(), 120);
  }

  function hideAccessLock() {
    $("modal-access-lock").classList.add("hidden");
    document.body.classList.remove("app-locked");
  }

  async function sha256Hex(str) {
    const data = new TextEncoder().encode(str);
    const hashBuffer = await crypto.subtle.digest("SHA-256", data);
    return Array.from(new Uint8Array(hashBuffer))
      .map((b) => b.toString(16).padStart(2, "0"))
      .join("");
  }

  async function handleUnlockSubmit() {
    const raw = $("access-code-input").value.trim().toUpperCase();
    if (!raw) {
      $("access-error").textContent = "Silakan masukkan kode akses terlebih dahulu.";
      $("access-error").classList.remove("hidden");
      return;
    }
    try {
      const digest = await sha256Hex(raw);
      if (VALID_ACCESS_HASHES.includes(digest)) {
        try { localStorage.setItem(ACCESS_STORAGE_KEY, "1"); } catch (_) {}
        hideAccessLock();
        playFanfare();
        launchConfetti(30);
        speak("Selamat datang di EsjeKids! Ayo belajar sambil bermain!");
      } else {
        playWrong();
        $("access-error").textContent = "Kode akses belum sesuai. Pastikan penulisan sudah benar ya.";
        $("access-error").classList.remove("hidden");
      }
    } catch (_) {
      $("access-error").textContent = "Browser ini tidak mendukung verifikasi kode otomatis.";
      $("access-error").classList.remove("hidden");
    }
  }

  // Init
  refreshHeaderAndHome();
  bindEvents();
  scheduleBreakTimer();
  if (!isAppUnlocked()) {
    showAccessLock();
  }
})();
