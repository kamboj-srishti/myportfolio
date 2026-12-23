/**
 * Smoothly scrolls to a section by DOM id without mutating the URL hash.
 */
export function scrollToSection(id) {
  const element = document.getElementById(id);
  if (element) {
    element.scrollIntoView({ behavior: 'smooth' });
  }
}
