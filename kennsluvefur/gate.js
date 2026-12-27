// Lykilorðsgátt og lesari fyrir kennsluvef Á ferðinni.

// Lykilorðið er geymt sem SHA-256 tætigildi, ekki sem hreinn texti.
// Núverandi lykilorð: aferdinni2026
// Til að breyta: keyrðu `printf '%s' 'NYJA_LYKILORDID' | shasum -a 256` í Terminal
// og settu tætigildið hér fyrir neðan.
const PASSWORD_HASH = '6e551d788388ba48dc549a97a4fa72cd29840d71a64928a962e15ae182f7cce7';
const SESSION_KEY = 'af-kennsluvefur-unlocked';
const LANG_KEY = 'af-lang';

const I18N = {
  is: {
    docTitle: 'Kennsluvefur – Á ferðinni',
    back: '← Á ferðinni',
    gateTitle: 'Kennsluvefur',
    gateLead: 'Þessi hluti vefsins er fyrir nemendur Á ferðinni. Sláðu inn lykilorðið sem þú fékkst hjá ökukennaranum.',
    passLabel: 'Lykilorð',
    passPlaceholder: 'Lykilorð',
    wrongPass: 'Rangt lykilorð. Reyndu aftur.',
    openBtn: 'Opna kennsluvef',
    helpText: 'Kannt þú ekki lykilorðið? Hafðu samband:',
    brandSuffix: 'kennsluvefur',
    logout: 'Loka',
    tocTitle: 'Efnisyfirlit',
    pageSelectLabel: 'Veldu síðu',
    loading: 'Hleð námsefni…',
    chapterKicker: 'Kafli {n} af {total}',
    noteDefault: 'Athugið',
    readPlay: 'Lesa upp',
    readStop: 'Stöðva',
    readAria: 'Lesa upphátt',
    cardQuestion: 'Spurning',
    cardAnswer: 'Svar',
    signAlt: 'Umferðarmerki',
    cardsHint: 'Ýttu á spjaldið til að sjá svarið.',
    cardsHintBack: 'Ýttu á spjaldið til að sjá spurninguna aftur.',
    cardsPrev: '← Fyrri',
    cardsNext: 'Næsta →',
    cardsShuffle: 'Stokka',
    cardsEmpty: 'Engin spjöld hér enn þegar.',
    cardsCounter: '{n} / {total}',
    videosEmpty: 'Engin myndbönd skráð enn þegar.',
    sourcesEmpty: 'Engar heimildir skráðar enn þegar.',
    notFound: '<h1>Námsefnið fannst ekki</h1><p>Vinsamlegast endurhlaða síðunni. Ef vandamálið heldur áfram skaltu hafa samband við ökukennarann.</p>',
    cryptoError: 'Vafrinn leyfir ekki innskráningu hér. Opnaðu vefinn á netinu eða á localhost.',
    examIntro: 'Þetta próf hefur 40 spurningar úr öllu námsefninu — umferðarmerkjum, undirbúningsspurningum b-réttinda, munnlegu prófi, verkefnum og ýmsum spurningum. Spurningarnar koma af handahófi og breytast í hvert sinn sem þú tekur prófið. Skrifaðu svarið í reitinn (eða notaðu hljóðnemann) og haltu áfram. Þegar öllum spurningum er svarað birtist einkunn á skalanum 0–10 ásamt yfirliti yfir svörin.',
    examStart: 'Byrja prófið',
    examProgress: 'Spurning {n} af {total}',
    examAnswerLabel: 'Svarið þitt',
    examAnswerPlaceholder: 'Skrifaðu svarið hér …',
    examDictate: 'Tala inn',
    examDictateStop: 'Stöðva upptöku',
    examDictateUnsupported: 'Talinnlestur er ekki í boði í þessum vafra — skrifaðu svarið.',
    examNext: 'Áfram →',
    examFinish: 'Sjá einkunn',
    examResultTitle: 'Niðurstaða',
    examGradeLabel: 'Einkunn',
    examOfTen: 'af 10',
    examCorrectOf: '{correct} af {total} rétt',
    examCorrect: 'Rétt',
    examPartial: 'Að hluta',
    examWrong: 'Rangt',
    examYourAnswer: 'Þitt svar',
    examModelAnswer: 'Fyrirmyndarsvar',
    examNoAnswer: 'Svaraði ekki',
    examNew: 'Taka nýtt próf',
    examNote: 'Matið er sjálfvirkt og byggir á lykilorðum í svarinu, svo það getur verið gróft. Berðu alltaf saman við fyrirmyndarsvarið.',
    examNoQuestions: 'Spurningarnar fundust ekki. Vinsamlegast endurhlaða síðunni.',
    toggleLabel: 'English'
  },
  en: {
    docTitle: 'Study site – Á ferðinni',
    back: '← Á ferðinni',
    gateTitle: 'Study site',
    gateLead: 'This part of the site is for Á ferðinni students. Enter the password you received from your instructor.',
    passLabel: 'Password',
    passPlaceholder: 'Password',
    wrongPass: 'Wrong password. Please try again.',
    openBtn: 'Open the study site',
    helpText: 'Don\u2019t know the password? Get in touch:',
    brandSuffix: 'study site',
    logout: 'Log out',
    tocTitle: 'Contents',
    pageSelectLabel: 'Choose a page',
    loading: 'Loading material…',
    chapterKicker: 'Chapter {n} of {total}',
    noteDefault: 'Note',
    readPlay: 'Listen',
    readStop: 'Stop',
    readAria: 'Read aloud',
    cardQuestion: 'Question',
    cardAnswer: 'Answer',
    signAlt: 'Road sign',
    cardsHint: 'Tap the card to see the answer.',
    cardsHintBack: 'Tap the card to see the question again.',
    cardsPrev: '← Previous',
    cardsNext: 'Next →',
    cardsShuffle: 'Shuffle',
    cardsEmpty: 'No cards here yet.',
    cardsCounter: '{n} / {total}',
    videosEmpty: 'No videos added yet.',
    sourcesEmpty: 'No sources added yet.',
    notFound: '<h1>The material could not be loaded</h1><p>Please reload the page. If the problem continues, contact your instructor.</p>',
    cryptoError: 'Your browser does not allow signing in here. Open the site online or on localhost.',
    examIntro: 'This test has 40 questions from all the material — road signs, B-licence preparation questions, preparation for the oral test, assignments and miscellaneous questions. The questions are drawn at random and change each time you take the test. Write your answer in the box (or use the microphone) and continue. When every question has been answered you get a grade from 0 to 10 and a summary of the answers.',
    examStart: 'Start the test',
    examProgress: 'Question {n} of {total}',
    examAnswerLabel: 'Your answer',
    examAnswerPlaceholder: 'Write your answer here …',
    examDictate: 'Dictate',
    examDictateStop: 'Stop recording',
    examDictateUnsupported: 'Speech input is not available in this browser — type your answer.',
    examNext: 'Next →',
    examFinish: 'See grade',
    examResultTitle: 'Result',
    examGradeLabel: 'Grade',
    examOfTen: 'out of 10',
    examCorrectOf: '{correct} of {total} correct',
    examCorrect: 'Correct',
    examPartial: 'Partly',
    examWrong: 'Wrong',
    examYourAnswer: 'Your answer',
    examModelAnswer: 'Model answer',
    examNoAnswer: 'Not answered',
    examNew: 'Take a new test',
    examNote: 'The marking is automatic and based on keywords in the answer, so it can be rough. Always compare with the model answer.',
    examNoQuestions: 'The questions could not be loaded. Please reload the page.',
    toggleLabel: 'Íslenska'
  }
};

