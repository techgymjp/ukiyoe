'use strict';
/* 15 言語の切り替え。文言は lang/<言語>.js（window.I18N_LANGS に登録）にある。
   端末の言語で自動で選び、タイトル画面の言語メニューで切り替えられる（選んだ言語は保存する）。
   見つからない文言は英語、英語にもなければキーそのものを出す */
const I18N = (() => {
  const KEY = 'ukiyoe-shokunin-lang';
  const L = window.I18N_LANGS || {};
  const ORDER = ['ja', 'en', 'es', 'pt', 'de', 'fr', 'it', 'ko', 'zh-TW', 'id', 'ru', 'vi', 'tr', 'th', 'ar'].filter(c => L[c]);
  function detect() {
    const list = (navigator.languages && navigator.languages.length) ? navigator.languages : [navigator.language || 'ja'];
    for (const raw of list) {
      const s = String(raw).toLowerCase();
      if (s.startsWith('zh')) return 'zh-TW';
      if (s === 'in' || s.startsWith('in-')) return 'id';
      const base = s.split('-')[0];
      if (L[base]) return base;
    }
    return 'en';
  }
  let lang = null;
  try { lang = localStorage.getItem(KEY); } catch (e) { /* 保存できない環境 */ }
  if (!L[lang]) lang = detect();
  if (!L[lang]) lang = 'ja';
  const cur = L[lang], EN = L.en || {};
  const ja = lang === 'ja';
  const fill = (s, v) => String(s).replace(/\{(\w+)\}/g, (m, k) => (v && k in v ? v[k] : m));
  function t(key, vars) {
    const s = (cur.ui && cur.ui[key] != null) ? cur.ui[key] : (EN.ui && EN.ui[key] != null ? EN.ui[key] : key);
    return fill(s, vars);
  }

  // 作品ごとの絵師・揃物・ジャンル（各言語の artists / series / genres のキー）
  const META = {
    higasa: ['utamaro', 'ten', 'bijin'], kanbara: ['hiroshige', 'tokaido', 'land'], gaifu: ['hokusai', 'fuji', 'land'],
    poppin: ['utamaro', 'ten', 'bijin'], kajikazawa: ['hokusai', 'fuji', 'land'], shono: ['hiroshige', 'tokaido', 'land'],
    harunobu: ['harunobu', '', 'bijin'], fujimigahara: ['hokusai', 'fuji', 'land'], yodogoro: ['sharaku', '', 'kabuki'],
    nihonbashi: ['hiroshige', 'tokaido', 'land'], amida: ['hokusai', 'falls', 'land'], torinomachi: ['hiroshige', 'edo', 'land'],
    ohashi: ['hiroshige', 'edo', 'land'], kanagawa: ['hokusai', 'fuji', 'land'], oniji: ['sharaku', 'okubi', 'kabuki'],
    sanka: ['hokusai', 'fuji', 'land'], sanbijin: ['utamaro', '', 'bijin'], susaki: ['hiroshige', 'edo', 'land'],
    katsuragi: ['sharaku', '', 'kabuki'], ebizo: ['sharaku', 'okubi', 'kabuki'],
  };
  const pick = (tab, k) => (cur[tab] && cur[tab][k]) || (EN[tab] && EN[tab][k]) || '';
  /* 作品の表示用の文字（title / artist / series / genre / credit / yomi）。日本語以外は各言語の表記 */
  function work(d, f) {
    const m = META[d.id];
    if (ja || !m) return d[f] || '';
    if (f === 'title') return pick('works', d.id);
    if (f === 'artist') return pick('artists', m[0]);
    if (f === 'series') return m[1] ? pick('series', m[1]) : '';
    if (f === 'genre') return pick('genres', m[2]);
    if (f === 'yomi') return d.title;   // 日本語以外では読みの代わりに日本語の題名を添える
    if (f === 'credit') return t('credit', { artist: pick('artists', m[0]), title: pick('works', d.id) });
    return d[f] || '';
  }

  /* 和文フォント（しっぽり明朝）にない文字の言語は、その言語の Noto の明朝体を読み込む（読めないときは端末の字体） */
  const FONTS = {
    ko: ['Noto Serif KR', 'Noto+Serif+KR:wght@400;700;900'], 'zh-TW': ['Noto Serif TC', 'Noto+Serif+TC:wght@400;700;900'],
    th: ['Noto Serif Thai', 'Noto+Serif+Thai:wght@400;700;800'], ar: ['Noto Naskh Arabic', 'Noto+Naskh+Arabic:wght@400;700'],
  };
  const font = FONTS[lang] || ((lang === 'ja' || lang === 'en') ? null : ['Noto Serif', 'Noto+Serif:wght@400;700;800']);
  function apply() {
    if (font) {
      const ln = document.createElement('link'); ln.rel = 'stylesheet';
      ln.href = `https://fonts.googleapis.com/css2?family=${font[1]}&display=swap`; document.head.appendChild(ln);
      document.documentElement.style.setProperty('--font', `"${font[0]}","Shippori Mincho",serif`);
    }
    // Android アプリの中では、自分自身のストアへのリンクは出さない
    const cap = window.Capacitor;
    if (cap && cap.isNativePlatform && cap.isNativePlatform()) document.querySelectorAll('.store-link').forEach(e => e.remove());
    const root = document.documentElement;
    root.lang = cur.html_lang || lang;
    root.dir = cur.dir || 'ltr';
    const H = cur.html || {};
    document.querySelectorAll('[data-i18n]').forEach(e => { const h = H[e.dataset.i18n]; if (h != null) e.innerHTML = h; });
    document.querySelectorAll('[data-i18n-label]').forEach(e => { const h = H[e.dataset.i18nLabel]; if (h != null) { e.title = h; e.setAttribute('aria-label', h); } });
    if (!ja) document.title = document.body.classList.contains('howto-page') ? `${H.howto} | ${t('appName')}` : t('appName');
    // 言語メニュー
    document.querySelectorAll('.lang-select').forEach(sel => {
      sel.innerHTML = ORDER.map(c => `<option value="${c}"${c === lang ? ' selected' : ''}>${L[c].name}</option>`).join('');
      sel.setAttribute('aria-label', 'Language');
      sel.onchange = () => setLang(sel.value);
    });
  }
  function setLang(l) {
    try { localStorage.setItem(KEY, l); } catch (e) { /* 保存できない環境 */ }
    location.reload();
  }
  apply();
  return { font: font && font[0], lang, locale: cur.locale || lang, rtl: cur.dir === 'rtl', t, work, setLang, langs: ORDER };
})();
