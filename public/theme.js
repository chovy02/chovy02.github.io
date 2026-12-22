// Nút đổi sáng tối. Mặc định theo máy, và nhớ lựa chọn của người xem.
(() => {
  const root = document.documentElement;
  try {
    root.style.colorScheme = localStorage.getItem('theme') || '';
  } catch {}

  document.addEventListener('click', (event) => {
    if (!event.target.closest('.theme')) return;
    const current =
      root.style.colorScheme ||
      (matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light');
    const next = current === 'dark' ? 'light' : 'dark';
    root.style.colorScheme = next;
    try {
      localStorage.setItem('theme', next);
    } catch {}
  });
})();
