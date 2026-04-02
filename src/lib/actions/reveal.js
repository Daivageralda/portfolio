/**
 * Svelte action to reveal elements on scroll using IntersectionObserver
 * @param {HTMLElement} node 
 * @param {{ delay?: number, y?: number, threshold?: number }} options 
 */
export function reveal(node, { delay = 0, y = 24, threshold = 0.1 } = {}) {
  node.style.opacity = '0';
  node.style.transform = `translateY(${y}px)`;
  node.style.transition = `opacity 0.6s ease-out ${delay}ms, transform 0.6s ease-out ${delay}ms`;

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          node.style.opacity = '1';
          node.style.transform = 'translateY(0)';
          observer.unobserve(node);
        }
      });
    },
    { threshold }
  );

  observer.observe(node);

  return {
    destroy() {
      observer.disconnect();
    }
  };
}
