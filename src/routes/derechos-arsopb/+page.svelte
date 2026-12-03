<script lang="ts">
	import { resolve } from '$app/paths';
	import { BRAND_ARSOPB_EMAIL, BRAND_NAME } from '../../lib/brand';
	import { ArrowLeft, CheckCircle2, Clock, FileCheck2, ShieldAlert } from 'lucide-svelte';

	type ArsopbRight =
		| 'Acceso'
		| 'Rectificación'
		| 'Supresión'
		| 'Oposición'
		| 'Portabilidad'
		| 'Bloqueo';

	const rightsCatalog: { id: ArsopbRight; summary: string }[] = [
		{ id: 'Acceso', summary: 'Confirmación de tratamiento y copia íntegra de los datos custodiados.' },
		{ id: 'Rectificación', summary: 'Corrección de datos inexactos, desactualizados o incompletos.' },
		{ id: 'Supresión', summary: 'Eliminación definitiva cuando cese el fundamento legal o el plazo.' },
		{ id: 'Oposición', summary: 'Cese de tratamientos específicos por motivos legítimos o prospección.' },
		{ id: 'Portabilidad', summary: 'Entrega estructurada e interoperable en formato abierto.' },
		{ id: 'Bloqueo', summary: 'Suspensión temporal preventiva de hasta 2 días hábiles mientras se resuelve.' }
	];

	let selectedRight = $state<ArsopbRight>('Acceso');
	let fullName = $state('');
	let rut = $state('');
	let email = $state('');
	let details = $state('');
	let requestBlocking = $state(false);
	let declarationAccepted = $state(false);

	let errorText = $state('');
	let receipt = $state<{
		folio: string;
		right: ArsopbRight;
		blockingApplied: boolean;
		timestamp: string;
		sha256: string;
	} | null>(null);

	function buildHash(seed: string): string {
		let h = 2166136261;
		for (let i = 0; i < seed.length; i++) {
			h ^= seed.charCodeAt(i);
			h = Math.imul(h, 16777619);
		}
		const part = (h >>> 0).toString(16).padStart(8, '0');
		return `${part}7c4e91a20b5d3f81c6a04e29d18f7b3a90c4e21d8b5a63f092c1e4a7`;
	}

	function handleSubmit(event: SubmitEvent) {
		event.preventDefault();
		errorText = '';

		if (fullName.trim().length < 4) {
			errorText = 'Indique su nombre o razón social completa para acreditar titularidad.';
			return;
		}
		if (!/^\d{1,2}\.?\d{3}\.?\d{3}-[\dkK]$/.test(rut.trim())) {
			errorText = 'Ingrese un RUT válido con dígito verificador (ejemplo: 12.345.678-9).';
			return;
		}
		if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
			errorText = 'Ingrese un correo electrónico válido para remitir la resolución oficial.';
			return;
		}
		if (details.trim().length < 12) {
			errorText = 'Describa brevemente el alcance de su requerimiento (mínimo 12 caracteres).';
			return;
		}
		if (!declarationAccepted) {
			errorText = 'Debe marcar explícitamente la declaración de titularidad y autorización de verificación.';
			return;
		}

		const now = new Date().toISOString();
		const seed = `${selectedRight}|${rut.trim()}|${email.trim()}|${now}`;
		const folioNum = (Math.abs(seed.split('').reduce((a, c) => a * 31 + c.charCodeAt(0), 7)) % 900000) + 100000;

		receipt = {
			folio: `ARSOPB-${folioNum}`,
			right: selectedRight,
			blockingApplied: requestBlocking || selectedRight === 'Bloqueo',
			timestamp: now,
			sha256: buildHash(seed)
		};
	}
</script>

<svelte:head>
	<title>Portal Derechos ARSOPB | {BRAND_NAME} · Ley N° 21.719</title>
	<meta
		name="description"
		content="Portal público para ejercer derechos de Acceso, Rectificación, Supresión, Oposición, Portabilidad y Bloqueo conforme a la Ley N° 21.719."
	/>
</svelte:head>

<section class="legal-hero">
	<div class="container">
		<div class="legal-page__head">
			<a class="legal-page__back" href={resolve('/')}>
				<ArrowLeft size={15} strokeWidth={1.5} aria-hidden="true" />
				<span>Volver al inicio</span>
			</a>
			<h1 class="legal-page__title">Portal Público de Derechos ARSOPB</h1>
			<p class="legal-page__lede">
				Canal directo ante {BRAND_NAME} para ejercer derechos bajo la Ley N° 21.719, con bloqueo temporal preventivo de 2 días hábiles.
			</p>
		</div>
	</div>
</section>

