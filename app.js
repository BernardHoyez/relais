const assistants = [
  {
    name: 'ChatGPT',
    org: 'OpenAI',
    monogram: 'CG',
    tint: '#5fe0b8',
    url: 'https://chatgpt.com/',
    host: 'chatgpt.com',
    blurb: 'Polyvalent pour rédiger, apprendre ou analyser des fichiers.',
    desc: "L'assistant généraliste d'OpenAI. Il couvre la rédaction, l'apprentissage, le code et l'analyse de documents dans une même interface.",
    tags: ['Généraliste', 'Rédaction'],
  },
  {
    name: 'Claude',
    org: 'Anthropic',
    monogram: 'CL',
    tint: '#e99a72',
    url: 'https://claude.ai/',
    host: 'claude.ai',
    blurb: 'Textes longs, nuance et analyse de documents.',
    desc: "L'assistant d'Anthropic, réputé pour la qualité de ses textes longs et l'analyse de documents volumineux.",
    tags: ['Rédaction', 'Analyse'],
  },
  {
    name: 'Gemini',
    org: 'Google',
    monogram: 'GE',
    tint: '#89a8ff',
    url: 'https://gemini.google.com/',
    host: 'gemini.google.com',
    blurb: 'Le multimodal de Google, dans son écosystème.',
    desc: "L'assistant de Google. Il combine texte, images et fonctions multimodales, avec une intégration poussée aux services Google.",
    tags: ['Généraliste', 'Analyse'],
  },
  {
    name: 'Perplexity',
    org: 'Perplexity AI',
    monogram: 'PX',
    tint: '#5ad8e6',
    url: 'https://www.perplexity.ai/',
    host: 'perplexity.ai',
    blurb: 'Des réponses web avec sources citées.',
    desc: 'Un moteur de réponse orienté recherche. Il interroge le web et appuie ses réponses sur des sources consultables.',
    tags: ['Recherche', 'Analyse'],
  },
  {
    name: 'Copilot',
    org: 'Microsoft',
    monogram: 'CP',
    tint: '#9aa8ff',
    url: 'https://copilot.microsoft.com/',
    host: 'copilot.microsoft.com',
    blurb: 'Le web et Microsoft 365, côté Microsoft.',
    desc: "L'assistant de Microsoft, accessible sur le web et intégré aux outils de Microsoft 365.",
    tags: ['Généraliste', 'Recherche'],
  },
  {
    name: 'Grok',
    org: 'xAI',
    monogram: 'GK',
    tint: '#d9d7ce',
    url: 'https://grok.com/',
    host: 'grok.com',
    blurb: "L'assistant de xAI, branché sur X.",
    desc: "L'assistant de xAI, intégré à X et tourné vers l'actualité de la plateforme.",
    tags: ['Généraliste', 'Recherche'],
  },
  {
    name: 'Le Chat',
    org: 'Mistral AI',
    monogram: 'LM',
    tint: '#ffab6b',
    url: 'https://chat.mistral.ai/',
    host: 'chat.mistral.ai',
    blurb: "L'assistant français de Mistral AI.",
    desc: "L'assistant de Mistral AI, éditeur français, pensé pour la productivité et le code.",
    tags: ['Généraliste', 'Code'],
  },
  {
    name: 'DeepSeek',
    org: 'DeepSeek',
    monogram: 'DS',
    tint: '#7d95ff',
    url: 'https://chat.deepseek.com/',
    host: 'chat.deepseek.com',
    blurb: 'Raisonnement et programmation.',
    desc: "L'assistant de DeepSeek, particulièrement à l'aise sur le raisonnement étape par étape et les tâches de programmation.",
    tags: ['Code', 'Analyse'],
  },
  {
    name: 'Poe',
    org: 'Quora',
    monogram: 'PO',
    tint: '#c39bff',
    url: 'https://poe.com/',
    host: 'poe.com',
    blurb: 'Plusieurs modèles dans une même interface.',
    desc: 'Une interface qui réunit de nombreux modèles et assistants, pratique pour comparer les réponses au même endroit.',
    tags: ['Généraliste'],
  },
  {
    name: 'HuggingChat',
    org: 'Hugging Face',
    monogram: 'HC',
    tint: '#ffd166',
    url: 'https://huggingface.co/chat/',
    host: 'huggingface.co/chat',
    blurb: 'Les modèles ouverts de Hugging Face.',
    desc: 'Le chat de Hugging Face, qui donne accès à des modèles ouverts portés par la communauté.',
    tags: ['Généraliste', 'Code'],
  },
  {
    name: 'Qwen',
    org: 'Alibaba',
    monogram: 'QW',
    tint: '#a99cff',
    url: 'https://chat.qwen.ai/',
    host: 'chat.qwen.ai',
    blurb: "La famille de modèles d'Alibaba.",
    desc: "L'assistant d'Alibaba, construit autour de la famille de modèles Qwen.",
    tags: ['Code', 'Généraliste'],
  },
  {
    name: 'Kimi',
    org: 'Moonshot AI',
    monogram: 'KM',
    tint: '#7fe0c6',
    url: 'https://www.kimi.com/',
    host: 'kimi.com',
    blurb: 'Documents longs et recherche.',
    desc: "L'assistant de Moonshot AI, orienté lecture de documents longs et recherche d'informations.",
    tags: ['Recherche', 'Analyse'],
  },
];

