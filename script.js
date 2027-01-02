/* =====================================================================
   kawaw — Portfolio / Vocal Mixing
   Interactive Script (No Build Step / GitHub Pages Ready)
   ===================================================================== */

/* =====================================================================
   【実績データ管理配列】worksData
   新しい楽曲を追加・編集する際は、以下の配列を編集してください。

   各オブジェクトの形式：
   - title    : 曲名・表示タイトル
   - category : 'guitar' | 'bass' | 'song'（歌） | 'mix'（ミックス） | 'other'（その他）
   - role     : 担当内容（例：'Vocal MIX（ご依頼制作）' / '歌唱・Vocal MIX'）
   - badge    : （任意）カード左上に表示する補足ラベル（例：'ご依頼制作'）
   - platform : （任意）'youtube' | 'niconico' | 'other'（未指定時はURLから自動判定）
   - url      : 公開URL（未取得・準備中の場合は "TODO_URL" と記載すると
                幾何学プレースホルダーとして安全に表示されます）

   追加例：
   {
     title: '楽曲名 / アーティスト - 歌ってみた',
     category: 'mix',
     role: 'Vocal MIX（ご依頼制作）',
     badge: 'ご依頼制作',
     url: 'TODO_URL' // 後で公開URLに差し替え
   },
   ===================================================================== */
const worksData = [
  {
    title: '将棋一番！(feat.歌愛ユキ) / Yukopi - ベース弾いてみた',
    category: 'bass',
    role: 'ベース演奏',
    url: 'https://youtu.be/DenKk8wpAD4'
  },
  {
    title: 'しらないプラネット / shikisai - kawaw (cover)',
    category: 'song',
    role: '歌唱・Vocal MIX',
    url: 'https://youtu.be/fQa8ftPsNq4'
  },
  {
    title: 'デビットビット歌ってみた 味方N',
    category: 'mix',
    role: 'Vocal MIX（ご依頼制作）',
    badge: 'ご依頼制作',
    url: 'https://youtube.com/shorts/-hfMzH9rZ34'
  },
  {
    title: '染色体に魔法 / ひらぎ 歌ってみた ver.あじろ',
    category: 'mix',
    role: 'Vocal MIX（ご依頼制作）',
    badge: 'ご依頼制作',
    url: 'https://youtu.be/tneRjtbEx8I'
  },
  {
    title: '死にたくなったら電話して（彼方-kanata-／原曲：カササギ）',
    category: 'mix',
    role: 'Vocal MIX（ご依頼制作）',
    badge: 'ご依頼制作',
    url: 'https://youtu.be/V9hLhLBG94I'
  },
  {
    title: 'エメラルド / こんにちは谷田さん - 歌ってみた kawaw',
    category: 'song',
    role: '歌唱・Vocal MIX・初音ミク調声（コーラス）',
    url: 'https://youtu.be/T2ncBdkr4wU'
  },
  {
    title: 'メタモルフォーゼ / 初星学園 - kawaw',
    category: 'song',
    role: '歌唱・Vocal MIX',
    url: 'https://youtu.be/nWvA0WnxF1M'
  },
  {
    title: 'プアプア / 東京真中 - 歌ってみた ver.kawaw',
    category: 'song',
    role: '歌唱・Vocal MIX',
    url: 'https://youtu.be/3uCQdaPooyI'
  },
  {
    title: '「ねえ、言っちゃうよ。」初星学園 cover',
    category: 'song',
    role: '歌唱・Vocal MIX',
    platform: 'niconico',
    url: 'https://www.nicovideo.jp/watch/sm46846160'
  },
  {
    title: 'ポルターガイスト / Kai - kawaw(cover)',
    category: 'song',
    role: '歌唱・Vocal MIX',
    url: 'https://youtu.be/wW7OmFT_uLo'
  },
  {
    title: 'なぜ？謎？！ANSWER / ギター弾いてみた',
    category: 'guitar',
    role: 'ギター演奏',
    badge: '再生14万回以上',
    url: 'https://youtu.be/9HFlseOJF4I'
  },
  {
    title: '東京キネマティックナイト / DmyDoll',
    category: 'guitar',
    role: 'ギター（オリジナル曲に参加）',
    url: 'https://youtu.be/d54GIBFJELM'
  },
  {
    title: 'MONSTER / 藍井エイル - ベース弾いてみた',
    category: 'bass',
    role: 'ベース演奏・MIX・動画編集',
    url: 'https://youtu.be/G43g-mSpEoY'
  }
];


