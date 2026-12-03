const promotionImages = {
  'promocao-cimegripe-20-oficial.png': 'assets/oferta-cimegripe-20.png',
  'promocao-lavitan-oficial.png': 'assets/oferta-lavitan-az-mulher.png',
  'promocao-cimegripe-zinco-oficial.png': 'assets/oferta-cimegripe-zinco.png',
  'promocao-bepantriz-oficial.png': 'assets/oferta-bepantriz.png',
  'promocao-ibuprofeno-oficial.png': 'assets/oferta-ibuprofeno.png'
};

const GA_MEASUREMENT_ID = 'G-5CL1LCJ131';
function trackEvent(name, params = {}) {
  window.dataLayer = window.dataLayer || [];
  window.dataLayer.push({ event: name, ...params });
  if (typeof window.gtag === 'function' && !GA_MEASUREMENT_ID.includes('COLOQUE')) window.gtag('event', name, params);
}

document.querySelectorAll('.offer-card img').forEach((image) => {
  const fileName = image.src.split('/').pop();
  if (promotionImages[fileName]) image.src = promotionImages[fileName];
});

document.querySelectorAll('a').forEach((link) => {
  if (link.href.includes('wa.me/?text=')) {
    link.href = link.href.replace('wa.me/?text=', 'wa.me/5588996976687?text=');
  }
  link.addEventListener('click', () => {
    if (link.href.includes('wa.me')) trackEvent('whatsapp_click', { link_url: link.href });
    if (link.href.includes('instagram')) trackEvent('instagram_click', { link_url: link.href });
    if (link.href.includes('google.com/maps') || link.href.includes('g.page')) trackEvent('google_location_click', { link_url: link.href });
    link.classList.add('is-clicked');
    window.setTimeout(() => link.classList.remove('is-clicked'), 300);
  });
});

document.querySelectorAll('.promotions .offer-card').forEach((card) => {
  const title = card.querySelector('h3')?.textContent.trim() || 'oferta';
  const price = card.querySelector('strong')?.textContent.trim() || '';
  const share = document.createElement('button');
  share.type = 'button';
  share.className = 'share-offer';
  share.textContent = 'Compartilhar';
  share.addEventListener('click', async () => {
    const productMessage = `Ol%C3%A1!%20Vim%20pela%20promo%C3%A7%C3%A3o%20compartilhada%20de%20${encodeURIComponent(title)}%20e%20quero%20fazer%20meu%20pedido.`;
    const orderLink = `https://wa.me/5588996976687?text=${productMessage}`;
    const text = `Olha essa promoção da Farmácia Mais Vida: ${title} por ${price}.\n\nFaça seu pedido clicando aqui: ${orderLink}`;
    trackEvent('promotion_share', { product_name: title, product_price: price });
    const image = card.querySelector('img');
    if (navigator.share) {
      try {
        const imageResponse = await fetch(image.currentSrc || image.src);
        const blob = await imageResponse.blob();
        const file = new File([blob], `${title.toLowerCase().replace(/[^a-z0-9]+/gi, '-')}.png`, { type: blob.type || 'image/png' });
        if (navigator.canShare && navigator.canShare({ files: [file] })) {
          await navigator.share({ title: 'Promoção Farmácia Mais Vida', text, files: [file] });
        } else {
          await navigator.share({ title: 'Promoção Farmácia Mais Vida', text, url: orderLink });
        }
      } catch (_) {}
    } else {
      window.open(`https://wa.me/?text=${encodeURIComponent(text)}`, '_blank', 'noopener');
    }
  });
  card.querySelector('.offer-copy')?.appendChild(share);
});

document.querySelectorAll('.promotions .offer-copy a').forEach((link) => {
  const card = link.closest('.offer-card');
  const product = card?.querySelector('h3')?.textContent.trim() || 'oferta';
  const price = card?.querySelector('strong')?.textContent.trim() || '';
  const imageUrl = new URL(card?.querySelector('img')?.getAttribute('src') || '', window.location.href).href;
  link.href = `https://wa.me/5588996976687?text=${encodeURIComponent(`Olá! Tenho interesse na promoção de ${product} por ${price}. Confira a imagem: ${imageUrl}`)}`;
  link.addEventListener('click', () => {
    trackEvent('promotion_interest', { product_name: card?.querySelector('h3')?.textContent.trim() || 'oferta' });
  });
});
trackEvent('site_visit', { page_title: document.title });
