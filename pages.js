(() => {
    const nav = document.querySelector('.nav'), oldLink = nav.querySelector('a[href="#footer"]'), menu = document.createElement('div');
    menu.className = 'pages-menu'; menu.innerHTML = '<button type="button" class="pages-toggle" aria-expanded="false" aria-controls="pages-dropdown">DISCOVER XOCOLI</button><div class="pages-dropdown" id="pages-dropdown"><a href="#about">About</a><a href="#contact">Contact</a><a href="#faqs">FAQs</a></div>'; oldLink.replaceWith(menu);
    const toggle = menu.querySelector('.pages-toggle'); const closeMenu = () => { menu.classList.remove('is-open'); toggle.setAttribute('aria-expanded', 'false'); };
    toggle.addEventListener('click', () => { const open = menu.classList.toggle('is-open'); toggle.setAttribute('aria-expanded', String(open)); }); document.addEventListener('click', e => { if (!menu.contains(e.target)) closeMenu(); }); document.addEventListener('keydown', e => { if (e.key === 'Escape' && menu.classList.contains('is-open')) { closeMenu(); toggle.focus(); } }); menu.querySelectorAll('a').forEach(a => a.addEventListener('click', () => { closeMenu(); nav.classList.remove('open'); }));
    const main = document.querySelector('main'), home = [...main.children], view = document.createElement('div'); view.className = 'page-view';
    view.innerHTML = `<section id="about" class="inner-page" aria-labelledby="about-title" hidden><h1 id="about-title" class="inner-page-title">About</h1><div class="page-content story"><article class="story-row"><div><h2>Our Story</h2><p class="page-kicker">THE WORLD OF CHOCOLATE</p><p>This is a space for the story of Xocoli. The brand history and values can be added here.</p><p class="page-note">Example content to be updated.</p></div><img src="assets/fotos-xocoli/web/Dfz9AgTGb9_.jpg" alt="Assortment of Xocoli chocolates on a linen cloth" loading="lazy"></article><article class="story-row"><img class="xocoli-team-photo" src="assets/fotos-xocoli/web/DfH9hlaidsr.jpg" alt="Three members of the Xocoli team in the workshop" loading="lazy"><div><h2>Who We Are</h2><p class="page-kicker">A LOVE FOR CHOCOLATE</p><p>Discover a world of chocolate, flavors and moments to share.</p><p class="page-note">Example content to be updated.</p></div></article></div></section><section id="contact" class="inner-page contact-three" aria-labelledby="contact-title" hidden><h1 id="contact-title" class="inner-page-title">Contact</h1>
<div class="page-content contact-wrap">
<div class="contact-split">
<div class="contact-info">
<h2>Contact us</h2>
<p>Ask us about chocolates, gifts and custom orders for your events.</p>
<dl class="contact-details">
<div class="contact-detail"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M20 10c0 5-8 11-8 11S4 15 4 10a8 8 0 1 1 16 0Z"/><circle cx="12" cy="10" r="2.5"/></svg><div><dt>Locations</dt><dd class="contact-branch" id="zona-10"><strong id="zona-10-label">Zona 10</strong><a class="branch-address" href="https://www.google.com/maps/dir/?api=1&amp;destination=Xocoli+6+Avenida+9-19+Zona+10+Ciudad+de+Guatemala&amp;destination_place_id=ChIJCar2asmjiYURcakBvJPyD54&amp;dir_action=navigate">6.ª avenida 9-19, zona 10, Ciudad de Guatemala.</a><span class="branch-directions"><a href="https://www.waze.com/ul?preview_venue_id=176619666.1766131124.1362053&amp;navigate=yes&amp;utm_source=xocoli-website" aria-describedby="zona-10-label">Waze</a><a href="https://www.google.com/maps/dir/?api=1&amp;destination=Xocoli+6+Avenida+9-19+Zona+10+Ciudad+de+Guatemala&amp;destination_place_id=ChIJCar2asmjiYURcakBvJPyD54&amp;dir_action=navigate" aria-describedby="zona-10-label">Google Maps</a></span></dd><dd class="contact-branch" id="zona-14"><strong id="zona-14-label">Plaza Las Conchas · Zona 14</strong><a class="branch-address" href="https://www.google.com/maps/dir/?api=1&amp;destination=Xocoli+Plaza+Las+Conchas+10+Avenida+11-35+local+6+Zona+14+Ciudad+de+Guatemala&amp;destination_place_id=ChIJtT0U9LijiYUR0sAyxI-FsA8&amp;dir_action=navigate">10.ª avenida 11-35, local 6, zona 14, Ciudad de Guatemala.</a><span class="branch-directions"><a href="https://www.waze.com/ul?preview_venue_id=176619666.1766131122.1070239&amp;navigate=yes&amp;utm_source=xocoli-website" aria-describedby="zona-14-label">Waze</a><a href="https://www.google.com/maps/dir/?api=1&amp;destination=Xocoli+Plaza+Las+Conchas+10+Avenida+11-35+local+6+Zona+14+Ciudad+de+Guatemala&amp;destination_place_id=ChIJtT0U9LijiYUR0sAyxI-FsA8&amp;dir_action=navigate" aria-describedby="zona-14-label">Google Maps</a></span><small>Branch status to be confirmed.</small></dd></div></div>
<div class="contact-detail"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 3h4l2 5-3 2a14 14 0 0 0 6 6l2-3 5 2v4c0 1-1 2-2 2C11 21 3 13 3 5c0-1 1-2 2-2Z"/></svg><div><dt>Phone and WhatsApp</dt><dd><a href="tel:+50223623251">+502 2362-3251</a> · <a href="https://wa.me/50246805018" target="_blank" rel="noopener noreferrer">WhatsApp +502 4680-5018</a></dd></div></div>
<div class="contact-detail"><svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/></svg><div><dt>Opening hours · Zona 10</dt><dd><span>Monday to Saturday, 8:30 a.m. to 6:30 p.m.</span><span>Sunday: closed.</span><small>Hours listed by Optioon; confirm before visiting.</small></dd></div></div>
<div class="contact-detail"><svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="5" width="18" height="14" rx="1"/><path d="m3 7 9 6 9-6"/></svg><div><dt>Email</dt><dd><span>Official email to be confirmed.</span><a href="https://www.instagram.com/xocolichocolates/" target="_blank" rel="noopener noreferrer">@xocolichocolates</a></dd></div></div>
</dl></div>
<figure class="contact-map"><iframe title="Map of Xocoli in Zona 10" src="https://www.google.com/maps?q=6a%20Avenida%209-19%20Zona%2010%20Ciudad%20de%20Guatemala&amp;z=17&amp;output=embed" loading="lazy" referrerpolicy="no-referrer"></iframe><figcaption><a href="https://www.google.com/maps/search/?api=1&amp;query=Xocoli%206a%20Avenida%209-19%20Zona%2010%20Ciudad%20de%20Guatemala" target="_blank" rel="noopener noreferrer">Open Zona 10 in Google Maps</a></figcaption></figure>
</div>
<section class="contact-message" aria-labelledby="contact-message-title"><h2 id="contact-message-title" class="centered">Send us a message</h2><p class="centered page-note">WhatsApp opens with your message ready to send.</p>
<form class="contact-form" method="post"><div class="form-row"><label>Name<input name="name" placeholder="Your name…" required autocomplete="name" maxlength="120"></label><label>Email (optional)<input name="email" placeholder="Your email…" type="email" autocomplete="email" maxlength="254"></label></div><label>Message<textarea name="message" placeholder="Your message…" rows="6" required maxlength="2000"></textarea></label><button type="submit" class="btn dark">OPEN WHATSAPP</button><p class="form-status" role="status" hidden>Enter your name and a message to continue.</p></form></section>
</div></section><section id="faqs" class="inner-page" aria-labelledby="faqs-title" hidden><div class="page-content faq-content"><p class="page-kicker centered">ASK US ANYTHING</p><h1 id="faqs-title" class="faq-page-heading centered">Frequently Asked Questions</h1><p class="centered page-note">Example content — policies to be confirmed.</p><div class="faq-list"><details><summary>How long does delivery take?</summary><p>Delivery times and coverage will be confirmed before launch.</p></details><details><summary>How much does delivery cost?</summary><p>Delivery costs will be confirmed before launch.</p></details><details><summary>How can I track my order?</summary><p>Order tracking information will be added here.</p></details><details><summary>Can I collect my order?</summary><p>Collection options will be confirmed before launch.</p></details><details><summary>What is the return policy?</summary><p>Return and refund conditions will be added here.</p></details><details><summary>What payment methods are accepted?</summary><p>Payment options will be confirmed before launch.</p></details><details><summary>Where can I find ingredient information?</summary><p>Ingredient and allergen details will be provided with each product.</p></details><details><summary>How can I contact you?</summary><p>Visit the contact page for information as it becomes available.</p><a href="#contact">Contact</a></details></div></div></section>`;
    const voices = document.querySelector('#about-voices');
    if (voices) view.querySelector('#about').append(voices.content.cloneNode(true));
    view.insertAdjacentHTML('beforeend', `<section id="privacidad" class="inner-page legal-page" aria-labelledby="privacidad-title" hidden><div class="page-content legal-content"><h1 id="privacidad-title">Privacy policy</h1><p class="page-note">Draft for Xocoli’s review before publication.</p><h2>What this preview collects</h2><p>This website preview has no checkout or account registration. The website does not store your contact form entries. Opening WhatsApp passes your name, message and email (if provided) to WhatsApp to prepare your message. You decide whether to send it to Xocoli. Your language preference is saved in your browser.</p><h2>Messages and external services</h2><p>The embedded map is provided by Google. When you open WhatsApp, Instagram, Google Maps or Waze, those services apply their own privacy policies. The WhatsApp button prepares a message; you decide whether to send it. If you do, Xocoli receives the message and the contact details shown by WhatsApp.</p><h2>Privacy inquiries</h2><p>For questions about messages you shared with Xocoli, contact the shop through WhatsApp. Do not send passwords or full card details.</p><a href="https://wa.me/50246805018" rel="noopener noreferrer">WhatsApp +502 4680-5018</a></div></section><section id="terminos" class="inner-page legal-page" aria-labelledby="terminos-title" hidden><div class="page-content legal-content"><h1 id="terminos-title">Terms and conditions</h1><p class="page-note">Draft for Xocoli’s review before publication.</p><h2>Product inquiries and orders</h2><p>The preview is not an online store. The WhatsApp button opens a conversation, not a payment or confirmed order. Sample products are for design review and do not represent current stock.</p><h2>Before confirming a purchase</h2><p>Confirm availability, total price in quetzales, payment method, delivery or pickup, and any extra costs directly with Xocoli. If you have allergies or dietary restrictions, ask about ingredients and cross-contact before ordering.</p><h2>Changes, returns and complaints</h2><p>Ask Xocoli which conditions apply before confirming an order. This preview does not set deadlines, cancellation fees or refund restrictions, and does not limit applicable consumer rights.</p></div></section>`);
    const footer = document.querySelector('#footer');
    const footerMessage = view.querySelector('#contact .contact-message');
    footerMessage.id = 'mandanos-un-mensaje';
    footerMessage.classList.add('footer-contact-message');
    footerMessage.querySelector('.contact-form').addEventListener('submit', e => {
        e.preventDefault();
        const form = e.currentTarget;
        const fields = new FormData(form);
        const name = String(fields.get('name') || '').trim();
        const email = String(fields.get('email') || '').trim();
        const message = String(fields.get('message') || '').trim();
        form.querySelector('.form-status').hidden = Boolean(name && message);
        if (!name || !message) {
            form.elements.namedItem(name ? 'message' : 'name').focus();
            return;
        }
        const english = document.documentElement.lang.toLowerCase().startsWith('en');
        const lines = [english ? 'Hi, Xocoli!' : '¡Hola, Xocoli!', '', message, '',
            (english ? 'Name: ' : 'Nombre: ') + name];
        if (email) lines.push((english ? 'Email: ' : 'Correo: ') + email);
        const url = new URL(view.querySelector('#contact a[href^="https://wa.me/"]').href);
        url.searchParams.set('text', lines.join('\n'));
        window.location.assign(url.href);
    });
    footer.insertBefore(footerMessage, footer.querySelector(':scope > p'));
    main.append(view);
    const pages = [...view.children];
    let wasPage = false;
    function renderPage() {
        const page = pages.find(item => '#' + item.id === location.hash);
        home.forEach(item => { item.hidden = !!page; });
        pages.forEach(item => { item.hidden = item !== page; });
        footerMessage.hidden = !!page;
        if (page) window.scrollTo({ top: 0, behavior: 'instant' });
        else if (wasPage) requestAnimationFrame(() => document.getElementById(location.hash.slice(1) || 'top')?.scrollIntoView());
        wasPage = !!page;
    }
    window.addEventListener('hashchange', renderPage); renderPage();
    })();
