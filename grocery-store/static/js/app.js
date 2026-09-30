// Add-to-cart without page reload (falls back to normal form post if JS fails).
document.querySelectorAll('form.add-to-cart').forEach((form) => {
  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    try {
      const res = await fetch(form.action, {
        method: 'POST',
        body: new FormData(form),
        headers: { 'X-Requested-With': 'XMLHttpRequest' },
      });
      if (!res.ok) throw new Error();
      const data = await res.json();
      document.getElementById('cart-count').textContent = data.count;
      const toast = document.getElementById('toast');
      toast.textContent = `Added ${data.name} to cart`;
      toast.classList.remove('hidden');
      setTimeout(() => toast.classList.add('hidden'), 1800);
    } catch (_) {
      form.submit();
    }
  });
});
