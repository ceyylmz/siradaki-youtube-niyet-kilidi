// Sabit aday havuzu: 20 gerçek YouTube videosu. Karar motoru bu listenin dışına çıkamaz.
// "saved" alanı yalnızca ilk ziyaretteki örnek kayıt listesidir; kullanıcı ☆ ile değiştirebilir.
const videos = [
  { id: 1, videoId: "YUjfoVJATac", title: "Beyin / İnsan Nasıl Karar Verir?", channel: "Koray Karabekiroğlu", category: "BİLİM", duration: 28.87, time: "28:52", intents: { learn: 1, break: .25, discover: .55 }, saved: true, depth: .84, color: ["#1b2844", "#25345b"] },
  { id: 2, videoId: "3L0R31moTfM", title: "İstanbul'un Yeraltı Arkeolojisi: 8.500 Yıllık Katmanlar", channel: "Tarihin Mahzeni", category: "BELGESEL", duration: 17.63, time: "17:38", intents: { learn: .7, break: .45, discover: 1 }, saved: false, depth: .72, color: ["#3f291e", "#67452e"] },
  { id: 3, videoId: "CgYvtZs6Els", title: "Analog Fotoğrafçılık İçin Başlangıç Kılavuzu", channel: "Mert Oktay", category: "HOBİ", duration: 28.8, time: "28:48", intents: { learn: .75, break: .78, discover: .65 }, saved: true, depth: .45, color: ["#34233f", "#664573"] },
  { id: 4, videoId: "n8zW1VoqHSE", title: "Tasarımlarda White Space Kullanımı", channel: "IncreaWorks", category: "TASARIM", duration: 17.78, time: "17:47", intents: { learn: .85, break: .55, discover: .82 }, saved: false, depth: .68, color: ["#18372f", "#2d6a59"] },
  { id: 5, videoId: "uH28-12aZQg", title: "5 Dakikada Hazırlanan 4 Pratik Yemek", channel: "Refika'nın Mutfağı", category: "MOLA", duration: 16.62, time: "16:37", intents: { learn: .2, break: 1, discover: .35 }, saved: false, depth: .18, color: ["#4d271f", "#963f2f"] },
  { id: 6, videoId: "0EnSsT6HHck", title: "Yapay Zekâ Nasıl Çalışır?", channel: "Mehmet Hilmi ML", category: "TEKNOLOJİ", duration: 16.05, time: "16:03", intents: { learn: .95, break: .05, discover: .73 }, saved: true, depth: 1, color: ["#28284c", "#4b4b8d"] },
  { id: 7, videoId: "6GB9XI9-PCU", title: "Kara Delikler: Kısa Belgesel", channel: "Bilim 101", category: "BİLİM", duration: 5.37, time: "5:22", intents: { learn: .7, break: .6, discover: .8 }, saved: false, depth: .35, color: ["#1b2844", "#25345b"] },
  { id: 8, videoId: "AZJM-5f2-TA", title: "Her Şeyi Unut! Kuantum Fiziğine Başlangıç", channel: "Bebar Bilim", category: "BİLİM", duration: 15.65, time: "15:39", intents: { learn: .95, break: .2, discover: .7 }, saved: true, depth: .8, color: ["#1b2844", "#25345b"] },
  { id: 9, videoId: "9BV4vp72myw", title: "Kuantum Tünelleme: Duvarların İçinden Geçmek Mümkün mü?", channel: "Evrim Ağacı", category: "BİLİM", duration: 29.28, time: "29:17", intents: { learn: .9, break: .1, discover: .75 }, saved: false, depth: .95, color: ["#1b2844", "#25345b"] },
  { id: 10, videoId: "GePI7Sebfyc", title: "10 Dakikada Osmanlı Devleti: Kuruluştan Yıkılışa", channel: "Cavit Pancar", category: "BELGESEL", duration: 10.2, time: "10:12", intents: { learn: .8, break: .5, discover: .6 }, saved: false, depth: .5, color: ["#3f291e", "#67452e"] },
  { id: 11, videoId: "s35TW70K4CU", title: "Gizemli Tarih: Göbeklitepe", channel: "TRT Belgesel", category: "BELGESEL", duration: 39.25, time: "39:15", intents: { learn: .75, break: .15, discover: 1 }, saved: true, depth: .9, color: ["#3f291e", "#67452e"] },
  { id: 12, videoId: "ld50MniN1-s", title: "Renkleri Anlamak: Renk Teorisi", channel: "DesignGost", category: "TASARIM", duration: 9.68, time: "9:41", intents: { learn: .85, break: .5, discover: .6 }, saved: true, depth: .55, color: ["#18372f", "#2d6a59"] },
  { id: 13, videoId: "QdFwIErmA1M", title: "UX / UI Tasarım Nedir? Farklar ve Örnekler", channel: "Arda Otuk", category: "TASARIM", duration: 12.78, time: "12:47", intents: { learn: .8, break: .35, discover: .7 }, saved: false, depth: .6, color: ["#18372f", "#2d6a59"] },
  { id: 14, videoId: "Yi0KlAFlACA", title: "Suluboyaya Giriş: Kağıt, Fırça ve Boya", channel: "Lue Art", category: "HOBİ", duration: 16.13, time: "16:08", intents: { learn: .6, break: .8, discover: .6 }, saved: true, depth: .4, color: ["#34233f", "#664573"] },
  { id: 15, videoId: "hCngJNsJfY4", title: "Kolayca Origami: Kağıttan Kuğu", channel: "SIKANA Türkçe", category: "HOBİ", duration: 3.37, time: "3:22", intents: { learn: .35, break: .9, discover: .45 }, saved: false, depth: .12, color: ["#34233f", "#664573"] },
  { id: 16, videoId: "FrlncMoDfUE", title: "Bol Köpüklü Türk Kahvesi Nasıl Yapılır?", channel: "Pratik Yemek Tarifleri", category: "MOLA", duration: 3.22, time: "3:13", intents: { learn: .15, break: 1, discover: .25 }, saved: true, depth: .05, color: ["#4d271f", "#963f2f"] },
  { id: 17, videoId: "ikIyixyoyS8", title: "5 Dakikada Börek Tadında Omlet", channel: "Nefis Yemek Tarifleri", category: "MOLA", duration: 3.28, time: "3:17", intents: { learn: .15, break: .95, discover: .3 }, saved: false, depth: .05, color: ["#4d271f", "#963f2f"] },
  { id: 18, videoId: "LiIV-g3fZGE", title: "5 Dakikada Hazır Sütlü Tatlı", channel: "Paçikanın Mutfağı", category: "MOLA", duration: 6.13, time: "6:08", intents: { learn: .1, break: .9, discover: .3 }, saved: false, depth: .08, color: ["#4d271f", "#963f2f"] },
  { id: 19, videoId: "QQGbDpcXEbk", title: "İnternet Nasıl Çalışıyor?", channel: "Evrim Ağacı", category: "TEKNOLOJİ", duration: 20.15, time: "20:09", intents: { learn: .95, break: .15, discover: .75 }, saved: true, depth: .88, color: ["#28284c", "#4b4b8d"] },
  { id: 20, videoId: "CAJVeKhdO6U", title: "Baştan Başlasaydım Kodlamayı Nasıl Öğrenirdim?", channel: "Kerem Ersöz", category: "TEKNOLOJİ", duration: 6.65, time: "6:39", intents: { learn: .7, break: .55, discover: .5 }, saved: false, depth: .35, color: ["#28284c", "#4b4b8d"] }
];

