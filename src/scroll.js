// Shared smooth-scroll handle (Lenis instance is registered in App.jsx).
let lenis = null;
export const setLenis = (l) => (lenis = l);
export const getLenis = () => lenis;

export function scrollToId(id) {
  const el = document.getElementById(id);
  if (!el) return;
  if (lenis) lenis.scrollTo(el, { offset: id === 'home' ? 0 : -72, duration: 1.4 });
  else el.scrollIntoView({ behavior: 'smooth' });
  history.replaceState(null, '', `#${id}`);
}
