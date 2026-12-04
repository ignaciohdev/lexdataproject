<script lang="ts">
	import '@fontsource/newsreader/latin-600.css';
	import '@fontsource/newsreader/latin-ext-600.css';
	import '@fontsource/plus-jakarta-sans/latin-400.css';
	import '@fontsource/plus-jakarta-sans/latin-ext-400.css';
	import '@fontsource/plus-jakarta-sans/latin-600.css';
	import '@fontsource/plus-jakarta-sans/latin-ext-600.css';
	import '@fontsource/jetbrains-mono/latin-400.css';
	import '../app.css';
	import { asset, resolve } from '$app/paths';
	import {
		BRAND_ARSOPB_EMAIL,
		BRAND_CONTACT_EMAIL,
		BRAND_MOTTO,
		BRAND_NAME,
		BRAND_SUBTITLE,
		BRAND_TAGLINE,
		BRAND_TEAM_LINE
	} from '../lib/brand';
	import { Menu, ShieldCheck, X } from 'lucide-svelte';
	import type { LayoutProps } from './$types';
	import { onMount } from 'svelte';
	import { afterNavigate } from '$app/navigation';
	import { initReveal } from '../lib/reveal';

	let { children }: LayoutProps = $props();

	let menuOpen = $state(false);

	let cleanupReveal: (() => void) | undefined;
	function setupReveal() {
		cleanupReveal?.();
		requestAnimationFrame(() => (cleanupReveal = initReveal()));
	}
	onMount(() => () => cleanupReveal?.());
	afterNavigate(setupReveal);

	const homeUrl = resolve('/');
	const navItems = [
		{ label: 'El Riesgo Real', href: `${homeUrl}#el-riesgo-real` },
		{ label: 'Qué Auditamos', href: `${homeUrl}#que-auditamos` },
		{ label: 'Metodología', href: `${homeUrl}#metodologia` },
		{ label: 'Servicios', href: `${homeUrl}#servicios` },
		{ label: 'Quiénes Somos', href: `${homeUrl}#quienes-somos` },
		{ label: 'Verificar Sello', href: `${homeUrl}#verificar-sello` }
	];
</script>

<svelte:head>
	<link rel="icon" type="image/svg+xml" href={asset('favicon.svg')} />
	<link rel="icon" type="image/png" sizes="192x192" href={asset('favicon.png')} />
	<link rel="apple-touch-icon" href={asset('apple-touch-icon.png')} />
</svelte:head>

<a class="skip" href="#contenido-principal">Ir al contenido principal</a>