const $ = (id) => document.getElementById(id);
const clamp = (value, min, max) => Math.max(min, Math.min(max, value));
const pct = (p) => `%${Math.round(p * 100)}`;
const byId = (id) => videos.find((v) => v.id === id);
const INTENT_NAMES = { learn: "öğrenme", break: "kısa mola", discover: "keşif" };

// ---------------------------------------------------------------------------
// 1) Kullanıcının açıkça verdiği girdi: niyet ve ayırdığı süre
// ---------------------------------------------------------------------------
const DEFAULT_INPUT = { intent: "learn", time: 18 };
const input = { ...DEFAULT_INPUT };
let sorted = false;

// ---------------------------------------------------------------------------
// 2) Kalıcı davranış hafızası (tarayıcıda saklanır)
// ---------------------------------------------------------------------------
const STORE_KEY = "siradaki.memory.v1";
const freshMemory = () => ({
  saved: videos.filter((v) => v.saved).map((v) => v.id), // ★ ile kaydedilenler
  history: [],   // izlenenler: { id, category, at }
  interest: {},  // kategori → fare bekleme sayısı
  skips: {}      // kategori → 20 sn içinde geçilen video sayısı
});
function loadMemory() {
  try {
    const raw = localStorage.getItem(STORE_KEY);
    return raw ? { ...freshMemory(), ...JSON.parse(raw) } : freshMemory();
  } catch { return freshMemory(); }
}
const memory = loadMemory();
function saveMemory() { try { localStorage.setItem(STORE_KEY, JSON.stringify(memory)); } catch { /* gizli sekme vb. */ } }