const grid = document.getElementById('grid');
const empty = document.getElementById('empty');
const resultsCount = document.getElementById('results-count');
const searchInput = document.getElementById('search');
const filters = document.getElementById('filters');
const randomBtn = document.getElementById('random-btn');
const resetBtn = document.getElementById('reset-btn');
const installBtn = document.getElementById('install-btn');
const offlineBanner = document.getElementById('offline-banner');
const detail = document.getElementById('detail');
const detailKicker = document.getElementById('detail-kicker');
const detailMark = document.getElementById('detail-mark');
const detailName = document.getElementById('detail-name');
const detailOrg = document.getElementById('detail-org');
const detailDesc = document.getElementById('detail-desc');
const detailTags = document.getElementById('detail-tags');
const detailHost = document.getElementById('detail-host');
const detailOpen = document.getElementById('detail-open');
const detailOpenLabel = document.getElementById('detail-open-label');
const detailClose = document.getElementById('detail-close');
const detailDismiss = document.getElementById('detail-dismiss');

const state = {
  query: '',
  filter: 'all',
  visible: [],
};

const byName = new Map(assistants.map((a) => [a.name, a]));

function normalize(value) {
  return value
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '');
}

function indexLabel(index) {
  return String(index + 1).padStart(2, '0');
}

function matches(assistant, needle) {
  if (state.filter !== 'all' && !assistant.tags.includes(state.filter)) return false;
  if (!needle) return true;
  const haystack = normalize(
    [assistant.name, assistant.org, assistant.blurb, assistant.desc, ...assistant.tags].join(' ')
  );
  return haystack.includes(needle);
}

function render() {
  const needle = normalize(state.query.trim());
  state.visible = assistants.filter((a) => matches(a, needle));
  const count = state.visible.length;

  resultsCount.textContent = `${count} assistant${count > 1 ? 's' : ''}`;
  empty.hidden = count !== 0;
  grid.hidden = count === 0;
  randomBtn.disabled = count === 0;

  grid.innerHTML = state.visible
    .map((a) => {
      const index = assistants.indexOf(a);
      const tags = a.tags.map((t) => `<span>${t}</span>`).join('');
      return `
        <article class="card" style="--tint: ${a.tint}">
          <div class="card-inner">
            <div class="card-top">
              <span class="card-index">${indexLabel(index)}</span>
            </div>
            <div class="card-head">
              <span class="mark" aria-hidden="true">${a.monogram}</span>
              <div class="card-heading">
                <span class="card-name">${a.name}</span>
                <span class="card-org">${a.org}</span>
              </div>
            </div>
            <p class="card-tagline">${a.blurb}</p>
            <div class="card-foot">
              <span class="card-tags">${tags}</span>
              <svg class="icon card-ext" aria-hidden="true"><use href="#i-external" /></svg>
            </div>
          </div>
          <button class="card-info" type="button" data-detail="${a.name}" aria-label="Voir la fiche de ${a.name}">
            <svg class="icon" aria-hidden="true"><use href="#i-info" /></svg>
          </button>
          <a class="card-link" href="${a.url}" target="_blank" rel="noopener noreferrer" aria-label="Ouvrir ${a.name} dans un nouvel onglet"></a>
        </article>
      `;
    })
    .join('');
}