function getInitialLang() {
  const param = new URLSearchParams(location.search).get('lang');
  if (param === 'is' || param === 'en') return param;
  try {
    if (localStorage.getItem(LANG_KEY) === 'en') return 'en';
  } catch (e) { /* localStorage kann að vera lokað */ }
  return 'is';
}

let lang = getInitialLang();

function t(key) {
  const dict = I18N[lang] || I18N.is;
  return dict[key] !== undefined ? dict[key] : I18N.is[key];
}

function applyLang() {
  document.documentElement.lang = lang;
  document.title = t('docTitle');

  document.querySelectorAll('[data-i18n]').forEach(function (el) {
    el.textContent = t(el.getAttribute('data-i18n'));
  });

  document.querySelectorAll('[data-i18n-placeholder]').forEach(function (el) {
    el.placeholder = t(el.getAttribute('data-i18n-placeholder'));
  });

  document.querySelectorAll('[data-lang-toggle]').forEach(function (btn) {
    btn.textContent = t('toggleLabel');
    btn.setAttribute('lang', lang === 'en' ? 'is' : 'en');
  });
}

function switchLang() {
  const next = lang === 'en' ? 'is' : 'en';
  try { localStorage.setItem(LANG_KEY, next); } catch (e) { /* hunsa */ }
  const url = new URL(location.href);
  url.searchParams.set('lang', next);
  location.href = url.toString();
}

async function sha256Hex(text) {
  const data = new TextEncoder().encode(text);
  const digest = await crypto.subtle.digest('SHA-256', data);
  return Array.from(new Uint8Array(digest))
    .map(function (b) { return b.toString(16).padStart(2, '0'); })
    .join('');
}