// ---------------------------------------------------------------------------
// 3) Anlık sinyaller (sayfa açıkken algılanır, saklanmaz)
// ---------------------------------------------------------------------------
const live = {
  visibleSince: Date.now(), // sekme en son ne zamandan beri kesintisiz açık
  tabSwitches: [],          // sekmeden çıkış zamanları
  exitUntil: 0,             // çıkış niyeti bu zamana kadar aktif
  lastActivity: Date.now(), // son fare / klavye / kaydırma hareketi
  hesitant: false,          // duraksama algılandı
  lastNudge: 0,
  playing: null             // { id, startedAt }
};
const FOCUS_AFTER_MS = 30000;   // 30 sn kesintisiz → odak
const DISTRACT_WINDOW = 180000; // son 3 dk içinde
const DISTRACT_SWITCHES = 2;    // 2+ sekme değişimi → dağınık dikkat
const EXIT_ACTIVE_MS = 20000;   // çıkış niyeti 20 sn etkili
const IDLE_MS = 7000;           // 7 sn hareketsizlik → duraksama
const DWELL_MS = 1200;          // bir adayın üzerinde 1,2 sn → ilgi
const SKIP_MS = 20000;          // 20 sn içinde başka videoya geçiş → atlama

const events = [];
function logEvent(text) {
  const t = new Date().toLocaleTimeString("tr-TR", { hour: "2-digit", minute: "2-digit", second: "2-digit" });
  events.unshift({ t, text });
  events.length = Math.min(events.length, 5);
}

function signals() {
  const now = Date.now();
  const recentSwitches = live.tabSwitches.filter((t) => now - t < DISTRACT_WINDOW).length;
  const recentCats = [...new Set(memory.history.slice(-3).map((h) => h.category))];
  return {
    saved: memory.saved.length > 0,
    history: memory.history.length > 0,
    recentCats,
    interest: Object.keys(memory.interest).length > 0,
    focus: !document.hidden && now - live.visibleSince >= FOCUS_AFTER_MS && recentSwitches < DISTRACT_SWITCHES,
    focusSeconds: Math.floor((now - live.visibleSince) / 1000),
    distracted: recentSwitches >= DISTRACT_SWITCHES,
    switches: recentSwitches,
    exit: now < live.exitUntil,
    hesitant: live.hesitant
  };
}

// ---------------------------------------------------------------------------
// 4) Karar motoru: deterministik puan → softmax olasılık
// ---------------------------------------------------------------------------
function scoreVideo(video, sig) {
  const intentScore = video.intents[input.intent] * 40;
  const overflow = Math.max(0, video.duration - input.time);
  const timeFit = overflow === 0
    ? 1 - Math.abs(input.time - video.duration) / Math.max(45, input.time * 2)
    : Math.max(0, 1 - overflow / 12);

  const isSaved = memory.saved.includes(video.id);
  const watched = memory.history.some((h) => h.id === video.id);
  const fresh = !watched && !sig.recentCats.includes(video.category);

  let behavior = 0;
  if (isSaved) behavior += 10;                                                   // kaydedilenlere yakınlık
  behavior += Math.min(3, memory.interest[video.category] || 0) * 5;             // fareyle gösterilen ilgi
  behavior -= Math.min(3, memory.skips[video.category] || 0) * 4;                // hızla geçilen kategoriler
  if (sig.focus) behavior += video.depth * 8 - (video.duration < 8 ? 9 : 0);     // odak: derin içerik
  if (sig.distracted) behavior += video.duration <= 8 ? 6 : video.duration > 15 ? -8 : 0; // dağınık: kısa içerik
  if (sig.exit) behavior += (isSaved ? 5 : -4) + (video.duration <= input.time ? 3 : -8); // çıkış: güvenli seçim
  if (watched) behavior -= 15;                                                   // izleneni tekrar önerme

  const novelty = fresh ? 10 : 2;
  const score = clamp(intentScore + timeFit * 25 + behavior + novelty, 0, 99);
  return { ...video, score, isSaved, watched, fresh };
}

