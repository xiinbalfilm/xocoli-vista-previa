// Brand intro: a document-load effect, not a section transition.
{
  const curtain = document.querySelector('.brand-curtain');
  const navigation = performance.getEntriesByType('navigation')[0];
  const motion = matchMedia('(prefers-reduced-motion: reduce)');
  if (curtain && !motion.matches && navigation?.type !== 'back_forward') {
    const stop = () => {
      curtain.hidden = true;
      window.removeEventListener('scroll', stop);
      window.removeEventListener('keydown', stop);
      window.removeEventListener('pointerdown', stop);
      window.removeEventListener('pagehide', stop);
    };
    curtain.hidden = false;
    curtain.addEventListener('animationend', (event) => {
      if (event.target === curtain && event.animationName === 'xocoli-curtain-exit') stop();
    });
    window.addEventListener('scroll', stop, {passive:true});
    window.addEventListener('keydown', stop);
    window.addEventListener('pointerdown', stop, {passive:true});
    window.addEventListener('pagehide', stop, {once:true});
    setTimeout(stop, 2750);
  }
}
const products=[
  [
    "Red gift bonbon",
    "red-gift"
  ],
  [
    "Faceted ivory bonbon",
    "ivory-gem"
  ],
  [
    "Red star bonbon",
    "red-star"
  ],
  [
    "Bonbon with white rings",
    "white-circles"
  ],
  [
    "Green ornament bonbon",
    "green-ornament"
  ],
  [
    "Snowman bonbon",
    "snowman"
  ],
  [
    "Copper cube bonbon",
    "copper-cube"
  ],
  [
    "Fluted silver bonbon",
    "silver-ridges"
  ],
  [
    "Embossed chocolate cube",
    "embossed-cube"
  ],
  [
    "Striped red bonbon",
    "red-stripes"
  ],
  [
    "Golden pearl bonbon",
    "gold-pearl"
  ],
  [
    "Ivory gift bonbon",
    "ivory-gift"
  ]
];
const arrivals=[
  ['Rose-shaped bonbon','rosa'],
  ['Swirl bonbon','espiral'],
  ['Green bonbon','verde'],
  ['Golden flower bonbon','flor']
];
const cardProducts=[...products,...arrivals];
const esc=value=>String(value).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;').replaceAll("'",'&#39;');
const normalizeSearch=s=>s.normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase();
const productImage=p=>'assets/fotos-xocoli/web/'+(arrivals.includes(p)?'bombones-novedades-hd.svg#':'bombones-mas-vendidos-hd.svg#')+p[1];
const $=s=>document.querySelector(s), $$=s=>[...document.querySelectorAll(s)];
function xocoliOrderLink(name, example=false, lang=document.documentElement.lang){
  const product=name.trim();
  const message=lang==='en'
    ? (example ? `Hi Xocoli. I saw “${product}” in the website preview. Do you have anything similar in your current catalog?` : `Hi Xocoli. I’m interested in “${product}”. Could you confirm the price and availability?`)
    : (example ? `Hola, Xocoli. Vi «${product}» en la demo. ¿Tienen algo parecido en su catálogo actual?` : `Hola, Xocoli. Me interesa «${product}». ¿Me confirman el precio y la disponibilidad?`);
  return 'https://wa.me/50246805018?text='+encodeURIComponent(message);
}
window.syncXocoliOrderLinks=()=>{
  $$('a[data-order]').forEach(a=>{
    const block=a.closest('.slide-copy,.collection,.cinnamon,.product,.modal-content');
    const namedProduct=a.dataset.orderName;
    const name=namedProduct
      ? (document.documentElement.lang==='es' ? (window.chokoladeTranslate?.(namedProduct) ?? namedProduct) : namedProduct)
      : block?.querySelector('h1,h2,h3')?.textContent;
    if(name?.trim()) a.href=xocoliOrderLink(name,a.hasAttribute('data-order-example'));
  });
};

