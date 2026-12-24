// Giao diện sáng tối. Mặc định theo máy, và nhớ lựa chọn của người xem.
// File này chạy trước khi trang hiện ra để không bị nháy màu.
(() => {
  const root = document.documentElement;
  const system = matchMedia('(prefers-color-scheme: dark)');
  let saved = null;
  try {
    saved = localStorage.getItem('theme');
  } catch {}

  const apply = (theme) => (root.dataset.theme = theme);
  apply(saved || (system.matches ? 'dark' : 'light'));
  root.classList.add('js');

  system.addEventListener('change', () => {
    if (!saved) apply(system.matches ? 'dark' : 'light');
  });

  document.addEventListener('click', (event) => {
    const button = event.target.closest('.theme');
    if (!button) return;

    saved = root.dataset.theme === 'dark' ? 'light' : 'dark';
    try {
      localStorage.setItem('theme', saved);
    } catch {}

    const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (still || !document.startViewTransition) return apply(saved);

    // Màu mới loang ra thành hình tròn từ chính nút vừa bấm.
    const box = button.getBoundingClientRect();
    const x = box.left + box.width / 2;
    const y = box.top + box.height / 2;
    const radius = Math.hypot(Math.max(x, innerWidth - x), Math.max(y, innerHeight - y));
    document
      .startViewTransition(() => apply(saved))
      .ready.then(() =>
        root.animate(
          { clipPath: [`circle(0 at ${x}px ${y}px)`, `circle(${radius}px at ${x}px ${y}px)`] },
          { duration: 450, easing: 'ease-in-out', pseudoElement: '::view-transition-new(root)' },
        ),
      )
      .catch(() => {});
  });
})();