function openDetail(assistant) {
  const index = assistants.indexOf(assistant);
  detailKicker.textContent = `Assistant ${indexLabel(index)} / ${String(assistants.length).padStart(2, '0')}`;
  detailMark.textContent = assistant.monogram;
  detailMark.style.setProperty('--tint', assistant.tint);
  detailName.textContent = assistant.name;
  detailOrg.textContent = assistant.org;
  detailDesc.textContent = assistant.desc;
  detailTags.innerHTML = assistant.tags.map((t) => `<span>${t}</span>`).join('');
  detailHost.textContent = assistant.host;
  detailOpen.href = assistant.url;
  detailOpen.setAttribute('aria-label', `Ouvrir ${assistant.name} dans un nouvel onglet`);
  detailOpenLabel.textContent = `Ouvrir ${assistant.name}`;

  if (typeof detail.showModal === 'function') {
    detail.showModal();
  } else {
    detail.setAttribute('open', '');
  }
}

function closeDetail() {
  if (typeof detail.close === 'function' && detail.open) {
    detail.close();
  } else {
    detail.removeAttribute('open');
  }
}

grid.addEventListener('click', (event) => {
  const info = event.target.closest('[data-detail]');
  if (!info) return;
  const assistant = byName.get(info.dataset.detail);
  if (assistant) openDetail(assistant);
});

filters.addEventListener('click', (event) => {
  const chip = event.target.closest('[data-filter]');
  if (!chip) return;
  state.filter = chip.dataset.filter;
  filters.querySelectorAll('[data-filter]').forEach((button) => {
    const active = button === chip;
    button.classList.toggle('is-active', active);
    button.setAttribute('aria-pressed', String(active));
  });
  render();
});

searchInput.addEventListener('input', () => {
  state.query = searchInput.value;
  render();
});

function resetFilters() {
  state.query = '';
  state.filter = 'all';
  searchInput.value = '';
  filters.querySelectorAll('[data-filter]').forEach((button) => {
    const active = button.dataset.filter === 'all';
    button.classList.toggle('is-active', active);
    button.setAttribute('aria-pressed', String(active));
  });
  render();
  searchInput.focus();
}

resetBtn.addEventListener('click', resetFilters);

randomBtn.addEventListener('click', () => {
  if (!state.visible.length) return;
  const pick = state.visible[Math.floor(Math.random() * state.visible.length)];
  openDetail(pick);
});

detailClose.addEventListener('click', closeDetail);
detailDismiss.addEventListener('click', closeDetail);

detail.addEventListener('click', (event) => {
  if (event.target === detail) closeDetail();
});

document.addEventListener('keydown', (event) => {
  const target = event.target;
  const typing =
    target instanceof HTMLElement &&
    (target.matches('input, textarea, select') || target.isContentEditable);

  if (event.key === '/' && !typing && !detail.open) {
    event.preventDefault();
    searchInput.focus();
  }
});

/* Installation */

let deferredPrompt = null;
const standalone = window.matchMedia('(display-mode: standalone)').matches;

if (!standalone) {
  window.addEventListener('beforeinstallprompt', (event) => {
    event.preventDefault();
    deferredPrompt = event;
    installBtn.hidden = false;
  });
}

installBtn.addEventListener('click', async () => {
  if (!deferredPrompt) return;
  deferredPrompt.prompt();
  try {
    await deferredPrompt.userChoice;
  } catch (error) {
    /* L'utilisateur a fermé l'invite. */
  }
  deferredPrompt = null;
  installBtn.hidden = true;
});

window.addEventListener('appinstalled', () => {
  installBtn.hidden = true;
  deferredPrompt = null;
});

/* État réseau */

function updateOnlineStatus() {
  offlineBanner.hidden = navigator.onLine;
}

window.addEventListener('online', updateOnlineStatus);
window.addEventListener('offline', updateOnlineStatus);
updateOnlineStatus();

/* Service worker, avec dégradation silencieuse dans les aperçus sandboxés */

if ('serviceWorker' in navigator && location.protocol.startsWith('http')) {
  window.addEventListener('load', () => {
    navigator.serviceWorker.register('sw.js').catch(() => {});
  });
}

/* Rendu initial */

render();

const params = new URLSearchParams(location.search);
if (params.get('random') === '1' && state.visible.length) {
  const pick = state.visible[Math.floor(Math.random() * state.visible.length)];
  openDetail(pick);
}