const card=(p,i)=>`<article class="product"><div class="product-image"><img src="${esc(productImage(p))}" alt="${esc(p[0])}" loading="lazy"><div class="actions"><a data-order data-order-example href="${esc(xocoliOrderLink(p[0],true))}" target="_blank" rel="noopener noreferrer" aria-label="Ask about this example on WhatsApp"><svg class="ui-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 8h14l1 13H4L5 8z"/><path d="M9 8V6a3 3 0 0 1 6 0v2"/></svg></a><button data-action="quick" data-index="${i}" aria-label="Quick view ${esc(p[0])}"><svg class="ui-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="10.5" cy="10.5" r="6.5"/><path d="m15.5 15.5 5 5"/></svg></button><button data-action="wish" data-index="${i}" aria-label="Add ${esc(p[0])} to wishlist"><svg class="ui-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20.8 8.6c0 4-4.1 7.2-8.8 11-4.7-3.8-8.8-7-8.8-11a4.7 4.7 0 0 1 8.8-2.1 4.7 4.7 0 0 1 8.8 2.1z"/></svg></button></div></div><h3>${esc(p[0])}</h3><div class="price">Example product</div></article>`;
$('.small-grid').innerHTML=arrivals.map((p,i)=>card(p,products.length+i)).join(''); $('.best-grid').innerHTML=products.map(card).join('');
// Miniaturas de publicaciones reales seleccionadas para la vista local.
const instagramPosts = ['DhItQQlo0x1', 'DhA-4aohsbW', 'DgdXNhFvN-z', 'DgSolS6hPEP', 'DgQRhFOBcE3', 'DgLb5B9hkVp', 'DgEJluShw8W', 'Dfz9AgTGb9_', 'DfZ_GirnOLA'];
$('.social').innerHTML=instagramPosts.map(id=>`<a href="https://www.instagram.com/xocolichocolates/p/${esc(id)}/" target="_blank" rel="noopener noreferrer" aria-label="View the original Xocoli Instagram post"><img loading="lazy" decoding="async" src="assets/xocoli-instagram/${esc(id)}.jpg" alt=""><span class="social-icon" aria-hidden="true"><svg viewBox="0 0 24 24" width="32" height="32" fill="none" stroke="currentColor" stroke-width="1.75" focusable="false"><rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.8" r="1" fill="currentColor" stroke="none"/></svg></span></a>`).join('');
const hero=$('.hero'), slides=[
['NEW','Christmas gift boxes','cajas-navidad.png','Two Xocoli wooden boxes with Christmas designs','Our wooden boxes with exclusive Christmas designs are now available.'],
['TRENDING','Box of 12 chocolates','DgEJluShw8W.jpg','Open Xocoli box with assorted chocolates','Inside, 12 artisan chocolates to enjoy.'],
['DISCOVER NEW FLAVORS','Assorted chocolates','Dfz9AgTGb9_.jpg','Assortment of Xocoli chocolates on a linen cloth','Chocolates in different flavors, colors and fillings so you can find your favorites.'],
['MADE FOR GIFTING','Chocolate gifts','DgSolS6hPEP.jpg','Xocoli gift box with chocolates','At Xocoli, we have Christmas boxes of artisan chocolates and home delivery so you can plan ahead.']
]; let current=0, timer;
function showSlide(n){
  current=(n+slides.length)%slides.length;
  const [label,heading,photo,alt,caption]=slides[current];
  const title=$('.slide-copy h1'),image=$('.hero-product'),src='assets/fotos-xocoli/web/'+photo;
  hero.classList.remove('enter');
  hero.classList.toggle('holiday-hero',current===0);
  if(image.getAttribute('src')!==src){$('.slide-copy .eyebrow').textContent=label;title.textContent=heading;$('.hero-caption').textContent=caption;image.src=src;image.alt=alt;}
  $$('.dots button').forEach((b,i)=>{b.classList.toggle('active',i===current);b.setAttribute('aria-pressed',i===current)});
  window.syncXocoliOrderLinks();void hero.offsetWidth;hero.classList.add('enter');
}
function startSlides(){clearInterval(timer);if(!matchMedia('(prefers-reduced-motion: reduce)').matches)timer=setInterval(()=>showSlide(current+1),6500)}
$$('.dots button').forEach((b,i)=>b.addEventListener('click',()=>{showSlide(i);startSlides()}));hero.addEventListener('mouseenter',()=>clearInterval(timer));hero.addEventListener('mouseleave',startSlides);showSlide(0);startSlides();
const overlay=$('.overlay'),content=$('.modal-content'),toast=$('.toast');let cart=[],wishes=new Set(),toastTimer;
function notify(message){toast.textContent=message;toast.classList.add('show');clearTimeout(toastTimer);toastTimer=setTimeout(()=>toast.classList.remove('show'),2500)}
function openModal(html){content.innerHTML=html;overlay.hidden=false;document.body.style.overflow='hidden';$('.close').focus()}function closeModal(){overlay.hidden=true;document.body.style.overflow=''}
$('.close').addEventListener('click',closeModal);overlay.addEventListener('click',e=>{if(e.target===overlay)closeModal()});document.addEventListener('keydown',e=>{if(e.key==='Escape')closeModal()});
document.addEventListener('click',e=>{const b=e.target.closest('[data-action]');if(!b)return;const i=Number(b.dataset.index),p=cardProducts[i];if(!p)return;if(b.dataset.action==='wish'){wishes.has(i)?wishes.delete(i):wishes.add(i);notify(p[0]+(wishes.has(i)?' added to wishlist':' removed from wishlist'))}if(b.dataset.action==='quick')openModal(`<img src="${esc(productImage(p))}" alt="${esc(p[0])}"><h2>${esc(p[0])}</h2><p>Example product</p><a class="btn dark" data-order data-order-example href="${esc(xocoliOrderLink(p[0],true))}" target="_blank" rel="noopener noreferrer">Ask on WhatsApp</a>`)});
$('.cart-open').addEventListener('click',()=>openModal('<h2>Shopping cart</h2><p>Demo preview only — no checkout.</p>'+(cart.length?cart.map(i=>`<p>${esc(products[i][0])} — $${esc(products[i][2])}.00</p>`).join(''):'<p>Your cart is empty.</p>')));$('.wish-open').addEventListener('click',()=>openModal('<h2>Wishlist</h2>'+(wishes.size?[...wishes].map(i=>`<p>${esc(cardProducts[i][0])}</p>`).join(''):'<p>Your wishlist is empty.</p>')));
$('.search-open').addEventListener('click',()=>{openModal('<h2>Search</h2><input id="product-search" class="search-input" placeholder="Search products" aria-label="Search products"><div class="search-results"></div>');const input=$('.search-input');input.focus();input.addEventListener('input',()=>{$('.search-results').innerHTML=cardProducts.filter(p=>normalizeSearch(p[0]+' '+(window.chokoladeTranslate?.(p[0])??'')).includes(normalizeSearch(input.value))).map(p=>`<p><span>${esc(p[0])}</span> · <span>Example product</span></p>`).join('')})});
$('.account-open').addEventListener('click',()=>openModal('<h2>Account</h2><p>This is a local design preview. Account services are not connected.</p>'));const menuButton=$('.mobile-menu'),nav=$('.nav');function setMenu(open){nav.classList.toggle('open',open);menuButton.setAttribute('aria-expanded',String(open))}menuButton.addEventListener('click',()=>setMenu(!nav.classList.contains('open')));$$('.nav a').forEach(a=>a.addEventListener('click',()=>setMenu(false)));
const topButton=$('.back-top');window.addEventListener('scroll',()=>topButton.classList.toggle('visible',scrollY>400));topButton.addEventListener('click',()=>scrollTo({top:0,behavior:'smooth'}));