<header class="site-header">
	<div class="container site-header__inner">
		<a class="site-brand" href={homeUrl} aria-label={`${BRAND_NAME} inicio`}>
			<img
				class="brand-logo"
				src={asset('images/lexcompliance-logo-light.png')}
				width="835"
				height="210"
				alt={BRAND_NAME}
			/>
			<span class="brand-divider" aria-hidden="true">|</span>
			<span class="brand-scope">{BRAND_SUBTITLE}</span>
		</a>

		<nav class="site-nav" aria-label="Navegación principal">
			<ul class="site-nav__list">
				{#each navItems as item}
					<li>
						<a class="site-nav__link" href={item.href}>{item.label}</a>
					</li>
				{/each}
			</ul>
			<div class="site-nav__actions">
				<a class="btn btn--outline" href={`${homeUrl}#evaluacion`}>Solicitar Evaluación</a>
			</div>
		</nav>

		<button
			type="button"
			class="menu-toggle"
			aria-expanded={menuOpen}
			aria-controls="navegacion-movil"
			aria-label={menuOpen ? 'Cerrar menú de navegación' : 'Abrir menú de navegación'}
			onclick={() => (menuOpen = !menuOpen)}
		>
			{#if menuOpen}
				<X size={20} strokeWidth={1.5} aria-hidden="true" />
			{:else}
				<Menu size={20} strokeWidth={1.5} aria-hidden="true" />
			{/if}
		</button>
	</div>
</header>

{#if menuOpen}
	<div class="mobile-drawer" id="navegacion-movil">
		<div class="container">
			<ul class="mobile-drawer__list">
				{#each navItems as item}
					<li>
						<a
							class="mobile-drawer__link"
							href={item.href}
							onclick={() => (menuOpen = false)}
						>
							{item.label}
						</a>
					</li>
				{/each}
			</ul>
			<div class="mobile-drawer__actions">
				<a class="btn btn--outline" href={`${homeUrl}#evaluacion`} onclick={() => (menuOpen = false)}>
					Solicitar Evaluación
				</a>
			</div>
		</div>
	</div>
{/if}

<main id="contenido-principal">
	{@render children()}
</main>

<footer class="site-footer">
	<div class="container site-footer__grid">
		<div class="site-footer__brand">
			<a class="site-footer__wordmark" href={homeUrl} aria-label={`${BRAND_NAME} inicio`}>
				<img
					class="site-footer__logo"
					src={asset('images/lexcompliance-logo-dark.png')}
					width="835"
					height="210"
					alt={BRAND_NAME}
				/>
			</a>
			<p class="site-footer__motto">{BRAND_MOTTO}</p>
			<p class="site-footer__desc">{BRAND_TAGLINE}</p>
			<p class="site-footer__roles">{BRAND_TEAM_LINE}</p>
		</div>

		<nav class="site-footer__nav" aria-label="Navegación del pie de página">
			<div class="site-footer__col">
				<h2 class="site-footer__heading">Auditoría</h2>
				<ul>
					<li><a href={`${homeUrl}#el-riesgo-real`}>El Riesgo Real</a></li>
					<li><a href={`${homeUrl}#que-auditamos`}>Qué Auditamos</a></li>
					<li><a href={`${homeUrl}#metodologia`}>Metodología</a></li>
					<li><a href={`${homeUrl}#simulador`}>Simulador de Riesgo</a></li>
					<li><a href={`${homeUrl}#servicios`}>Servicios</a></li>
					<li><a href={`${homeUrl}#quienes-somos`}>Quiénes Somos</a></li>
				</ul>
			</div>

			<div class="site-footer__col">
				<h2 class="site-footer__heading">Gobernanza y Legal</h2>
				<ul>
					<li><a href={`${homeUrl}#verificar-sello`}>Verificar Sello QR</a></li>
					<li><a href={resolve('/privacidad')}>Política de Privacidad</a></li>
					<li><a href={resolve('/derechos-arsopb')}>Portal Derechos ARSOPB</a></li>
					<li><a href={`${homeUrl}#evaluacion`}>Solicitar Evaluación</a></li>
				</ul>
			</div>

			<div class="site-footer__col">
				<h2 class="site-footer__heading">Canales Institucionales</h2>
				<dl class="site-footer__channels">
					<div>
						<dt>Evaluaciones y propuestas</dt>
						<dd class="mono-value">{BRAND_CONTACT_EMAIL}</dd>
					</div>
					<div>
						<dt>Canal de derechos ARSOPB</dt>
						<dd class="mono-value">{BRAND_ARSOPB_EMAIL}</dd>
					</div>
					<div>
						<dt>Jurisdicción</dt>
						<dd>Santiago, República de Chile</dd>
					</div>
				</dl>
			</div>
		</nav>
	</div>

	<div class="container site-footer__bottom">
		<span class="site-footer__seal">
			<ShieldCheck size={15} strokeWidth={1.5} aria-hidden="true" />
			<span>{BRAND_NAME} · Auditoría Técnica y Legal, Ley N° 21.719</span>
		</span>
		<span class="site-footer__credits" data-credits="true">
			Fotografías: <a href="https://commons.wikimedia.org/wiki/File:CM_Deep_Ellum_12122018-28_(1).jpg">Thecommondesk</a> (CC BY-SA 4.0, Wikimedia Commons)
		</span>
	</div>
</footer>
