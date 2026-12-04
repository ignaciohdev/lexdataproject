/**
 * Revelado elegante de textos al hacer scroll.
 * Marca los elementos de texto con `.reveal` y los muestra (fade + desplazamiento suave)
 * cuando entran en el viewport. Mejora progresiva: sin JS el contenido queda visible.
 */
// Cajas/tarjetas: se animan completas, junto con el texto que contienen.
const BOX_SELECTOR = [
	'main .dossier',
	'main .indicator',
	'main .table-wrap',
	'main .team-feature__photo',
	'main .about-photo',
	'main .pillar',
	'main .step',
	'main .simulator__controls',
	'main .simulator__result',
	'main .tier',
	'main .mv-card',
	'main .values-band',
	'main .value-item',
	'main .privacy-rail__panel',
	'main .legal-article',
	'main .arsopb-info',
	'main .arsopb-form-wrap',
	'main .arsopb-sla',
	'main .arsopb-right-item'
].join(',');

const SELECTOR = [
	'main .section__title',
	'main .section__lede',
	'main .hero__jurisdiction',
	'main .hero__title',
	'main .hero__lede',
	'main .hero__actions',
	'main .hero__motto',
	'main h1',
	'main h2',
	'main h3',
	'main article > p',
	'main section p',
	'main section li'
].join(',');

export function initReveal(): () => void {
	if (typeof window === 'undefined') return () => {};
	if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return () => {};

	const seen = new Set<Element>();
	const nodes = Array.from(
		document.querySelectorAll<HTMLElement>(`${BOX_SELECTOR},${SELECTOR}`)
	).filter(
		// textos sueltos dentro de formularios/simulador no se animan por separado
		// (las cajas sí, y llevan su texto adentro)
		(el) =>
			el.matches(BOX_SELECTOR) ||
			!el.closest('form, .simulator, .dossier__panel, [role="tabpanel"]')
	);

	const observer = new IntersectionObserver(
		(entries) => {
			for (const entry of entries) {
				if (entry.isIntersecting) {
					entry.target.classList.add('is-visible');
					observer.unobserve(entry.target);
				}
			}
		},
		{ threshold: 0.12, rootMargin: '0px 0px -8% 0px' }
	);

	for (const el of nodes) {
		if (seen.has(el) || el.parentElement?.closest('.reveal')) continue;
		seen.add(el);
		// escalonado entre hermanos (máx. 4 pasos)
		const siblings = el.parentElement ? Array.from(el.parentElement.children) : [];
		const idx = Math.min(siblings.indexOf(el), 4);
		el.style.setProperty('--reveal-delay', `${idx * 90}ms`);
		if (el.matches(BOX_SELECTOR)) el.dataset.revealBox = '';
		el.classList.add('reveal');
		observer.observe(el);
	}

	return () => observer.disconnect();
}
