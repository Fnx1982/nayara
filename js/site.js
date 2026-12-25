// Idioma, menu e formulário de contato.
const WHATSAPP = 'https://wa.me/17329008293';
const EMAIL = 'nayarahomesorlando@gmail.com';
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
  if ($('status')) $('status').textContent = '';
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

function buildMessage() {
  const value = id => $(id).value.trim();
  const goal = t($('goal').value), pt = lang === 'pt';
  const contact = [
    value('email') && `${pt ? 'E-mail' : 'Email'}: ${value('email')}`,
    value('phone') && `WhatsApp: ${value('phone')}`,
  ].filter(Boolean).join('\n');
  return [
    pt ? `Olá, Nayara! Meu nome é ${value('name')}. Tenho interesse em: ${goal}.`
       : `Hi, Nayara! My name is ${value('name')}. I am interested in: ${goal}.`,
    value('message'),
    contact,
  ].filter(Boolean).join('\n\n');
}

if ($('contactForm')) {
  $('name').addEventListener('input', () => $('name').setCustomValidity(''));
  $('contactForm').addEventListener('submit', e => {
    e.preventDefault();
    // "required" aceita só espaços; aqui não.
    if (!$('name').value.trim()) {
      $('name').setCustomValidity(t('nameMissing'));
      $('name').reportValidity();
      return;
    }
    const text = encodeURIComponent(buildMessage().replace(/\r?\n/g, '\r\n'));
    if (e.submitter?.value === 'email') {
      const subject = encodeURIComponent(`${lang === 'pt' ? 'Contato pelo site' : 'Website inquiry'}: ${$('name').value.trim()}`);
      location.href = `mailto:${EMAIL}?subject=${subject}&body=${text}`;
      $('status').textContent = t('openedEmail');
    } else {
      window.open(`${WHATSAPP}?text=${text}`, '_blank', 'noopener,noreferrer');
      $('status').textContent = t('openedWhats');
    }
  });
}

$('year').textContent = new Date().getFullYear();
setLanguage(lang);
