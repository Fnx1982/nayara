// Idioma, menu e formulário de contato.
const WHATSAPP = 'https://wa.me/17329008293';
const $ = id => document.getElementById(id);
let lang = 'pt';
try { if (localStorage.getItem('nayara-language') === 'en') lang = 'en'; } catch {}
const t = key => dict[lang][key];

function setLanguage(next) {
  lang = next;
  document.documentElement.lang = lang === 'pt' ? 'pt-BR' : 'en';
  document.querySelectorAll('[data-t]').forEach(el => { el.textContent = t(el.dataset.t); });
  // Só recebe textos fixos do arquivo textos.js, nunca dados digitados.
  document.querySelectorAll('[data-html]').forEach(el => { el.innerHTML = t(el.dataset.html); });
  document.querySelectorAll('[data-ph]').forEach(el => { el.placeholder = t(el.dataset.ph); });
  document.querySelectorAll('[data-lang]').forEach(el => { el.hidden = el.dataset.lang !== lang; });
  if ($('heroImage')) $('heroImage').alt = t('imageAlt');
  for (const id of ['pt', 'en']) {
    $(id).classList.toggle('active', lang === id);
    $(id).setAttribute('aria-pressed', String(lang === id));
  }
  try { localStorage.setItem('nayara-language', lang); } catch {}
  if ($('preview')?.classList.contains('show')) prepareMessage();
  document.dispatchEvent(new Event('idioma'));
}

$('pt').addEventListener('click', () => setLanguage('pt'));
$('en').addEventListener('click', () => setLanguage('en'));
$('menu').addEventListener('click', () => {
  const open = $('navlinks').classList.toggle('open');
  $('menu').setAttribute('aria-expanded', String(open));
});
$('navlinks').querySelectorAll('a').forEach(a => a.addEventListener('click', () => {
  $('navlinks').classList.remove('open');
  $('menu').setAttribute('aria-expanded', 'false');
}));

function prepareMessage() {
  const name = $('name').value.trim(), goal = t($('goal').value), msg = $('message').value.trim();
  const message = (lang === 'pt'
    ? `Olá, Nayara! Meu nome é ${name}. Tenho interesse em: ${goal}.`
    : `Hi, Nayara! My name is ${name}. I am interested in: ${goal}.`) + (msg ? '\n\n' + msg : '');
  $('sendWhatsApp').href = WHATSAPP + '?text=' + encodeURIComponent(message);
  $('preview').textContent = message;
  $('preview').classList.add('show');
  $('copy').hidden = false;
  $('status').textContent = t('ready');
}

if ($('contactForm')) {
  $('contactForm').addEventListener('submit', e => { e.preventDefault(); prepareMessage(); $('preview').focus(); });
  $('contactForm').addEventListener('input', () => { if ($('preview').classList.contains('show')) prepareMessage(); });
  $('copy').addEventListener('click', async () => {
    try {
      await navigator.clipboard.writeText($('preview').textContent);
      $('status').textContent = t('copied');
    } catch {
      const range = document.createRange();
      range.selectNodeContents($('preview'));
      const selection = window.getSelection();
      selection.removeAllRanges();
      selection.addRange(range);
      $('status').textContent = t('copyFailed');
    }
  });
}

$('year').textContent = new Date().getFullYear();
setLanguage(lang);
