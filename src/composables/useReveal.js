import { onMounted, onUnmounted } from 'vue';

export function useReveal() {
  let io = null;
  onMounted(() => {
    const alvos = document.querySelectorAll('.rev');
    if (!('IntersectionObserver' in window)) {
      alvos.forEach(el => el.classList.add('vis'));
      return;
    }
    io = new IntersectionObserver(entradas => {
      entradas.forEach(e => {
        if (e.isIntersecting) { e.target.classList.add('vis'); io.unobserve(e.target); }
      });
    }, { rootMargin: '0px 0px -8% 0px', threshold: 0.08 });
    alvos.forEach(el => io.observe(el));
  });
  onUnmounted(() => io && io.disconnect());
}