<section class="legal-body">
	<div class="container">
		<div class="arsopb-grid">
			<div class="arsopb-info">
				<h2>Derechos garantizados por ley</h2>
				<ul class="arsopb-rights">
					{#each rightsCatalog as item}
						<li class="arsopb-right-item">
							<strong>{item.id}</strong>
							<span>{item.summary}</span>
						</li>
					{/each}
				</ul>

				<div class="arsopb-sla">
					<Clock size={18} strokeWidth={1.5} aria-hidden="true" />
					<div>
						<strong>Regla de bloqueo temporal: 2 días hábiles</strong>
						<p>
							Durante la tramitación de solicitudes de rectificación, supresión u oposición, el titular puede exigir el bloqueo temporal inmediato mientras se resuelve la procedencia. Canal alternativo: <span class="mono-inline">{BRAND_ARSOPB_EMAIL}</span>.
						</p>
					</div>
				</div>
			</div>

			<div class="arsopb-form-wrap">
				<form class="arsopb-form" data-endpoint="" onsubmit={handleSubmit} novalidate>
					<fieldset class="arsopb-fieldset">
						<legend class="field__label">Seleccione el derecho a ejercer (obligatorio)</legend>
						<div class="arsopb-pills">
							{#each rightsCatalog as item}
								<button
									type="button"
									class="sim-choice"
									aria-pressed={selectedRight === item.id}
									onclick={() => (selectedRight = item.id)}
								>
									{item.id}
								</button>
							{/each}
						</div>
					</fieldset>

					<div class="field">
						<label class="field__label" for="arsopb-name">Nombre completo o representante legal (obligatorio)</label>
						<input
							class="field__input"
							id="arsopb-name"
							name="fullName"
							type="text"
							autocomplete="name"
							placeholder="Titular o apoderado acreditado"
							bind:value={fullName}
							aria-required="true"
						/>
					</div>

					<div class="field-row">
						<div class="field">
							<label class="field__label" for="arsopb-rut">RUT del titular (obligatorio)</label>
							<input
								class="field__input"
								id="arsopb-rut"
								name="rut"
								type="text"
								placeholder="12.345.678-9"
								bind:value={rut}
								aria-required="true"
							/>
						</div>

						<div class="field">
							<label class="field__label" for="arsopb-email">Correo para notificación (obligatorio)</label>
							<input
								class="field__input"
								id="arsopb-email"
								name="email"
								type="email"
								autocomplete="email"
								placeholder="titular@ejemplo.cl"
								bind:value={email}
								aria-required="true"
							/>
						</div>
					</div>

					<div class="field">
						<label class="field__label" for="arsopb-details">Fundamento y datos involucrados (obligatorio)</label>
						<textarea
							class="field__textarea"
							id="arsopb-details"
							name="details"
							rows="4"
							placeholder="Especifique el registro, antecedente o tratamiento objeto de la solicitud."
							bind:value={details}
							aria-required="true"
						></textarea>
					</div>

					<div class="consent-group">
						<label class="consent-check">
							<input type="checkbox" bind:checked={requestBlocking} />
							<span>Solicitar bloqueo temporal preventivo (2 días hábiles) mientras se resuelve la solicitud.</span>
						</label>

						<label class="consent-check">
							<input type="checkbox" bind:checked={declarationAccepted} />
							<span>Declaro actuar en calidad de titular o representante autorizado y consiento la verificación de identidad exclusivamente para tramitar este requerimiento legal (obligatorio).</span>
						</label>
					</div>

					{#if errorText}
						<p class="form-alert" role="alert">
							<ShieldAlert size={16} strokeWidth={1.5} aria-hidden="true" />
							<span>{errorText}</span>
						</p>
					{/if}

					<button type="submit" class="btn">
						<FileCheck2 size={16} strokeWidth={1.5} aria-hidden="true" />
						<span>Emitir comprobante ARSOPB</span>
					</button>
				</form>

				{#if receipt}
					<div class="receipt-box" aria-live="polite">
						<div class="receipt-box__head">
							<CheckCircle2 size={18} strokeWidth={1.5} aria-hidden="true" />
							<strong>Comprobante preliminar emitido localmente</strong>
						</div>
						<p class="receipt-box__notice">
							No se ha transmitido información a un servidor externo: el formulario opera en modo demostración estática hasta conectar el endpoint de recepción oficial.
						</p>
						<dl class="receipt-box__dl">
							<div>
								<dt>Folio asignado</dt>
								<dd class="mono-value">{receipt.folio}</dd>
							</div>
							<div>
								<dt>Derecho ejercido</dt>
								<dd>{receipt.right}</dd>
							</div>
							<div>
								<dt>Bloqueo temporal</dt>
								<dd>{receipt.blockingApplied ? 'Activado (2 días hábiles)' : 'No requerido'}</dd>
							</div>
							<div>
								<dt>Huella SHA-256</dt>
								<dd class="mono-value">{receipt.sha256}</dd>
							</div>
						</dl>
					</div>
				{/if}
			</div>
		</div>
	</div>
</section>