/* ---------------------------------------------------------------------
   URL Helpers
   --------------------------------------------------------------------- */
function isTodoUrl(url) {
  return !url || url === 'TODO_URL' || url.trim() === '';
}

function extractYouTubeId(url) {
  if (isTodoUrl(url)) return null;
  try {
    const parsed = new URL(url.trim());
    const host = parsed.hostname.replace(/^(www\.|m\.)/, '');
    let candidate = null;
    if (host === 'youtu.be') {
      candidate = parsed.pathname.split('/').filter(Boolean)[0] || null;
    } else if (host === 'youtube.com') {
      const v = parsed.searchParams.get('v');
      if (v) {
        candidate = v;
      } else {
        const parts = parsed.pathname.split('/').filter(Boolean);
        if ((parts[0] === 'shorts' || parts[0] === 'embed' || parts[0] === 'live') && parts[1]) {
          candidate = parts[1];
        }
      }
    }
    return candidate && /^[A-Za-z0-9_-]{11}$/.test(candidate) ? candidate : null;
  } catch (_) {
    return null;
  }
}

function detectPlatform(item) {
  if (isTodoUrl(item.url)) return 'todo';
  if (item.platform) return item.platform;
  try {
    const host = new URL(item.url).hostname.replace(/^www\./, '');
    if (host === 'youtu.be' || host === 'youtube.com' || host === 'm.youtube.com') {
      return 'youtube';
    }
    if (host === 'nicovideo.jp' || host === 'sp.nicovideo.jp' || host === 'nico.ms') {
      return 'niconico';
    }
  } catch (_) {
    return 'other';
  }
  return 'other';
}

function getCategoryLabel(category) {
  if (category === 'guitar') return 'ギター';
  if (category === 'bass') return 'ベース';
  if (category === 'song') return '歌';
  if (category === 'mix') return 'ミックス';
  return 'その他';
}

/* ---------------------------------------------------------------------
   Minimal SVG Helpers
   --------------------------------------------------------------------- */
const SVG_NS = 'http://www.w3.org/2000/svg';

function createSvgElement(tag, attrs = {}) {
  const el = document.createElementNS(SVG_NS, tag);
  Object.entries(attrs).forEach(([key, value]) => {
    el.setAttribute(key, String(value));
  });
  return el;
}

function createPlayIcon() {
  const svg = createSvgElement('svg', {
    viewBox: '0 0 24 24',
    fill: 'currentColor',
    'aria-hidden': 'true'
  });
  svg.appendChild(createSvgElement('polygon', { points: '6 4 20 12 6 20 6 4' }));
  return svg;
}

function createExternalArrowIcon() {
  const svg = createSvgElement('svg', {
    viewBox: '0 0 24 24',
    fill: 'none',
    stroke: 'currentColor',
    'stroke-width': '1.7',
    'stroke-linecap': 'round',
    'stroke-linejoin': 'round',
    'aria-hidden': 'true'
  });
  svg.append(
    createSvgElement('line', { x1: 7, y1: 17, x2: 17, y2: 7 }),
    createSvgElement('polyline', { points: '8 7 17 7 17 16' })
  );
  return svg;
}

function createGeometricPlaceholderSvg() {
  const svg = createSvgElement('svg', {
    class: 'geo-placeholder-svg',
    viewBox: '0 0 320 180',
    fill: 'none',
    'aria-hidden': 'true'
  });

  // Concentric arcs anchored on the right edge
  svg.append(
    createSvgElement('circle', { cx: 268, cy: 90, r: 92, stroke: '#111111', 'stroke-opacity': '0.07', 'stroke-width': '1' }),
    createSvgElement('circle', { cx: 268, cy: 90, r: 62, stroke: '#111111', 'stroke-opacity': '0.09', 'stroke-width': '1', 'stroke-dasharray': '3 4' }),
    createSvgElement('circle', { cx: 268, cy: 90, r: 32, stroke: '#111111', 'stroke-opacity': '0.07', 'stroke-width': '1' })
  );

  // Subtle waveform vertical ticks
  const bars = [18, 28, 14, 34, 22, 40, 20, 30, 16, 26];
  bars.forEach((h, i) => {
    const x = 196 + i * 10;
    const y1 = 90 - h / 2;
    const y2 = 90 + h / 2;
    svg.appendChild(
      createSvgElement('line', {
        x1: x,
        y1,
        x2: x,
        y2,
        stroke: '#111111',
        'stroke-opacity': '0.12',
        'stroke-width': '1.2'
      })
    );
  });

  return svg;
}

