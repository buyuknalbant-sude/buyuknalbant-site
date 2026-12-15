{
  // Mobil menü
  const ac = document.getElementById('menuAc');
  const menu = document.getElementById('menu');
  if (ac && menu) {
    ac.addEventListener('click', () => {
      const acik = menu.classList.toggle('acik');
      ac.setAttribute('aria-expanded', acik ? 'true' : 'false');
    });
    menu.addEventListener('click', e => { if (e.target.closest('a')) { menu.classList.remove('acik'); ac.setAttribute('aria-expanded', 'false'); } });
  }

  // Yıl
  const yil = document.getElementById('yil');
  if (yil) yil.textContent = new Date().getFullYear();

  // Fotoğraf büyütme
  const dlg = document.getElementById('buyut');
  if (dlg && dlg.showModal) {
    const im = dlg.querySelector('img');
    document.addEventListener('click', e => {
      const b = e.target.closest('[data-buyuk]');
      if (!b) return;
      im.src = b.dataset.buyuk;
      im.alt = b.querySelector('img')?.alt || '';
      dlg.showModal();
    });
    dlg.querySelector('.kapat').addEventListener('click', () => dlg.close());
    dlg.addEventListener('click', e => { if (e.target === dlg) dlg.close(); });
  }

  // Galeri filtresi
  const filtre = document.querySelector('.filtre');
  if (filtre) {
    filtre.addEventListener('click', e => {
      const b = e.target.closest('button');
      if (!b) return;
      filtre.querySelectorAll('button').forEach(x => x.setAttribute('aria-pressed', x === b ? 'true' : 'false'));
      const f = b.dataset.f;
      document.querySelectorAll('#galeri [data-tur]').forEach(x => { x.hidden = !(f === 'hepsi' || x.dataset.tur === f); });
    });
  }

  // Harita: ziyaretçi isteyince yüklenir (gizlilik ve hız için)
  const hb = document.getElementById('haritaYukle');
  const hr = document.getElementById('harita');
  if (hb && hr) {
    hb.addEventListener('click', () => {
      const f = document.createElement('iframe');
      f.src = hr.dataset.src;
      f.title = 'Büyüknalbant Halı konumu';
      f.loading = 'lazy';
      f.referrerPolicy = 'no-referrer-when-downgrade';
      hr.appendChild(f);
      hb.disabled = true;
    });
  }

  // Teklif formu → WhatsApp mesajı
  const form = document.getElementById('teklifForm');
  if (form) {
    form.addEventListener('submit', e => {
      e.preventDefault();
      const v = n => (form.elements[n]?.value || '').trim();
      const satirlar = [
        'Merhaba, teklif almak istiyorum.',
        v('ad') && 'Ad: ' + v('ad'),
        v('yer') && 'Cami / şehir: ' + v('yer'),
        'Hizmet: ' + v('hizmet'),
        v('alan') && 'Yaklaşık alan: ' + v('alan') + ' m²',
        v('not') && 'Not: ' + v('not')
      ].filter(Boolean);
      const url = 'https://wa.me/905334696937?text=' + encodeURIComponent(satirlar.join('\n'));
      const a = document.createElement('a');
      a.href = url; a.target = '_blank'; a.rel = 'noopener';
      document.body.appendChild(a); a.click(); a.remove();
    });
  }
}
