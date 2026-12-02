<script lang="ts">
	import { resolve } from '$app/paths';
	import { BRAND_ARSOPB_EMAIL, BRAND_DPO_OFFICE, BRAND_NAME } from '../../lib/brand';
	import { ArrowLeft, ShieldCheck } from 'lucide-svelte';
</script>

<svelte:head>
	<title>Política de Privacidad | {BRAND_NAME} · Ley N° 21.719</title>
	<meta
		name="description"
		content="Política de tratamiento de datos personales de LexCompliance conforme a la Ley N° 21.719 de la República de Chile."
	/>
</svelte:head>

<section class="legal-hero">
	<div class="container">
		<div class="legal-page__head">
			<a class="legal-page__back" href={resolve('/')}>
				<ArrowLeft size={15} strokeWidth={1.5} aria-hidden="true" />
				<span>Volver al inicio</span>
			</a>
			<h1 class="legal-page__title">Política de Tratamiento de Datos Personales</h1>
			<p class="legal-page__lede">
				Marco de privacidad aplicable a evaluación ejecutiva, verificación registral y derechos bajo la Ley N° 21.719.
			</p>
		</div>
	</div>
</section>

<section class="legal-body">
	<div class="container privacy-grid">
		<aside class="privacy-rail" aria-label="Resumen registral de privacidad">
			<div class="privacy-rail__panel">
				<h2 class="privacy-rail__title">Índice normativo</h2>
				<ol class="privacy-rail__index">
					<li><a href="#priv-responsable">Responsable y DPO</a></li>
					<li><a href="#priv-licitud">Bases de licitud</a></li>
					<li><a href="#priv-seguridad">Trazabilidad SHA-256</a></li>
					<li><a href="#priv-conservacion">Conservación</a></li>
					<li><a href="#priv-arsopb">Derechos ARSOPB</a></li>
				</ol>
				<dl class="privacy-rail__meta">
					<div>
						<dt>Supervisión independiente</dt>
						<dd>{BRAND_DPO_OFFICE}</dd>
					</div>
					<div>
						<dt>Canal directo ARSOPB</dt>
						<dd class="mono-value">{BRAND_ARSOPB_EMAIL}</dd>
					</div>
					<div>
						<dt>Bloqueo preventivo</dt>
						<dd class="mono-value">2 días hábiles</dd>
					</div>
				</dl>
				<a class="btn" href={resolve('/derechos-arsopb')}>
					<ShieldCheck size={16} strokeWidth={1.5} aria-hidden="true" />
					<span>Ir al Portal ARSOPB</span>
				</a>
			</div>
		</aside>

		<div class="legal-doc">
			<article class="legal-article" id="priv-responsable">
				<h2>1. Responsable del tratamiento y gobernanza</h2>
				<p>
					{BRAND_NAME}, firma chilena dedicada a gobierno de datos, evidencia probatoria y cumplimiento normativo, actúa como responsable respecto de los datos corporativos y de contacto recogidos en este sitio web.
				</p>
				<p>
					La supervisión independiente del cumplimiento recae en la {BRAND_DPO_OFFICE}, integrada por nuestro Equipo Jurídico e Ingeniería de Datos sin vinculación comercial con la fuerza de ventas.
				</p>
			</article>

			<article class="legal-article" id="priv-licitud">
				<h2>2. Finalidades y bases de licitud (Artículos 12 y 13)</h2>
				<dl class="legal-dl">
					<div>
						<dt>Evaluación ejecutiva y diagnóstico normativo</dt>
						<dd>Base de licitud: consentimiento expreso e inequívoco del titular y ejecución de medidas precontractuales solicitadas.</dd>
					</div>
					<div>
						<dt>Comunicaciones técnicas del DPO Externo</dt>
						<dd>Base de licitud: consentimiento granular opcional mediante casilla no pre-marcada y revocable en cualquier momento.</dd>
					</div>
					<div>
						<dt>Gestión de solicitudes ARSOPB</dt>
						<dd>Base de licitud: cumplimiento de obligación legal directa impuesta por la Ley N° 21.719.</dd>
					</div>
				</dl>
			</article>

			<article class="legal-article" id="priv-seguridad">
				<h2>3. Seguridad, minimización y trazabilidad probatoria</h2>
				<p>
					Cada registro de consentimiento incorpora marca de tiempo verificable y huella criptográfica SHA-256 para acreditar la licitud del tratamiento ante la Agencia de Protección de Datos Personales. Los accesos comerciales internos operan bajo enmascaramiento de identificadores personales.
				</p>
			</article>

			<article class="legal-article" id="priv-conservacion">
				<h2>4. Plazos de conservación</h2>
				<p>
					Los antecedentes de evaluación se conservan por el tiempo estrictamente necesario para atender la solicitud y durante el plazo de prescripción probatoria aplicable a las bitácoras de consentimiento y cumplimiento normativo.
				</p>
			</article>

			<article class="legal-article" id="priv-arsopb">
				<h2>5. Ejercicio de derechos ARSOPB</h2>
				<p>
					Los titulares pueden ejercer los derechos de Acceso, Rectificación, Supresión, Oposición, Portabilidad y Bloqueo temporal de hasta 2 días hábiles mediante el portal público habilitado o escribiendo a <span class="mono-inline">{BRAND_ARSOPB_EMAIL}</span>.
				</p>
			</article>
		</div>
	</div>
</section>