/* ---------------------------------------------------------------------
   Works Rendering & Filter Tabs
   --------------------------------------------------------------------- */
function createPlaceholderElement(item, platform) {
  const wrap = document.createElement('div');
  wrap.className = 'geo-placeholder';
  wrap.appendChild(createGeometricPlaceholderSvg());

  const top = document.createElement('div');
  top.className = 'geo-placeholder-top';

  const label = document.createElement('span');
  label.className = 'geo-platform-label';
  if (platform === 'niconico') {
    label.textContent = 'NICONICO';
  } else if (platform === 'todo') {
    label.textContent = 'LINK COMING SOON';
  } else {
    label.textContent = 'AUDIO SAMPLE';
  }

  const indexDot = document.createElement('span');
  indexDot.className = 'geo-platform-label';
  indexDot.textContent = platform === 'todo' ? '—' : '↗';

  top.append(label, indexDot);

  const bottom = document.createElement('div');
  bottom.className = 'geo-placeholder-bottom';

  const titleEl = document.createElement('p');
  titleEl.className = 'geo-placeholder-title';
  titleEl.textContent = item.title;

  const subEl = document.createElement('p');
  subEl.className = 'geo-placeholder-sub';
  subEl.textContent =
    platform === 'niconico'
      ? 'ニコニコ動画で再生'
      : platform === 'todo'
        ? 'URL準備中'
        : '外部ページで開く';

  bottom.append(titleEl, subEl);
  wrap.append(top, bottom);
  return wrap;
}

function buildWorkCard(item) {
  const platform = detectPlatform(item);
  const ytId = platform === 'youtube' ? extractYouTubeId(item.url) : null;
  const todo = platform === 'todo';

  const card = document.createElement('article');
  card.className = 'work-card';
  card.dataset.category = item.category;

  // Media Area
  if (ytId) {
    const mediaBtn = document.createElement('button');
    mediaBtn.type = 'button';
    mediaBtn.className = 'work-media';
    mediaBtn.setAttribute('aria-label', `${item.title} を再生する`);

    const img = document.createElement('img');
    img.className = 'work-thumb';
    img.src = `https://img.youtube.com/vi/${ytId}/hqdefault.jpg`;
    img.alt = `${item.title} サムネイル`;
    img.loading = 'lazy';

    const overlay = document.createElement('span');
    overlay.className = 'work-play-overlay';

    const playBtn = document.createElement('span');
    playBtn.className = 'work-play-btn';
    playBtn.appendChild(createPlayIcon());
    overlay.appendChild(playBtn);

    mediaBtn.append(img, overlay);
    mediaBtn.addEventListener('click', () => openVideoModal(item, ytId));
    card.appendChild(mediaBtn);
  } else if (!todo) {
    const mediaLink = document.createElement('a');
    mediaLink.href = item.url;
    mediaLink.target = '_blank';
    mediaLink.rel = 'noopener noreferrer';
    mediaLink.className = 'work-media';
    mediaLink.setAttribute('aria-label', `${item.title} を外部サイトで開く`);
    mediaLink.appendChild(createPlaceholderElement(item, platform));
    card.appendChild(mediaLink);
  } else {
    const mediaBox = document.createElement('div');
    mediaBox.className = 'work-media';
    mediaBox.appendChild(createPlaceholderElement(item, 'todo'));
    card.appendChild(mediaBox);
  }

  // Body Area
  const body = document.createElement('div');
  body.className = 'work-body';

  const metaRow = document.createElement('div');
  metaRow.className = 'work-meta-row';

  const catTag = document.createElement('span');
  catTag.className = item.category === 'mix' ? 'work-tag work-tag--solid' : 'work-tag';
  catTag.textContent = getCategoryLabel(item.category);
  metaRow.appendChild(catTag);

  if (item.badge) {
    const badgeTag = document.createElement('span');
    badgeTag.className = 'work-tag';
    badgeTag.textContent = item.badge;
    metaRow.appendChild(badgeTag);
  }

  const title = document.createElement('h3');
  title.className = 'work-title';
  title.textContent = item.title;

  const role = document.createElement('p');
  role.className = 'work-role';
  role.textContent = item.role;

  // Actions Row
  const actions = document.createElement('div');
  actions.className = 'work-actions';

  if (ytId) {
    const playAction = document.createElement('button');
    playAction.type = 'button';
    playAction.className = 'work-action-btn';
    const playText = document.createElement('span');
    playText.textContent = 'ここで再生';
    playAction.append(playText, createPlayIcon());
    playAction.addEventListener('click', () => openVideoModal(item, ytId));

    const extIcon = document.createElement('a');
    extIcon.href = item.url;
    extIcon.target = '_blank';
    extIcon.rel = 'noopener noreferrer';
    extIcon.className = 'work-ext-icon';
    extIcon.title = 'YouTubeで開く';
    extIcon.setAttribute('aria-label', `${item.title} をYouTubeで開く`);
    extIcon.appendChild(createExternalArrowIcon());

    actions.append(playAction, extIcon);
  } else if (!todo) {
    const extAction = document.createElement('a');
    extAction.href = item.url;
    extAction.target = '_blank';
    extAction.rel = 'noopener noreferrer';
    extAction.className = 'work-action-btn';
    const extText = document.createElement('span');
    extText.textContent = platform === 'niconico' ? 'ニコニコ動画で聴く' : '外部サイトで聴く';
    extAction.append(extText, createExternalArrowIcon());
    actions.appendChild(extAction);
  } else {
    const disabledAction = document.createElement('span');
    disabledAction.className = 'work-action-btn work-action-btn--disabled';
    disabledAction.textContent = 'URL準備中';
    actions.appendChild(disabledAction);
  }

  body.append(metaRow, title, role, actions);
  card.appendChild(body);
  return card;
}

