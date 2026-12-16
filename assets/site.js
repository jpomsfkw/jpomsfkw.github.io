// JS dùng chung: menu điện thoại, bóng thanh điều hướng, đánh dấu mục đang xem, hiệu ứng hiện dần
(() => {
  const nav = document.querySelector('.nav');
  const btn = document.querySelector('.menu-btn');

  // Menu trên điện thoại
  if (btn) {
    btn.addEventListener('click', () => {
      const open = nav.classList.toggle('open');
      btn.setAttribute('aria-expanded', open);
    });
    nav.querySelectorAll('.nav-links a').forEach(a => a.addEventListener('click', () => {
      nav.classList.remove('open');
      btn.setAttribute('aria-expanded', false);
    }));
  }

  // Bóng đổ khi cuộn
  const onScroll = () => nav && nav.classList.toggle('scrolled', scrollY > 8);
  addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  // Hiện dần khi vào màn hình
  const rv = document.querySelectorAll('.rv');
  if ('IntersectionObserver' in window) {
    const io = new IntersectionObserver(es => es.forEach(e => {
      if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); }
    }), { threshold: .12, rootMargin: '0px 0px -40px 0px' });
    rv.forEach(el => io.observe(el));
  } else rv.forEach(el => el.classList.add('in'));

  // Đánh dấu link đang xem (navbar trang chủ, mục lục trang dự án)
  const links = [...document.querySelectorAll('[data-spy] a[href*="#"]')];
  const targets = links.map(a => document.getElementById(a.hash.slice(1))).filter(Boolean);
  if (targets.length) {
    const spy = () => {
      const y = innerHeight * .35;
      let cur = null;
      targets.forEach(t => { if (t.getBoundingClientRect().top <= y) cur = t.id; });
      links.forEach(a => a.classList.toggle('active', a.hash.slice(1) === cur));
    };
    addEventListener('scroll', spy, { passive: true });
    spy();
  }

  // Năm ở chân trang
  document.querySelectorAll('[data-year]').forEach(el => el.textContent = new Date().getFullYear());

  // In trang: hiện toàn bộ nội dung
  addEventListener('beforeprint', () => rv.forEach(el => el.classList.add('in')));

  // Lightbox xem ảnh lớn
  const shots = [...document.querySelectorAll('.shot .ph img, .cs-cover img')];
  if (shots.length) {
    const lb = document.createElement('div');
    lb.className = 'lb';
    lb.setAttribute('role', 'dialog');
    lb.setAttribute('aria-modal', 'true');
    lb.innerHTML = '<div class="lb-box"><button class="lb-close" aria-label="Đóng ảnh">&times;</button><img alt=""><div class="lb-cap"></div></div>';
    document.body.appendChild(lb);
    const lbImg = lb.querySelector('img');
    const lbCap = lb.querySelector('.lb-cap');
    const closeLb = () => lb.classList.remove('open');
    lb.addEventListener('click', e => { if (e.target === lb || e.target.classList.contains('lb-close')) closeLb(); });
    addEventListener('keydown', e => { if (e.key === 'Escape') closeLb(); });
    shots.forEach(img => {
      const wrap = img.closest('.ph');
      const mark = () => { if (img.complete && img.naturalWidth > 0 && wrap) wrap.classList.add('has-img'); };
      img.addEventListener('load', mark);
      mark();
      if (wrap) wrap.addEventListener('click', () => {
        if (!wrap.classList.contains('has-img')) return;
        lbImg.src = img.src;
        lbImg.alt = img.alt;
        lbCap.textContent = img.alt || '';
        lb.classList.add('open');
      });
    });
  }
})();