const TEMPERATURE = 6;
function getDecision() {
  const sig = signals();
  const scored = videos.map((v) => scoreVideo(v, sig));
  const max = Math.max(...scored.map((v) => v.score));
  const weights = scored.map((v) => Math.exp((v.score - max) / TEMPERATURE));
  const total = weights.reduce((a, b) => a + b, 0);
  scored.forEach((v, i) => { v.prob = weights[i] / total; });
  const ranked = [...scored].sort((a, b) => b.prob - a.prob || a.duration - b.duration);
  return { winner: ranked[0], ranked, scored, sig };
}

// ---------------------------------------------------------------------------
// 5) Ekran
// ---------------------------------------------------------------------------
function reasonsFor(video, sig) {
  const labels = [`${INTENT_NAMES[input.intent]} niyeti`, `${input.time} dk pencere`];
  if (video.isSaved) labels.push("kaydedilmiş");
  if (video.fresh) labels.push("yeni konu");
  if ((memory.interest[video.category] || 0) > 0) labels.push("ilgi gösterildi");
  if (sig.focus && video.depth > .65) labels.push("odak: derin içerik");
  if (sig.distracted && video.duration <= 8) labels.push("kısa ve hafif");
  if (sig.exit && video.isSaved) labels.push("güvenli seçim");
  return labels.slice(0, 5);
}

function explanation(video, sig) {
  const active = [];
  if (sig.exit) active.push("çıkış niyeti");
  if (sig.focus) active.push("odak");
  if (sig.distracted) active.push("dağınık dikkat");
  if (sig.interest) active.push("ilgi");
  if (sig.history) active.push("izleme geçmişi");
  if (sig.saved) active.push("kayıtlar");
  const list = active.length ? `${active.join(", ")} sinyalleriyle` : "niyet ve süreyle";
  return `${INTENT_NAMES[input.intent]} niyeti, ${input.time} dakikalık süre ve algılanan ${list} ${videos.length} aday arasından ${pct(video.prob)} olasılıkla seçildi. Havuz dışında içerik aranmadı.`;
}

function signalRow(on, title, detail, how) {
  return `<li class="signal ${on ? "on" : ""}"><span class="signal-dot"></span>
    <div><b>${title}</b><small>${detail}</small><em>${how}</em></div></li>`;
}

function renderSignals(sig) {
  const savedN = memory.saved.length;
  const interestText = Object.entries(memory.interest).sort((a, b) => b[1] - a[1]).slice(0, 2)
    .map(([c, n]) => `${c.toLocaleLowerCase("tr")} ×${n}`).join(", ");
  const rows = [
    signalRow(sig.exit, "Çıkış niyeti", sig.exit ? "Algılandı · tek ve güvenli seçim" : "Bekleniyor", "Fare sayfanın üstünden çıkınca"),
    signalRow(sig.hesitant, "Duraksama", sig.hesitant ? "Kararsızlık algılandı" : "Bekleniyor", "Karar alanında 7 sn hareketsiz kalınca"),
    signalRow(sig.focus, "Odak", sig.focus ? `${sig.focusSeconds} sn kesintisiz` : `${Math.max(0, 30 - sig.focusSeconds)} sn sonra`, "Sekme 30 sn kesintisiz açıkken"),
    signalRow(sig.distracted, "Dağınık dikkat", sig.distracted ? `Son 3 dk'da ${sig.switches} sekme değişimi` : `${sig.switches} sekme değişimi`, "Sık sekme değiştirince"),
    signalRow(sig.interest, "İlgi", sig.interest ? interestText : "Henüz yok", "Bir adayın üzerinde 1,2 sn bekleyince"),
    signalRow(sig.history, "İzleme geçmişi", sig.history ? `Son: ${sig.recentCats.map((c) => c.toLocaleLowerCase("tr")).join(", ")}` : "Henüz video izlenmedi", "İzlenen konular tekrar önerilmez"),
    signalRow(sig.saved, "Kaydedilenler", `${savedN} video kayıtlı`, "☆ ile kaydedince")
  ];
  $("signalList").innerHTML = rows.join("");
  const on = [sig.exit, sig.hesitant, sig.focus, sig.distracted, sig.interest, sig.history, sig.saved].filter(Boolean).length;
  $("signalCount").textContent = `${on} / 7 aktif`;
  $("eventLog").innerHTML = events.length
    ? events.map((e) => `<li><time>${e.t}</time>${e.text}</li>`).join("")
    : `<li class="muted">Henüz bir davranış algılanmadı. Fareyi bir adayın üzerinde bekletmeyi deneyin.</li>`;
}