function updateFilterCounts() {
  const counts = {
    all: worksData.length,
    guitar: worksData.filter((item) => item.category === 'guitar').length,
    bass: worksData.filter((item) => item.category === 'bass').length,
    song: worksData.filter((item) => item.category === 'song').length,
    mix: worksData.filter((item) => item.category === 'mix').length,
    other: worksData.filter((item) => item.category === 'other').length
  };
  Object.entries(counts).forEach(([key, value]) => {
    const el = document.querySelector(`[data-count="${key}"]`);
    if (el) el.textContent = String(value);
  });
}

function renderWorks(filter = 'all') {
  const grid = document.getElementById('works-grid');
  if (!grid) return;
  const items =
    filter === 'all'
      ? worksData
      : worksData.filter((item) => item.category === filter);

  const fragment = document.createDocumentFragment();
  items.forEach((item) => fragment.appendChild(buildWorkCard(item)));
  grid.replaceChildren(fragment);
}

function initFilters() {
  const tabs = document.querySelectorAll('.filter-tab');
  tabs.forEach((tab) => {
    tab.addEventListener('click', () => {
      const filter = tab.dataset.filter || 'all';
      tabs.forEach((t) => {
        const active = t === tab;
        t.classList.toggle('is-active', active);
        t.setAttribute('aria-selected', String(active));
      });
      renderWorks(filter);
    });
  });
}

/* ---------------------------------------------------------------------
   YouTube Embed Modal
   --------------------------------------------------------------------- */
let lastFocusedElement = null;

