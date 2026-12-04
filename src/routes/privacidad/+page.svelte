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
					<li><a href="#priv-responsable">Responsable</a></li>
					<li><a href="#priv-licitud">Bases de licitud</a></li>
					<li><a href="#priv-seguridad">Registro y seguridad</a></li>
					<li><a href="#priv-conservacion">Conservación</a></li>
					<li><a href="#priv-arsopb">Derechos ARSOPB</a></li>
					<li><a href="#priv-terceros">Terceros y reclamos</a></li>
				</ol>
				<dl class="privacy-rail__meta">
					<div>
						<dt>Responsable</dt>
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
				<h2>1. Responsable del tratamiento y alcance</h2>
				<p>
					{BRAND_NAME}, firma chilena de Auditoría Técnica y Legal de Sistemas y Bases de Datos para el cumplimiento de la Ley N° 21.719, actúa como responsable respecto de los datos corporativos y de contacto recogidos en este sitio web (Política de Privacidad v1.0).
				</p>
				<p>
					La revisión de solicitudes y el resguardo de antecedentes recaen en nuestro {BRAND_DPO_OFFICE}.
				</p>
			</article>

			<article class="legal-article" id="priv-licitud">
				<h2>2. Finalidades y bases de licitud (Artículos 12 y 13)</h2>
				<dl class="legal-dl">
					<div>
						<dt>Respuesta a evaluaciones y propuestas comerciales</dt>
						<dd>Base de licitud: consentimiento expreso e inequívoco del titular y ejecución de medidas precontractuales solicitadas.</dd>
					</div>
					<div>
						<dt>Alertas técnicas y novedades sobre la Ley N° 21.719</dt>
						<dd>Base de licitud: consentimiento granular opcional mediante casilla no pre-marcada, revocable en cualquier momento.</dd>
					</div>
					<div>
						<dt>Gestión de solicitudes ARSOPB</dt>
						<dd>Base de licitud: cumplimiento de obligación legal directa impuesta por la Ley N° 21.719.</dd>
					</div>
				</dl>
			</article>

			<article class="legal-article" id="priv-seguridad">
				<h2>3. Seguridad, minimización y registro de consentimiento</h2>
				<p>
					Cada registro de consentimiento incorpora marca de fecha, hora y versión aceptada de esta política para acreditar la licitud del tratamiento. Durante nuestras auditorías técnicas revisamos arquitectura y permisos en solo lectura, sin copiar ni extraer bases reales de clientes.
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

			<article class="legal-article" id="priv-terceros">
				<h2>6. Terceros, cookies y derecho a reclamar</h2>
				<p>
					Este sitio no utiliza cookies de analítica ni de publicidad, y las tipografías se sirven desde el propio sitio, sin solicitudes a proveedores externos de fuentes. El sitio se aloja en GitHub Pages (GitHub, Inc., Estados Unidos), proveedor que puede registrar datos técnicos de conexión, como la dirección IP, al entregar las páginas.
				</p>
				<p>
					Si estimas que el tratamiento de tus datos no se ajusta a la Ley N° 21.719, puedes presentar un reclamo ante la Agencia de Protección de Datos Personales.
				</p>
			</article>
		</div>
	</div>
</section>