let current = null;
function render() {
  const start = performance.now();
  const decision = getDecision();
  const { winner, ranked, scored, sig } = decision;
  current = decision;

  $("timeOutput").textContent = `${input.time} dk`;
  $("timeRange").value = input.time;
  document.querySelectorAll(".intent").forEach((el) => el.classList.toggle("active", el.dataset.intent === input.intent));
  renderSignals(sig);

  $("winnerCategory").textContent = winner.category;
  $("winnerDuration").textContent = winner.time;
  $("winnerTitle").textContent = winner.title;
  $("winnerMeta").textContent = `${winner.channel} · ${Math.round(winner.duration)} dk${winner.isSaved ? " · Kaydedilenler" : ""}`;
  $("confidence").textContent = pct(winner.prob);
  $("winnerVisual").style.background = `radial-gradient(circle at 32% 22%, ${winner.color[1]}aa, transparent 30%), linear-gradient(135deg, ${winner.color[0]}, #0e1117 58%, ${winner.color[1]})`;
  $("reasonChips").innerHTML = reasonsFor(winner, sig).map((x) => `<span>${x}</span>`).join("");
  $("decisionNote").innerHTML = `<span class="pulse-dot"></span><p><b>Karar açıklaması:</b> ${explanation(winner, sig)}</p>`;
  $("saveWinner").textContent = winner.isSaved ? "★ Kaydedildi" : "☆ Kaydet";
  $("saveWinner").dataset.id = winner.id;

  const list = sorted ? ranked : scored;
  $("candidateList").innerHTML = list.map((v, index) => `
    <div class="candidate ${v.id === winner.id ? "winner" : ""} ${v.watched ? "watched" : ""}" data-id="${v.id}" data-category="${v.category}">
      <span class="candidate-index">${String(index + 1).padStart(2, "0")}</span>
      <div class="candidate-title"><b>${v.title}</b><span>${v.channel} · ${v.category}${v.watched ? " · izlendi" : ""}</span><i class="prob-bar" style="--p:${(v.prob * 100).toFixed(1)}%"></i></div>
      <span class="candidate-duration">${v.time}</span>
      <button class="save-toggle ${v.isSaved ? "on" : ""}" type="button" data-id="${v.id}" aria-label="${v.isSaved ? "Kaydı kaldır" : "Kaydet"}">${v.isSaved ? "★" : "☆"}</button>
      <span class="candidate-score">${pct(v.prob)}</span>
    </div>`).join("");
  $("sortButton").textContent = sorted ? "Havuz sırasını göster" : "Olasılığa göre sırala";
  $("latency").textContent = `${Math.max(.1, performance.now() - start).toFixed(1)} ms`;
}