function openVideoModal(item, ytId) {
  const modal = document.getElementById('video-modal');
  const frameWrap = document.getElementById('modal-frame-wrap');
  const badgeEl = document.getElementById('modal-badge');
  const titleEl = document.getElementById('modal-title');
  const roleEl = document.getElementById('modal-role');
  const extLink = document.getElementById('modal-external-link');
  const localNoteEl = document.getElementById('modal-local-note');
  if (!modal || !frameWrap) return;

  lastFocusedElement = document.activeElement;
  if (badgeEl) badgeEl.textContent = getCategoryLabel(item.category);
  if (titleEl) titleEl.textContent = item.title;
  if (roleEl) roleEl.textContent = item.role;
  if (extLink) extLink.href = item.url;
  if (localNoteEl) {
    localNoteEl.hidden = window.location.protocol !== 'file:';
  }

  const iframe = document.createElement('iframe');
  iframe.referrerPolicy = 'strict-origin-when-cross-origin';
  iframe.setAttribute('referrerpolicy', 'strict-origin-when-cross-origin');
  iframe.allow = 'accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share';
  iframe.allowFullscreen = true;
  iframe.title = item.title;
  iframe.src = `https://www.youtube.com/embed/${ytId}?autoplay=1&rel=0&playsinline=1`;
  frameWrap.replaceChildren(iframe);

  modal.hidden = false;
  document.body.classList.add('is-modal-open');

  const closeBtn = modal.querySelector('.modal-close');
  if (closeBtn) closeBtn.focus();
}

function closeVideoModal() {
  const modal = document.getElementById('video-modal');
  const frameWrap = document.getElementById('modal-frame-wrap');
  if (!modal || modal.hidden) return;

  modal.hidden = true;
  if (frameWrap) frameWrap.replaceChildren();
  document.body.classList.remove('is-modal-open');

  if (lastFocusedElement && typeof lastFocusedElement.focus === 'function') {
    lastFocusedElement.focus();
    lastFocusedElement = null;
  }
}

function initModal() {
  const modal = document.getElementById('video-modal');
  if (!modal) return;
  modal.querySelectorAll('[data-modal-close]').forEach((el) => {
    el.addEventListener('click', closeVideoModal);
  });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      closeVideoModal();
      closeMobileMenu();
    }
  });
}

/* ---------------------------------------------------------------------
   Mobile Navigation
   --------------------------------------------------------------------- */
function closeMobileMenu() {
  const toggle = document.getElementById('menu-toggle');
  const nav = document.getElementById('site-nav');
  if (!toggle || !nav) return;
  toggle.setAttribute('aria-expanded', 'false');
  toggle.setAttribute('aria-label', 'メニューを開く');
  nav.classList.remove('is-open');
}

function initMobileMenu() {
  const toggle = document.getElementById('menu-toggle');
  const nav = document.getElementById('site-nav');
  if (!toggle || !nav) return;

  toggle.addEventListener('click', () => {
    const isOpen = toggle.getAttribute('aria-expanded') === 'true';
    const next = !isOpen;
    toggle.setAttribute('aria-expanded', String(next));
    toggle.setAttribute('aria-label', next ? 'メニューを閉じる' : 'メニューを開く');
    nav.classList.toggle('is-open', next);
  });

  nav.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', closeMobileMenu);
  });
}

/* ---------------------------------------------------------------------
   Subtle Scroll Reveal
   --------------------------------------------------------------------- */
function initScrollReveal() {
  const targets = document.querySelectorAll('.reveal');
  if (!('IntersectionObserver' in window)) {
    targets.forEach((el) => el.classList.add('is-visible'));
    return;
  }

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.08, rootMargin: '0px 0px -32px 0px' }
  );

  targets.forEach((el) => observer.observe(el));
}

/* ---------------------------------------------------------------------
   Init
   --------------------------------------------------------------------- */
document.addEventListener('DOMContentLoaded', () => {
  updateFilterCounts();
  renderWorks('all');
  initFilters();
  initModal();
  initMobileMenu();
  initScrollReveal();
});


// Osechi menu: jump to Works with the matching filter applied
document.querySelectorAll('[data-osechi-filter]').forEach((link) => {
  link.addEventListener('click', () => {
    const filter = link.getAttribute('data-osechi-filter');
    const tab = document.querySelector(`.filter-tab[data-filter="${filter}"]`);
    if (tab) tab.click();
  });
});


// Copy ID buttons (X / Discord)
document.querySelectorAll('[data-copy]').forEach((button) => {
  button.addEventListener('click', async () => {
    const text = button.getAttribute('data-copy');
    const original = button.innerHTML;
    try {
      await navigator.clipboard.writeText(text);
    } catch (e) {
      const area = document.createElement('textarea');
      area.value = text;
      document.body.appendChild(area);
      area.select();
      document.execCommand('copy');
      area.remove();
    }
    button.textContent = 'コピーしました';
    setTimeout(() => { button.innerHTML = original; }, 1600);
  });
});
