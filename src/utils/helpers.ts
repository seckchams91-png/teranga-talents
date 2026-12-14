/**
 * Initialise l'observateur d'intersection pour les animations de reveal
 */
export function initRevealObserver(): () => void {
  if (typeof window === 'undefined' || !('IntersectionObserver' in window)) {
    return () => {};
  }

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
        }
      });
    },
    { threshold: 0.1 }
  );

  document.querySelectorAll('.reveal').forEach((el) => observer.observe(el));

  return () => observer.disconnect();
}

/**
 * Génère un slug lisible pour un talent ou une opportunité
 */
export function generateSlug(id: number, titleOrName: string): string {
  const clean = titleOrName
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/(^-|-$)/g, '');
  return `${id}-${clean}`;
}

export function extractIdFromSlug(slug: string | undefined): number | null {
  if (!slug) return null;
  const match = slug.match(/^(\d+)/);
  return match ? parseInt(match[1], 10) : null;
}