function escapeHtml(str) {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

document.addEventListener('DOMContentLoaded', function () {
  const gate = document.getElementById('gate');
  const reader = document.getElementById('reader');
  const form = document.getElementById('gateForm');
  const input = document.getElementById('password');
  const error = document.getElementById('gateError');
  const article = document.getElementById('article');
  const pageBody = document.getElementById('pageBody');
  const tocNav = document.getElementById('tocNav');
  const pageSelect = document.getElementById('pageSelect');
  const logout = document.getElementById('logout');

  let site = null;
  let chapters = [];
  let currentPage = null;
  let cards = null;
  let cardIndex = 0;
  let cardFlipped = false;
  let exam = null;
  let recognition = null;

  applyLang();

  document.querySelectorAll('[data-lang-toggle]').forEach(function (btn) {
    btn.addEventListener('click', switchLang);
  });

  pageSelect.addEventListener('change', function () {
    navigate(pageSelect.value);
  });

  if (sessionStorage.getItem(SESSION_KEY) === '1') {
    openReader();
  } else {
    input.focus();
  }

  form.addEventListener('submit', async function (e) {
    e.preventDefault();
    const value = input.value.trim();
    if (!value) return;

    let hash = '';
    try {
      hash = await sha256Hex(value);
    } catch (err) {
      error.textContent = t('cryptoError');
      error.hidden = false;
      return;
    }

    if (hash === PASSWORD_HASH) {
      sessionStorage.setItem(SESSION_KEY, '1');
      input.value = '';
      error.hidden = true;
      applyLang();
      openReader();
    } else {
      error.hidden = false;
      input.select();
    }
  });

  logout.addEventListener('click', function () {
    if (window.ReadAloud) window.ReadAloud.stop();
    sessionStorage.removeItem(SESSION_KEY);
    reader.hidden = true;
    gate.hidden = false;
    input.value = '';
    input.focus();
  });

  async function openReader() {
    gate.hidden = true;
    reader.hidden = false;

    if (!site) {
      try {
        await loadSite();
      } catch (err) {
        pageBody.innerHTML = t('notFound');
        return;
      }
      renderNav();
    }

    const param = new URLSearchParams(location.search).get('page');
    navigate(param || firstPageId());
  }

  async function loadSite() {
    const file = lang === 'en' ? 'pages.en.json' : 'pages.json';
    const res = await fetch(file, { cache: 'no-store' });
    if (!res.ok) throw new Error('HTTP ' + res.status);
    site = await res.json();

    const needsChapters = (site.sections || []).some(function (s) { return s.source === 'chapters'; });

    if (needsChapters && !chapters.length) {
      const chFile = lang === 'en' ? 'content.en.json' : 'content.json';
      try {
        const chRes = await fetch(chFile, { cache: 'no-store' });
        if (chRes.ok) {
          const data = await chRes.json();
          chapters = data.chapters || [];
        }
      } catch (e) { chapters = []; }
    }

    (site.sections || []).forEach(function (section) {
      if (section.source === 'chapters') {
        section.pages = chapters.map(function (ch, i) {
          return {
            id: 'ch-' + i,
            title: ch.title,
            type: 'chapter',
            index: i,
            sectionTitle: section.title
          };
        });
      } else {
        (section.pages || []).forEach(function (p) {
          p.sectionTitle = section.title;
        });
      }
    });
  }

  function allPages() {
    const out = [];
    (site.sections || []).forEach(function (section) {
      (section.pages || []).forEach(function (p) { out.push(p); });
    });
    return out;
  }

  function firstPageId() {
    const pages = allPages();
    return pages.length ? pages[0].id : null;
  }

  function findPage(id) {
    return allPages().filter(function (p) { return p.id === id; })[0] || null;
  }

  function renderNav() {
    tocNav.innerHTML = '';
    pageSelect.innerHTML = '';

    (site.sections || []).forEach(function (section) {
      if (!section.pages || !section.pages.length) return;

      const group = document.createElement('div');
      group.className = 'toc-group';

      const heading = document.createElement('p');
      heading.className = 'toc-section';
      heading.textContent = section.title;
      group.appendChild(heading);

      section.pages.forEach(function (p) {
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'toc-page';
        btn.textContent = p.title;
        btn.dataset.id = p.id;
        btn.addEventListener('click', function () { navigate(p.id); });
        group.appendChild(btn);
      });

      tocNav.appendChild(group);

      const optgroup = document.createElement('optgroup');
      optgroup.label = section.title;

      section.pages.forEach(function (p) {
        const opt = document.createElement('option');
        opt.value = p.id;
        opt.textContent = p.title;
        optgroup.appendChild(opt);
      });

      pageSelect.appendChild(optgroup);
    });
  }

  function setActive(id) {
    Array.prototype.forEach.call(tocNav.querySelectorAll('.toc-page'), function (btn) {
      btn.classList.toggle('active', btn.dataset.id === id);
    });
    if (pageSelect.value !== id) pageSelect.value = id;
  }

  function clearPager() {
    const old = article.querySelector('.chapter-nav');
    if (old) old.remove();
  }

  function renderPager(page) {
    const order = allPages();
    const i = order.findIndex(function (p) { return p.id === page.id; });
    if (i < 0) return;

    const prev = i > 0 ? order[i - 1] : null;
    const next = i < order.length - 1 ? order[i + 1] : null;
    if (!prev && !next) return;

    const nav = document.createElement('nav');
    nav.className = 'chapter-nav';

    if (prev) {
      const b = document.createElement('button');
      b.type = 'button';
      b.className = 'pager prev';
      b.innerHTML = '← ' + escapeHtml(prev.title);
      b.addEventListener('click', function () { navigate(prev.id); });
      nav.appendChild(b);
    }

    if (next) {
      const b = document.createElement('button');
      b.type = 'button';
      b.className = 'pager next';
      b.innerHTML = escapeHtml(next.title) + ' →';
      b.addEventListener('click', function () { navigate(next.id); });
      nav.appendChild(b);
    }

    article.appendChild(nav);
  }

  async function navigate(id, opts) {
    if (!site) return;
    const page = findPage(id) || findPage(firstPageId());
    if (!page) return;

    currentPage = page;
    setActive(page.id);

    if (window.ReadAloud) window.ReadAloud.stop();
    stopDictation();
    cards = null;
    cardIndex = 0;
    cardFlipped = false;
    clearPager();

    await renderPage(page);
    renderPager(page);

    if (!opts || !opts.silent) {
      const url = new URL(location.href);
      url.searchParams.set('page', page.id);
      history.replaceState(null, '', url.toString());

      const target = document.querySelector('.reader-body');
      if (target) target.scrollIntoView({ block: 'start' });
      article.focus({ preventScroll: true });
    }
  }

  async function renderPage(page) {
    if (page.type === 'chapter') return renderChapter(page);
    if (page.type === 'cards') return renderCards(page);
    if (page.type === 'exam') return renderExam(page);
    if (page.type === 'videos') return renderVideos(page);
    if (page.type === 'sources') return renderSources(page);
    pageBody.innerHTML = t('notFound');
  }

  function pageHeader(page) {
    return '<p class="chapter-kicker">' + escapeHtml(page.sectionTitle || '') + '</p>' +
           '<h1>' + escapeHtml(page.title) + '</h1>';
  }

  function addReadButton(target, text) {
    if (!window.ReadAloud || !target) return;
    const tools = target.querySelector('.article-tools');
    if (!tools) return;

    const btn = window.ReadAloud.makeButton({
      lang: lang,
      playLabel: t('readPlay'),
      stopLabel: t('readStop'),
      ariaLabel: t('readAria')
    });
    window.ReadAloud.attach(btn, function () { return text; }, lang);
    tools.appendChild(btn);
  }

  function renderChapter(page) {
    const ch = chapters[page.index];
    if (!ch) {
      pageBody.innerHTML = '<h1>' + escapeHtml(page.title) + '</h1>';
      return;
    }

    const kicker = t('chapterKicker')
      .replace('{n}', String(page.index + 1))
      .replace('{total}', String(chapters.length));

    const parts = ['<p class="chapter-kicker">' + escapeHtml(kicker) + '</p>',
                   '<h1>' + escapeHtml(ch.title) + '</h1>',
                   '<div class="article-tools"></div>'];

    (ch.blocks || []).forEach(function (block) {
      parts.push(renderBlock(block));
    });

    pageBody.innerHTML = parts.join('');
    addReadButton(pageBody, chapterSpeech(ch));
  }

  function chapterSpeech(ch) {
    const parts = [ch.title];
    (ch.blocks || []).forEach(function (block) {
      if (block.type === 'h') {
        parts.push(block.text);
      } else if (block.type === 'note') {
        parts.push((block.title ? block.title + '. ' : '') + block.text);
      } else if (block.type === 'ul') {
        (block.items || []).forEach(function (item) { parts.push(item); });
      } else {
        parts.push(block.text);
      }
    });
    return parts.join('. ');
  }

  function renderBlock(block) {
    if (block.type === 'h') return '<h2>' + escapeHtml(block.text) + '</h2>';
    if (block.type === 'note') {
      return '<div class="note"><h3>' + escapeHtml(block.title || t('noteDefault')) + '</h3><p>' + escapeHtml(block.text) + '</p></div>';
    }
    if (block.type === 'ul') {
      return '<ul>' + (block.items || []).map(function (item) {
        return '<li>' + escapeHtml(item) + '</li>';
      }).join('') + '</ul>';
    }
    return '<p>' + escapeHtml(block.text) + '</p>';
  }

  async function renderCards(page) {
    pageBody.innerHTML = pageHeader(page) + '<p class="loading">' + escapeHtml(t('loading')) + '</p>';

    // Enska útgáfan notar íslensku spjaldasöfnin þar til ensk þýðing liggur fyrir.
    const candidates = lang === 'en' ? ['en', 'is'] : ['is'];
    let loaded = [];

    for (const l of candidates) {
      const file = l === 'en'
        ? 'cards/en/' + page.id + '.json'
        : 'cards/' + page.id + '.json';

      try {
        const res = await fetch(file, { cache: 'no-store' });
        if (!res.ok) continue;
        const data = await res.json();
        loaded = data.cards || [];
      } catch (err) {
        loaded = [];
      }

      if (loaded.length) {
        if (l === 'is' && lang === 'en') {
          loaded = loaded.map(function (c) {
            // Aðeins merkjaspjöldin eiga að fá enska spurningu; verkefni halda sinni eigin.
            if (String(c.q || '').indexOf('Hvaða umferðarmerki') === 0) {
              return Object.assign({}, c, { q: 'Which road sign is this?' });
            }
            return c;
          });
        }
        break;
      }
    }

    cards = loaded;
    cardIndex = 0;
    cardFlipped = false;
    renderCard(page);
  }

  function renderCard(page) {
    if (!cards || !cards.length) {
      pageBody.innerHTML = pageHeader(page) + '<p>' + escapeHtml(t('cardsEmpty')) + '</p>';
      return;
    }

    const card = cards[cardIndex];
    const counter = t('cardsCounter')
      .replace('{n}', String(cardIndex + 1))
      .replace('{total}', String(cards.length));

    const signName = (card.a || '').split('.')[0] || t('signAlt');
    const image = card.image
      ? '<figure class="flash-card-image"><img src="' + escapeHtml(card.image) + '" alt="' + escapeHtml(signName) + '" loading="lazy"></figure>'
      : '';

    pageBody.innerHTML =
      pageHeader(page) +
      '<p class="cards-progress">' + escapeHtml(counter) + '</p>' +
      '<div class="article-tools"></div>' +
      '<div class="flash-card" id="flashCard" tabindex="0" role="button" aria-pressed="' + (cardFlipped ? 'true' : 'false') + '" data-flipped="' + (cardFlipped ? 'true' : 'false') + '">' +
        image +
        '<span class="flash-card-tag">' + escapeHtml(cardFlipped ? t('cardAnswer') : t('cardQuestion')) + '</span>' +
        '<p class="flash-card-text">' + escapeHtml(cardFlipped ? card.a : card.q) + '</p>' +
        '<span class="flash-card-hint">' + escapeHtml(cardFlipped ? t('cardsHintBack') : t('cardsHint')) + '</span>' +
      '</div>' +
      '<div class="flash-card-controls">' +
        '<button type="button" class="cards-btn" data-card="prev">' + escapeHtml(t('cardsPrev')) + '</button>' +
        '<button type="button" class="cards-btn" data-card="shuffle">' + escapeHtml(t('cardsShuffle')) + '</button>' +
        '<button type="button" class="cards-btn" data-card="next">' + escapeHtml(t('cardsNext')) + '</button>' +
      '</div>';

    const readText = cardFlipped
      ? (card.q || '') + ' ' + (card.a || '')
      : (card.q || '');
    addReadButton(pageBody, readText);

    const cardEl = document.getElementById('flashCard');
    if (cardEl) {
      cardEl.addEventListener('click', flipCard);
      cardEl.addEventListener('keydown', function (e) {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          flipCard();
        } else if (e.key === 'ArrowLeft') {
          e.preventDefault();
          goCard(-1);
        } else if (e.key === 'ArrowRight') {
          e.preventDefault();
          goCard(1);
        }
      });
    }

    const prevBtn = pageBody.querySelector('[data-card="prev"]');
    const nextBtn = pageBody.querySelector('[data-card="next"]');
    const shuffleBtn = pageBody.querySelector('[data-card="shuffle"]');
    if (prevBtn) prevBtn.addEventListener('click', function () { goCard(-1); });
    if (nextBtn) nextBtn.addEventListener('click', function () { goCard(1); });
    if (shuffleBtn) shuffleBtn.addEventListener('click', shuffleCards);
  }

  function flipCard() {
    cardFlipped = !cardFlipped;
    renderCard(currentPage);
    const el = document.getElementById('flashCard');
    if (el) el.focus({ preventScroll: true });
  }

  function goCard(delta) {
    if (!cards || !cards.length) return;
    cardIndex = (cardIndex + delta + cards.length) % cards.length;
    cardFlipped = false;
    renderCard(currentPage);
    const el = document.getElementById('flashCard');
    if (el) el.focus({ preventScroll: true });
  }

  function shuffleCards() {
    if (!cards || cards.length < 2) return;
    for (let i = cards.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      const tmp = cards[i];
      cards[i] = cards[j];
      cards[j] = tmp;
    }
    cardIndex = 0;
    cardFlipped = false;
    renderCard(currentPage);
  }

  async function renderVideos(page) {
    pageBody.innerHTML = pageHeader(page) + '<p class="loading">' + escapeHtml(t('loading')) + '</p>';

    const file = lang === 'en' ? 'videos.en.json' : 'videos.json';
    let videos = [];

    try {
      const res = await fetch(file, { cache: 'no-store' });
      if (res.ok) {
        const data = await res.json();
        videos = data.videos || [];
      }
    } catch (e) { videos = []; }

    if (!videos.length) {
      pageBody.innerHTML = pageHeader(page) + '<p>' + escapeHtml(t('videosEmpty')) + '</p>';
      return;
    }

    pageBody.innerHTML = pageHeader(page) + '<div class="video-list">' +
      videos.map(function (v) {
        const embed = videoEmbed(v.url);
        return '<article class="video-item">' +
          '<h2>' + escapeHtml(v.title || '') + '</h2>' +
          '<div class="video-frame">' + embed + '</div>' +
          (v.description ? '<p>' + escapeHtml(v.description) + '</p>' : '') +
        '</article>';
      }).join('') + '</div>';
  }

  function videoEmbed(url) {
    if (!url) return '';

    const yt = String(url).match(/(?:youtu\.be\/|youtube\.com\/(?:watch\?v=|embed\/|shorts\/))([\w-]{11})/);
    if (yt) {
      return '<iframe src="https://www.youtube-nocookie.com/embed/' + yt[1] + '" title="" loading="lazy" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowfullscreen></iframe>';
    }

    if (/\.(mp4|webm|ogg)(\?|$)/i.test(url)) {
      return '<video controls preload="metadata" src="' + escapeHtml(url) + '"></video>';
    }

    return '<p class="video-link"><a href="' + escapeHtml(url) + '" target="_blank" rel="noopener">' + escapeHtml(url) + '</a></p>';
  }

  async function renderSources(page) {
    pageBody.innerHTML = pageHeader(page) + '<p class="loading">' + escapeHtml(t('loading')) + '</p>';

    const file = lang === 'en' ? 'sources.en.json' : 'sources.json';
    let sources = [];

    try {
      const res = await fetch(file, { cache: 'no-store' });
      if (res.ok) {
        const data = await res.json();
        sources = data.sources || [];
      }
    } catch (e) { sources = []; }

    if (!sources.length) {
      pageBody.innerHTML = pageHeader(page) + '<p>' + escapeHtml(t('sourcesEmpty')) + '</p>';
      return;
    }

    pageBody.innerHTML = pageHeader(page) + '<ul class="source-list">' +
      sources.map(function (s) {
        const title = s.url
          ? '<a href="' + escapeHtml(s.url) + '" target="_blank" rel="noopener">' + escapeHtml(s.title || s.url) + '</a>'
          : escapeHtml(s.title || '');
        return '<li>' +
          '<strong>' + title + '</strong>' +
          (s.publisher ? '<span class="source-publisher">' + escapeHtml(s.publisher) + '</span>' : '') +
          (s.note ? '<p>' + escapeHtml(s.note) + '</p>' : '') +
        '</li>';
      }).join('') + '</ul>';
  }

  /* ---------- Æfingapróf ---------- */

  const EXAM_STOPWORDS = new Set((
    'og ad er sem til med vid um tha thad hann hun thau theim their theira ekki en svo af fra fyrir eda se vera ' +
    'hefur hafa hafdi tharf skal ma eftir yfir undir milli thvi thess thessu thessum thessa thetta thessari sinn sina ' +
    'sinu sin hver hvad hvernig hvenaer hvers hvar hverju gera gert gerir getur geta kemur koma fer fara var voru mun ' +
    'eg thu alltaf adeins bara mjog mikid eitthvad nokkur nokkrir sumir annad annar onnur hins vegna samkvaemt thegar ' +
    'ef lika heldur fram upp nidur ut inn gegn medan adur sidan nuna sidar fyrr fyrst baedi hvort hvor hvert hverjum ' +
    'hversu nema thessvegna thar hja utan innan ofan nedan mikil mikill mikid sma stor allt oll ollum allra ' +
    'the the and for with that this these those from into onto over under about above below after before between ' +
    'during through while when where which what who whom whose why how your yours you are was were been being has ' +
    'have had does did doing done will would shall should can could may might must not but also than then them they ' +
    'their there here its is am be an of to in on at by as or if so no yes any all some more most such only very ' +
    'just each every other another'
  ).split(' '));

  function shuffleList(list) {
    for (let i = list.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      const tmp = list[i];
      list[i] = list[j];
      list[j] = tmp;
    }
    return list;
  }

  async function buildExamQuestions() {
    let cfg = null;
    try {
      const res = await fetch('exam.json', { cache: 'no-store' });
      if (res.ok) cfg = await res.json();
    } catch (e) { cfg = null; }
    if (!cfg) return [];

    const picked = [];
    for (const group of (cfg.sets || [])) {
      const pool = [];
      for (const id of (group.ids || [])) {
        const file = (lang === 'en' ? 'cards/en/' : 'cards/') + id + '.json';
        try {
          const res = await fetch(file, { cache: 'no-store' });
          if (!res.ok) continue;
          const data = await res.json();
          (data.cards || []).forEach(function (c) {
            pool.push({ q: c.q, a: c.a, image: c.image || null });
          });
        } catch (e) { /* næsta safn */ }
      }
      shuffleList(pool);
      pool.slice(0, group.count || 0).forEach(function (c) { picked.push(c); });
    }

    shuffleList(picked);
    return picked.slice(0, cfg.total || 40);
  }

  async function renderExam(page) {
    if (!exam || exam.pageId !== page.id) {
      pageBody.innerHTML = pageHeader(page) + '<p class="loading">' + escapeHtml(t('loading')) + '</p>';
      const questions = await buildExamQuestions();
      if (!questions.length) {
        pageBody.innerHTML = pageHeader(page) + '<p>' + escapeHtml(t('examNoQuestions')) + '</p>';
        return;
      }
      exam = {
        pageId: page.id,
        questions: questions,
        answers: questions.map(function () { return ''; }),
        index: 0,
        started: false,
        finished: false
      };
    }

    if (exam.finished) renderExamResult(page);
    else if (exam.started) renderExamQuestion(page);
    else renderExamIntro(page);
  }

  function renderExamIntro(page) {
    pageBody.innerHTML = pageHeader(page) +
      '<div class="exam-intro"><p>' + escapeHtml(t('examIntro')) + '</p></div>' +
      '<div class="exam-actions">' +
        '<button type="button" class="cards-btn primary" id="examStart">' + escapeHtml(t('examStart')) + '</button>' +
      '</div>';

    const start = document.getElementById('examStart');
    if (start) start.addEventListener('click', function () {
      exam.started = true;
      exam.index = 0;
      renderExamQuestion(page);
    });
  }

  function renderExamQuestion(page) {
    const total = exam.questions.length;
    const item = exam.questions[exam.index];
    const isLast = exam.index === total - 1;

    const image = item.image
      ? '<figure class="exam-image"><img src="' + escapeHtml(item.image) + '" alt="" loading="lazy"></figure>'
      : '';

    pageBody.innerHTML = pageHeader(page) +
      '<p class="cards-progress">' +
        escapeHtml(t('examProgress').replace('{n}', String(exam.index + 1)).replace('{total}', String(total))) +
      '</p>' +
      '<div class="article-tools"></div>' +
      image +
      '<p class="exam-question">' + escapeHtml(item.q) + '</p>' +
      '<label class="exam-label" for="examAnswer">' + escapeHtml(t('examAnswerLabel')) + '</label>' +
      '<textarea id="examAnswer" class="exam-textarea" rows="4" placeholder="' +
        escapeHtml(t('examAnswerPlaceholder')) + '">' + escapeHtml(exam.answers[exam.index]) + '</textarea>' +
      '<div class="exam-actions">' +
        '<button type="button" class="cards-btn" id="examDictate">' + escapeHtml(t('examDictate')) + '</button>' +
        '<button type="button" class="cards-btn primary" id="examNext">' +
          escapeHtml(isLast ? t('examFinish') : t('examNext')) +
        '</button>' +
      '</div>';

    addReadButton(pageBody, item.q);

    const box = document.getElementById('examAnswer');
    box.addEventListener('input', function () {
      exam.answers[exam.index] = box.value;
    });

    document.getElementById('examDictate').addEventListener('click', function () {
      toggleDictation(box);
    });

    document.getElementById('examNext').addEventListener('click', function () {
      exam.answers[exam.index] = box.value;
      if (isLast) {
        exam.finished = true;
        if (window.ReadAloud) window.ReadAloud.stop();
        renderExamResult(page);
      } else {
        exam.index += 1;
        renderExamQuestion(page);
      }
      const target = document.querySelector('.reader-body');
      if (target) target.scrollIntoView({ block: 'start' });
    });

    box.focus({ preventScroll: true });
  }

  function toggleDictation(box) {
    if (recognition) {
      stopDictation();
      return;
    }

    const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
    const btn = document.getElementById('examDictate');

    if (!SR) {
      if (btn) {
        btn.textContent = t('examDictateUnsupported');
        btn.disabled = true;
      }
      return;
    }

    try {
      recognition = new SR();
      recognition.lang = lang === 'en' ? 'en-US' : 'is-IS';
      recognition.continuous = true;
      recognition.interimResults = false;
      recognition.onresult = function (e) {
        let text = '';
        for (let i = e.resultIndex; i < e.results.length; i++) {
          if (e.results[i].isFinal) text += e.results[i][0].transcript;
        }
        text = text.trim();
        if (!text) return;
        const base = box.value.trim();
        box.value = base ? base + ' ' + text : text;
        box.dispatchEvent(new Event('input'));
      };
      recognition.onerror = function () { stopDictation(); };
      recognition.onend = function () { stopDictation(); };
      recognition.start();
      if (btn) btn.textContent = t('examDictateStop');
    } catch (e) {
      recognition = null;
      if (btn) btn.textContent = t('examDictateUnsupported');
    }
  }

  function stopDictation() {
    if (!recognition) return;
    const active = recognition;
    recognition = null;
    try { active.stop(); } catch (e) { /* hunsa */ }
    const btn = document.getElementById('examDictate');
    if (btn) btn.textContent = t('examDictate');
  }

  function foldText(value) {
    return String(value || '')
      .toLowerCase()
      .replace(/á/g, 'a').replace(/é/g, 'e').replace(/í/g, 'i').replace(/ó/g, 'o')
      .replace(/ú/g, 'u').replace(/ý/g, 'y').replace(/þ/g, 'th').replace(/æ/g, 'ae')
      .replace(/ö/g, 'o').replace(/ð/g, 'd')
      .replace(/[^a-z0-9]+/g, ' ')
      .trim();
  }

  function wordKey(word) {
    return word.length > 4 ? word.slice(0, 4) : word;
  }

  function keyWords(text) {
    const keys = new Set();
    foldText(text).split(' ').forEach(function (word) {
      if (!word) return;
      if (word.length < 3 && !/^[0-9]+$/.test(word)) return;
      if (EXAM_STOPWORDS.has(word)) return;
      keys.add(wordKey(word));
    });
    return keys;
  }

  function keyRatio(expectedText, answerText) {
    const keys = keyWords(expectedText);
    if (!keys.size) return foldText(expectedText) === foldText(answerText) ? 1 : 0;
    const userKeys = keyWords(answerText);
    const digits = foldText(answerText).replace(/ /g, '');
    let matched = 0;
    keys.forEach(function (k) {
      if (userKeys.has(k)) matched += 1;
      else if (/^[0-9]+$/.test(k) && digits.indexOf(k) !== -1) matched += 1;
    });
    return matched / keys.size;
  }

  function gradeExamCard(card, rawAnswer) {
    const answer = String(rawAnswer || '').trim();
    if (!answer) return 'wrong';

    const expected = String(card.a || '');
    const expFold = foldText(expected);
    const answerFold = foldText(answer);
    const tokens = answerFold ? answerFold.split(' ') : [];

    // Spurningar af gerðinni „Rétt eða rangt?“
    if (expFold === 'rett' || expFold === 'rangt' || expFold === 'true' || expFold === 'false') {
      const positive = expFold === 'rett' || expFold === 'true';
      let verdict = null;
      if (tokens.indexOf('rangt') !== -1 || tokens.indexOf('rang') !== -1 ||
          tokens.indexOf('wrong') !== -1 || tokens.indexOf('false') !== -1 || tokens.indexOf('nei') !== -1) {
        verdict = false;
      } else if (tokens.indexOf('rett') !== -1 || tokens.indexOf('right') !== -1 ||
                 tokens.indexOf('true') !== -1 || tokens.indexOf('ja') !== -1) {
        verdict = true;
      }
      if (verdict === null) return 'wrong';
      return verdict === positive ? 'correct' : 'wrong';
    }

    // Krossaspurningar: svarið byrjar á „A)“, „B)“ og svo framvegis
    const choice = expected.match(/^\s*[A-D]\)\s*[\s\S]+$/);
    if (choice) {
      const letter = expected.trim().charAt(0).toLowerCase();
      const option = expected.trim().replace(/^[A-D]\)\s*/, '');
      const picked = answer.match(/^\s*([A-Da-d])\s*[).:\-]/);
      if (picked) return picked[1].toLowerCase() === letter ? 'correct' : 'wrong';
      if (answerFold === letter) return 'correct';
      const ratio = keyRatio(option, answer);
      if (ratio >= 0.5) return 'correct';
      return ratio >= 0.25 ? 'partial' : 'wrong';
    }

    // Umferðarmerki: númer eða heiti merkisins
    if (/^Hvaða umferðarmerki/i.test(card.q || '') || /^Which road sign/i.test(card.q || '')) {
      const parts = expected.match(/^\s*([0-9]+(?:\.[0-9]+)?)\s+([\s\S]+)$/);
      if (parts) {
        const digits = parts[1].replace(/[^0-9]/g, '');
        const answerDigits = answer.replace(/[^0-9]/g, '');
        if (digits && answerDigits.indexOf(digits) !== -1) return 'correct';
        const ratio = keyRatio(parts[2].split('.')[0], answer);
        if (ratio >= 0.5) return 'correct';
        return ratio >= 0.25 ? 'partial' : 'wrong';
      }
    }

    const ratio = keyRatio(expected, answer);
    if (ratio >= 0.5) return 'correct';
    return ratio >= 0.25 ? 'partial' : 'wrong';
  }

  function renderExamResult(page) {
    const total = exam.questions.length;
    let points = 0;
    let correct = 0;

    const rows = exam.questions.map(function (card, i) {
      const status = gradeExamCard(card, exam.answers[i]);
      if (status === 'correct') { points += 1; correct += 1; }
      else if (status === 'partial') { points += 0.5; }
      return { card: card, answer: exam.answers[i], status: status };
    });

    const score = total ? (points / total) * 10 : 0;
    const scoreText = score.toFixed(1).replace('.', lang === 'en' ? '.' : ',');

    pageBody.innerHTML = pageHeader(page) +
      '<div class="exam-result-head">' +
        '<p class="exam-grade">' + escapeHtml(scoreText) + ' <small>' + escapeHtml(t('examOfTen')) + '</small></p>' +
        '<p class="exam-score-line">' +
          escapeHtml(t('examCorrectOf').replace('{correct}', String(correct)).replace('{total}', String(total))) +
        '</p>' +
      '</div>' +
      '<ol class="exam-list">' +
        rows.map(function (row) {
          const badge = row.status === 'correct' ? t('examCorrect')
            : row.status === 'partial' ? t('examPartial') : t('examWrong');
          const answer = String(row.answer || '').trim();
          return '<li class="exam-item ' + row.status + '">' +
            '<span class="exam-badge">' + escapeHtml(badge) + '</span>' +
            '<p class="exam-item-q">' + escapeHtml(row.card.q) + '</p>' +
            '<p class="exam-your"><strong>' + escapeHtml(t('examYourAnswer')) + ':</strong> ' +
              escapeHtml(answer || t('examNoAnswer')) + '</p>' +
            '<p class="exam-model"><strong>' + escapeHtml(t('examModelAnswer')) + ':</strong> ' +
              escapeHtml(row.card.a) + '</p>' +
          '</li>';
        }).join('') +
      '</ol>' +
      '<p class="exam-note">' + escapeHtml(t('examNote')) + '</p>' +
      '<div class="exam-actions">' +
        '<button type="button" class="cards-btn primary" id="examNew">' + escapeHtml(t('examNew')) + '</button>' +
      '</div>';

    const again = document.getElementById('examNew');
    if (again) again.addEventListener('click', function () {
      exam = null;
      renderExam(page);
    });
  }
});
