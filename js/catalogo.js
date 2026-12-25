// Mostra os imóveis cadastrados em imoveis.js. Não precisa mexer aqui para adicionar casas.
const CATEGORIES = { venda: 'buy', aluguel: 'rent', investimento: 'invest' };
// Se imoveis.js tiver erro de digitação, a lista fica vazia e o resto do site continua funcionando.
const listings = (Array.isArray(window.IMOVEIS) ? window.IMOVEIS : []).filter(x => x && x.publicado !== false);
const isNumber = v => typeof v === 'number' && Number.isFinite(v);
const normalize = v => String(v ?? '').normalize('NFD').toLowerCase().replace(/[^a-z0-9]/g, '');
const categoriesOf = x => [].concat(x.categoria).map(c => CATEGORIES[normalize(c)]);
const photosOf = x => [].concat(x.fotos ?? []).filter(Boolean).map(f => 'fotos/' + encodeURIComponent(f));
const textOf = (x, field) => (lang === 'en' && x[field + '_en']) || x[field] || '';

for (const x of listings) {
  if (!x.id || categoriesOf(x).includes(undefined)) console.warn('imoveis.js: confira o id e a categoria de', x);
}

function create(tag, text, cls) {
  const node = document.createElement(tag);
  if (text !== undefined) node.textContent = text;
  if (cls) node.className = cls;
  return node;
}
function photo(src, alt, cls) {
  const img = create('img', undefined, cls);
  img.alt = alt;
  img.src = src;
  return img;
}
function priceOf(x) {
  if (!isNumber(x.preco)) return t('onRequest');
  const value = new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD', maximumFractionDigits: 0 }).format(x.preco);
  return value + (categoriesOf(x)[0] === 'rent' ? t('perMonth') : '');
}
function specsOf(x) {
  return [
    isNumber(x.quartos) && `${x.quartos} ${t(x.quartos === 1 ? 'bed' : 'beds')}`,
    isNumber(x.banheiros) && `${x.banheiros} ${t(x.banheiros === 1 ? 'bath' : 'baths')}`,
    isNumber(x.area_sqft) && `${x.area_sqft.toLocaleString('en-US')} sqft`,
  ].filter(Boolean).join(' · ');
}

/* ---- Página inicial ---- */
let category = 'buy';

function renderCatalog() {
  document.querySelectorAll('[data-tab]').forEach(b => {
    const on = b.dataset.tab === category;
    b.classList.toggle('active', on);
    b.setAttribute('aria-pressed', String(on));
  });
  const region = normalize($('regionSelect').value);
  const matches = listings.filter(x => categoriesOf(x).includes(category) && (!region || normalize(x.cidade) === region));
  $('catalogHeading').textContent = t(category + 'Heading');
  $('catalogText').textContent = t(matches.length ? 'hasListings' : region ? 'noRegion' : 'noListings');
  $('listingGrid').replaceChildren(...matches.map(listingCard));
}
function listingCard(x) {
  const card = create('article', undefined, 'listing-card'), title = textOf(x, 'titulo');
  const placeholder = () => create('div', undefined, 'listing-placeholder');
  const [cover] = photosOf(x);
  if (cover) {
    const img = photo(cover, title);
    img.addEventListener('error', () => img.replaceWith(placeholder()));
    card.append(img);
  } else card.append(placeholder());
  const body = create('div', undefined, 'listing-card-body');
  body.append(create('p', x.cidade, 'listing-meta'), create('h3', title), create('p', priceOf(x), 'listing-price'));
  if (specsOf(x)) body.append(create('p', specsOf(x), 'listing-meta'));
  const link = create('a', t('viewHome'), 'btn outline');
  link.href = 'imovel.html?id=' + encodeURIComponent(x.id);
  body.append(link);
  card.append(body);
  return card;
}
function showCatalog() { $('catalogo').scrollIntoView({ behavior: 'smooth', block: 'center' }); }

if ($('listingGrid')) {
  document.querySelectorAll('[data-category]').forEach(b => b.addEventListener('click', () => { category = b.dataset.category; renderCatalog(); showCatalog(); }));
  document.querySelectorAll('[data-tab]').forEach(b => b.addEventListener('click', () => { category = b.dataset.tab; renderCatalog(); }));
  document.querySelectorAll('[data-region]').forEach(b => b.addEventListener('click', () => { $('regionSelect').value = b.dataset.region; renderCatalog(); showCatalog(); }));
  $('regionSelect').addEventListener('change', renderCatalog);
  $('interest').addEventListener('click', () => {
    $('goal').value = category;
    $('contato').scrollIntoView({ behavior: 'smooth' });
    $('name').focus({ preventScroll: true });
  });
  document.addEventListener('idioma', renderCatalog);
  renderCatalog();
}

/* ---- Página de cada imóvel (imovel.html?id=...) ---- */
function renderProperty() {
  const box = $('property'), id = new URLSearchParams(location.search).get('id');
  const x = listings.find(item => String(item.id) === id);
  if (!x) {
    const missing = create('div', undefined, 'legal');
    missing.append(create('h1', t('notFound')), create('p', t('notFoundText')));
    box.replaceChildren(missing);
    return;
  }
  const title = textOf(x, 'titulo'), photos = photosOf(x);
  document.title = title + ' | Nayara Homes Orlando';

  const gallery = create('div');
  if (photos.length) {
    const main = photo(photos[0], title, 'property-main');
    gallery.append(main);
    if (photos.length > 1) {
      const thumbs = create('div', undefined, 'thumbs');
      photos.forEach((src, i) => {
        const b = create('button');
        b.type = 'button';
        b.setAttribute('aria-label', `${t('photo')} ${i + 1}`);
        b.setAttribute('aria-pressed', String(i === 0));
        b.append(photo(src, ''));
        b.addEventListener('click', () => {
          main.src = src;
          thumbs.querySelectorAll('button').forEach(o => o.setAttribute('aria-pressed', String(o === b)));
        });
        thumbs.append(b);
      });
      gallery.append(thumbs);
    }
  } else gallery.append(create('div', undefined, 'listing-placeholder'));

  const info = create('div');
  info.append(create('span', x.cidade, 'overline'), create('h1', title), create('p', priceOf(x), 'listing-price'), create('p', specsOf(x), 'property-specs'));
  if (textOf(x, 'descricao')) info.append(create('p', textOf(x, 'descricao'), 'property-text'));
  const message = (lang === 'pt' ? 'Olá, Nayara! Tenho interesse neste imóvel: ' : 'Hi, Nayara! I am interested in this property: ') + `${title} (${x.cidade})\n${location.href}`;
  const link = create('a', t('askHome'), 'btn');
  link.href = WHATSAPP + '?text=' + encodeURIComponent(message);
  link.target = '_blank';
  link.rel = 'noopener noreferrer';
  info.append(link, create('p', 'Nayara Silva · MS Land & Building LLC', 'affiliations'));

  const layout = create('article', undefined, 'property');
  layout.append(gallery, info);
  box.replaceChildren(layout);
}
if ($('property')) {
  document.addEventListener('idioma', renderProperty);
  renderProperty();
}
