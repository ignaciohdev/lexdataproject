<script lang="ts">
	import '../app.css';
	import { asset, resolve } from '$app/paths';
	import {
		BRAND_ARSOPB_EMAIL,
		BRAND_CONTACT_EMAIL,
		BRAND_DPO_OFFICE,
		BRAND_NAME,
		BRAND_SUBTITLE
	} from '../lib/brand';
	import { Lock, Menu, ShieldCheck, X } from 'lucide-svelte';
	import type { LayoutProps } from './$types';

	let { children }: LayoutProps = $props();

	let menuOpen = $state(false);
	let portalDialog: HTMLDialogElement | undefined = $state();
	let portalRut = $state('');
	let portalEmail = $state('');
	let portalMessage = $state('');
	let portalError = $state(false);

	const homeUrl = resolve('/');
	const navItems = [
		{ label: 'Marco Regulatorio', href: `${homeUrl}#marco-regulatorio` },
		{ label: 'Arquitectura de Servicio', href: `${homeUrl}#arquitectura` },
		{ label: 'Modelos de Cobertura', href: `${homeUrl}#cobertura` },
		{ label: 'Verificar Sello', href: `${homeUrl}#verificar-sello` }
	];

	function openPortal() {
		menuOpen = false;
		portalMessage = '';
		portalError = false;
		portalDialog?.showModal();
	}

	function closePortal() {
		portalDialog?.close();
	}

	function handlePortalSubmit(event: SubmitEvent) {
		event.preventDefault();
		const rutClean = portalRut.trim();
		const emailClean = portalEmail.trim();
		if (!rutClean || !/^\d{1,2}\.?\d{3}\.?\d{3}-[\dkK]$/.test(rutClean)) {
			portalError = true;
			portalMessage = 'Ingrese un RUT corporativo válido con guion y dígito verificador (ejemplo: 76.543.210-K).';
			return;
		}
		if (!emailClean || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(emailClean)) {
			portalError = true;
			portalMessage = 'Ingrese un correo corporativo válido para validar la sesión.';
			return;
		}
		portalError = false;
		portalMessage = 'No se ha enviado ninguna credencial: el entorno de autenticación federada aún no está conectado a un endpoint de identidad.';
	}
</script>

<svelte:head>
	<link rel="icon" href={asset('favicon.png')} />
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
				<button type="button" class="btn btn--quiet" onclick={openPortal}>
					<Lock size={15} strokeWidth={1.5} aria-hidden="true" />
					<span>Portal Clientes</span>
				</button>
				<a class="btn btn--outline" href={`${homeUrl}#evaluacion`}>Solicitar Evaluación Ejecutiva</a>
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
				<button type="button" class="btn btn--quiet" onclick={openPortal}>
					<Lock size={15} strokeWidth={1.5} aria-hidden="true" />
					<span>Portal Clientes</span>
				</button>
				<a class="btn btn--outline" href={`${homeUrl}#evaluacion`} onclick={() => (menuOpen = false)}>
					Solicitar Evaluación Ejecutiva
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
			<p class="site-footer__desc">
				Firma chilena especializada en gobierno de datos, evidencia probatoria criptográfica y cumplimiento continuo de la Ley N° 21.719.
			</p>
			<p class="site-footer__roles">
				Operado por Equipo Jurídico, {BRAND_DPO_OFFICE} e Ingeniería de Datos.
			</p>
		</div>

		<nav class="site-footer__nav" aria-label="Navegación del pie de página">
			<div class="site-footer__col">
				<h2 class="site-footer__heading">Arquitectura</h2>
				<ul>
					<li><a href={`${homeUrl}#marco-regulatorio`}>Marco Regulatorio</a></li>
					<li><a href={`${homeUrl}#arquitectura`}>Arquitectura de Servicio</a></li>
					<li><a href={`${homeUrl}#simulador`}>Simulador de Exposición</a></li>
					<li><a href={`${homeUrl}#cobertura`}>Modelos de Cobertura</a></li>
				</ul>
			</div>

			<div class="site-footer__col">
				<h2 class="site-footer__heading">Gobernanza y Legal</h2>
				<ul>
					<li><a href={`${homeUrl}#verificar-sello`}>Verificar Sello QR</a></li>
					<li><a href={resolve('/privacidad')}>Política de Privacidad</a></li>
					<li><a href={resolve('/derechos-arsopb')}>Portal Derechos ARSOPB</a></li>
					<li><a href={`${homeUrl}#evaluacion`}>Evaluación Ejecutiva</a></li>
				</ul>
			</div>

			<div class="site-footer__col">
				<h2 class="site-footer__heading">Canales Institucionales</h2>
				<dl class="site-footer__channels">
					<div>
						<dt>Evaluaciones corporativas</dt>
						<dd class="mono-value">{BRAND_CONTACT_EMAIL}</dd>
					</div>
					<div>
						<dt>Oficina DPO y ARSOPB</dt>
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
			<span>{BRAND_NAME} · Cumplimiento Ley N° 21.719 y compatibilidad Ley N° 21.663</span>
		</span>
		<span class="site-footer__credits" data-credits="true">
			Fotografías: <a href="https://commons.wikimedia.org/wiki/File:CM_Deep_Ellum_12122018-28_(1).jpg">Thecommondesk</a> (CC BY-SA 4.0, Wikimedia Commons)
		</span>
	</div>
</footer>

<dialog
	class="portal-dialog"
	bind:this={portalDialog}
	aria-labelledby="portal-clientes-titulo"
	onclick={(e) => {
		if (e.target === portalDialog) closePortal();
	}}
>
	<div class="portal-dialog__head">
		<div>
			<h2 class="portal-dialog__title" id="portal-clientes-titulo">Portal de Evidencia {BRAND_NAME}</h2>
		</div>
		<button
			type="button"
			class="portal-dialog__close"
			aria-label="Cerrar ventana de portal clientes"
			onclick={closePortal}
		>
			<X size={18} strokeWidth={1.5} aria-hidden="true" />
		</button>
	</div>

	<form class="portal-dialog__form" data-endpoint="" onsubmit={handlePortalSubmit} novalidate>
		<div class="field">
			<label class="field__label" for="portal-rut">RUT de la empresa titular (obligatorio)</label>
			<input
				class="field__input"
				id="portal-rut"
				name="rut"
				type="text"
				placeholder="76.543.210-K"
				bind:value={portalRut}
				aria-required="true"
				aria-invalid={portalError && !portalRut.trim() ? 'true' : undefined}
			/>
		</div>

		<div class="field">
			<label class="field__label" for="portal-email">Correo corporativo autorizado (obligatorio)</label>
			<input
				class="field__input"
				id="portal-email"
				name="email"
				type="email"
				autocomplete="email"
				placeholder="dpo@empresa.cl"
				bind:value={portalEmail}
				aria-required="true"
				aria-invalid={portalError && !portalEmail.trim() ? 'true' : undefined}
			/>
		</div>

		<p
			class="field__help"
			class:field__help--error={portalError}
			aria-live="polite"
		>
			{portalMessage || 'Acceso restringido a oficiales de cumplimiento y contrapartes registradas.'}
		</p>

		<button type="submit" class="btn">Validar acceso corporativo</button>
	</form>
</dialog>
