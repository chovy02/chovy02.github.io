// Các khối hiện ra khi cuộn tới. Kiểu chuyển động nằm trong style.css, mục "Hiện dần khi cuộn".
const reveal = new IntersectionObserver(
  (entries) => {
    for (const { isIntersecting, target } of entries) {
      if (!isIntersecting) continue;
      target.classList.add('shown');
      reveal.unobserve(target);
    }
  },
  { threshold: 0.15, rootMargin: '0px 0px -6% 0px' },
);
document.querySelectorAll('.box, .step, .panel').forEach((el) => reveal.observe(el));

// Gạch chân mục đang xem trên menu (chỉ có ở trang chính).
const links = new Map(
  [...document.querySelectorAll('.site-header a[href^="#"]')].map((a) => [a.hash.slice(1), a]),
);
const spy = new IntersectionObserver(
  (entries) => {
    for (const { isIntersecting, target } of entries) {
      const link = links.get(target.id);
      if (isIntersecting) link.setAttribute('aria-current', 'true');
      else link.removeAttribute('aria-current');
    }
  },
  { rootMargin: '-40% 0px -59% 0px' },
);
for (const id of links.keys()) {
  const section = document.getElementById(id);
  if (section) spy.observe(section);
}