// ---------------------------------------------------------------------------
// 6) Aksiyonlar: oynatma, kaydetme, refleks bildirimi
// ---------------------------------------------------------------------------
function playVideo(videoId) {
  const selected = videos.find((video) => video.videoId === videoId);
  if (!selected) return;
  const now = Date.now();

  // Atlama sinyali: önceki video 20 sn dolmadan değiştirildiyse o kategori geçilmiş sayılır
  if (live.playing && live.playing.id !== selected.id && now - live.playing.startedAt < SKIP_MS) {
    const prev = byId(live.playing.id);
    memory.skips[prev.category] = (memory.skips[prev.category] || 0) + 1;
    logEvent(`“${prev.title}” hızla geçildi → ${prev.category.toLocaleLowerCase("tr")} geri planda`);
  }
  const queue = [selected, ...current.ranked.filter((video) => video.id !== selected.id)].slice(0, 4);
  live.playing = { id: selected.id, startedAt: now };
  memory.history.push({ id: selected.id, category: selected.category, at: now });
  memory.history = memory.history.slice(-20);
  saveMemory();
  logEvent(`“${selected.title}” oynatıldı → izleme geçmişine eklendi`);
  hideNudge();

  $("playerSection").hidden = false;
  $("playerTitle").textContent = selected.title;
  $("youtubePlayer").src = `https://www.youtube-nocookie.com/embed/${selected.videoId}?autoplay=1&rel=0&modestbranding=1`;
  $("youtubeLink").href = `https://www.youtube.com/watch?v=${selected.videoId}`;
  $("queueCount").textContent = `${queue.length} video`;
  $("queueList").innerHTML = queue.map((video, index) => `
    <button class="queue-item ${video.id === selected.id ? "active" : ""}" type="button" data-video-id="${video.videoId}">
      <span>${String(index + 1).padStart(2, "0")}</span><b>${video.title}</b>
    </button>`).join("");
  $("playerSection").scrollIntoView({ behavior: "smooth", block: "center" });
  render();
}

function toggleSave(id) {
  const video = byId(id);
  if (memory.saved.includes(id)) {
    memory.saved = memory.saved.filter((x) => x !== id);
    logEvent(`“${video.title}” kayıtlardan çıkarıldı`);
  } else {
    memory.saved.push(id);
    logEvent(`“${video.title}” kaydedildi`);
  }
  saveMemory();
  render();
}

function showToast(text) {
  $("toast").textContent = text;
  $("toast").classList.add("show");
  setTimeout(() => $("toast").classList.remove("show"), 2400);
}

// Refleks: sinyal algılandığı anda hazır aksiyonu (tek öneri + oynat) ekrana getirir
function showNudge(kind) {
  const { winner } = getDecision();
  $("nudge").dataset.kind = kind;
  $("nudgeLabel").textContent = kind === "exit" ? "GİTMEDEN ÖNCE" : "KARAR VEREMEDİN Mİ?";
  $("nudgeTitle").textContent = winner.title;
  $("nudgeMeta").textContent = `${winner.time} · ${pct(winner.prob)} olasılık`;
  $("nudgePlay").dataset.videoId = winner.videoId;
  $("nudge").hidden = false;
  live.lastNudge = Date.now();
}
function hideNudge() { $("nudge").hidden = true; }

// ---------------------------------------------------------------------------
// 7) Davranış algılayıcıları
// ---------------------------------------------------------------------------
// Çıkış niyeti: fare pencerenin üst kenarından dışarı çıkar
document.addEventListener("mouseout", (e) => {
  if (e.relatedTarget || e.clientY > 0) return;
  const wasActive = Date.now() < live.exitUntil;
  live.exitUntil = Date.now() + EXIT_ACTIVE_MS;
  if (!wasActive) {
    logEvent("Çıkış niyeti algılandı → tek ve güvenli öneri");
    render();
    if ($("playerSection").hidden) showNudge("exit");
  }
});

// Sekme değişimi: odak ve dağınık dikkat
document.addEventListener("visibilitychange", () => {
  if (document.hidden) {
    live.tabSwitches.push(Date.now());
  } else {
    live.visibleSince = Date.now();
    const n = live.tabSwitches.filter((t) => Date.now() - t < DISTRACT_WINDOW).length;
    logEvent(n >= DISTRACT_SWITCHES ? `Sekmeye geri dönüldü (${n}. kez) → dağınık dikkat, kısa içerik` : "Sekmeye geri dönüldü");
    render();
  }
});

// Duraksama: hareket yoksa kararsızlık
function markActivity() {
  live.lastActivity = Date.now();
  if (live.hesitant) { live.hesitant = false; render(); }
}
["mousemove", "keydown", "scroll", "pointerdown", "touchstart"].forEach((type) =>
  document.addEventListener(type, markActivity, { passive: true }));