const actionIcons={add:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M5 8h14l1 13H4L5 8zm4 0V6a3 3 0 0 1 6 0v2"/></svg>',quick:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><circle cx="10" cy="10" r="6"/><path d="m15 15 5 5"/></svg>',wish:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M12 20S3 14.5 3 8.5C3 3.5 9 2 12 6c3-4 9-2.5 9 2.5C21 14.5 12 20 12 20z"/></svg>'};
$$('.actions button').forEach(button=>button.innerHTML=actionIcons[button.dataset.action]);
if('IntersectionObserver' in window && !matchMedia('(prefers-reduced-motion: reduce)').matches){const items=$$('.collections, .arrivals .section-title, .small-grid, .cinnamon > div, .best .section-title, .best-grid .product, .social a');const observer=new IntersectionObserver(entries=>{entries.forEach(entry=>{if(entry.isIntersecting){entry.target.classList.add('in-view');observer.unobserve(entry.target)}})},{threshold:0.08});items.forEach((el,i)=>{el.classList.add('reveal');el.style.setProperty('--delay',(i%4)*70+'ms');observer.observe(el)})}
// Visual-only examples of the reference popups; no email or purchase data is sent.
document.body.insertAdjacentHTML('beforeend', `<dialog class="signup-demo" aria-labelledby="signup-title" aria-describedby="signup-description"><div class="signup-inner"><button class="signup-close" type="button" aria-label="Close newsletter">×</button><p class="signup-kicker">SIGNUP FOR EMAILS</p><h2 class="signup-title" id="signup-title">GET 20% DISCOUNT SHIPPED<br>TO YOUR INBOX</h2><p class="signup-copy">Let's Subscribe to our newsletter and we will ship 20% discount code today</p><form class="signup-form"><input id="signup-email" type="email" aria-label="Email address" placeholder="Enter your email..." disabled><button type="submit" disabled>SUBSCRIBE</button></form><p class="signup-note" id="signup-description">Demo only — no offer or subscription is active.</p><button class="signup-dismiss" type="button">No, Thanks.</button></div></dialog>`);
const signupDemo = document.querySelector('.signup-demo');
signupDemo.querySelectorAll('.signup-close, .signup-dismiss').forEach(button => button.addEventListener('click', () => signupDemo.close()));
signupDemo.addEventListener('click', event => { if (event.target === signupDemo) signupDemo.close(); });
signupDemo.querySelector('form').addEventListener('submit', event => { event.preventDefault(); signupDemo.querySelector('.signup-note').textContent = 'Demo only — no subscription was sent.'; event.currentTarget.reset(); });
setTimeout(() => { if (overlay.hidden && !signupDemo.open) signupDemo.showModal(); }, 4000);