// İlgi: bir adayın üzerinde bekleme
let dwellTimer = null;
$("candidateList").addEventListener("mouseover", (e) => {
  const row = e.target.closest(".candidate");
  if (!row || row.dataset.hover === "1") return;
  document.querySelectorAll(".candidate[data-hover]").forEach((r) => delete r.dataset.hover);
  row.dataset.hover = "1";
  clearTimeout(dwellTimer);
  dwellTimer = setTimeout(() => {
    const video = byId(Number(row.dataset.id));
    memory.interest[video.category] = Math.min(3, (memory.interest[video.category] || 0) + 1);
    saveMemory();
    logEvent(`“${video.title}” incelendi → ${video.category.toLocaleLowerCase("tr")} ilgisi arttı`);
    render();
  }, DWELL_MS);
});
$("candidateList").addEventListener("mouseleave", () => {
  clearTimeout(dwellTimer);
  document.querySelectorAll(".candidate[data-hover]").forEach((r) => delete r.dataset.hover);
});

// Saniyelik kontrol: odak eşiği, çıkış niyetinin bitişi, duraksama
let lastFlags = "";
setInterval(() => {
  const now = Date.now();
  const box = $("winnerCard").getBoundingClientRect();
  const decisionInView = box.top < window.innerHeight && box.bottom > 0;
  if (!live.hesitant && !document.hidden && decisionInView && now - live.lastActivity >= IDLE_MS) {
    live.hesitant = true;
    logEvent("Duraksama algılandı → öneri öne çıkarıldı");
    if ($("playerSection").hidden && now - live.lastNudge > 30000) showNudge("hesitant");
  }
  const sig = signals();
  const flags = [sig.focus, sig.exit, sig.distracted, sig.hesitant].join();
  if (sig.focus && !lastFlags.startsWith("true") && lastFlags) logEvent("30 sn kesintisiz odak → derin içerik öne çıktı");
  if (flags !== lastFlags) { lastFlags = flags; render(); }
  else renderSignals(sig); // sayaçları güncel tut
}, 1000);

// ---------------------------------------------------------------------------
// 8) Kontroller
// ---------------------------------------------------------------------------
document.querySelectorAll(".intent").forEach((button) => button.addEventListener("click", () => { input.intent = button.dataset.intent; render(); }));
$("timeRange").addEventListener("input", (e) => { input.time = Number(e.target.value); render(); });
$("sortButton").addEventListener("click", () => { sorted = !sorted; render(); });
$("resetButton").addEventListener("click", () => {
  Object.assign(input, DEFAULT_INPUT);
  Object.assign(memory, freshMemory());
  saveMemory();
  events.length = 0;
  live.exitUntil = 0; live.hesitant = false; live.tabSwitches = []; live.visibleSince = Date.now(); live.playing = null;
  hideNudge();
  render();
});

// Hızlı senaryolar yalnızca kullanıcının açık girdisini (niyet + süre) ayarlar; davranış sinyalleri algılanır
const PRESETS = {
  coffee: { intent: "break", time: 8 },
  focus: { intent: "learn", time: 35 },
  curious: { intent: "discover", time: 27 }
};
document.querySelectorAll("[data-preset]").forEach((button) => button.addEventListener("click", () => {
  Object.assign(input, PRESETS[button.dataset.preset]);
  render();
}));

$("candidateList").addEventListener("click", (e) => {
  const btn = e.target.closest(".save-toggle");
  if (btn) toggleSave(Number(btn.dataset.id));
});
$("saveWinner").addEventListener("click", (e) => toggleSave(Number(e.currentTarget.dataset.id)));
$("queueList").addEventListener("click", (e) => {
  const btn = e.target.closest(".queue-item");
  if (btn) playVideo(btn.dataset.videoId);
});

$("chooseButton").addEventListener("click", () => {
  playVideo(current.winner.videoId);
  showToast(`“${current.winner.title}” oynatılıyor.`);
});
$("nudgePlay").addEventListener("click", (e) => playVideo(e.currentTarget.dataset.videoId));
$("nudgeClose").addEventListener("click", hideNudge);

$("closePlayer").addEventListener("click", () => {
  $("youtubePlayer").src = "about:blank";
  $("playerSection").hidden = true;
});

$("aboutButton").addEventListener("click", () => $("aboutDialog").showModal());
$("closeDialog").addEventListener("click", () => $("aboutDialog").close());
$("aboutDialog").addEventListener("click", (e) => { if (e.target === $("aboutDialog")) $("aboutDialog").close(); });

render();
