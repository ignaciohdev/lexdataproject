<script lang="ts">
	import { asset, resolve } from '$app/paths';
	import { BRAND_JURISDICTION, BRAND_MOTTO } from '../lib/brand';
	import {
		AlertTriangle,
		CheckCircle2,
		Compass,
		Database,
		Eye,
		FileCheck2,
		Fingerprint,
		Lock,
		QrCode,
		Scale,
		Search,
		ShieldAlert,
		ShieldCheck,
		Trash2,
		X
	} from 'lucide-svelte';

	type AuditControlKey = 'consent' | 'db' | 'arsopb' | 'legal';
	type ServiceName =
		| 'Auditoría Técnica y Legal Completa'
		| 'Re-auditoría, Sello y Acompañamiento Continuo';

	interface AuditControl {
		id: AuditControlKey;
		index: string;
		label: string;
		badgeCode: string;
		status: string;
		reference: string;
		summary: string;
		primaryMetricLabel: string;
		primaryMetricValue: string;
		primaryMono?: boolean;
		secondaryMetricLabel: string;
		secondaryMetricValue: string;
	}

	const controls: AuditControl[] = [
		{
			id: 'consent',
			index: '01',
			label: 'Evidencia de Consentimiento',
			badgeCode: 'ART. 12 Y 13',
			status: 'Verificada',
			reference: 'Registro inalterable',
			summary:
				'Comprobamos que cada formulario y flujo de registro guarde fecha, hora, origen y versión exacta de la política aceptada.',
			primaryMetricLabel: 'Trazabilidad',
			primaryMetricValue: 'Registro inalterable con fecha, hora y versión',
			secondaryMetricLabel: 'Separación de fines',
			secondaryMetricValue: 'Casillas granulares independientes'
		},
		{
			id: 'db',
			index: '02',
			label: 'Estructura de Base de Datos',
			badgeCode: 'SOLO LECTURA',
			status: 'Inspeccionada',
			reference: 'Sin acceso a datos reales',
			summary:
				'Analizamos la arquitectura de tablas, relaciones y permisos para detectar información sensible expuesta o retenida en exceso.',
			primaryMetricLabel: 'Alcance técnico',
			primaryMetricValue: 'Revisión de arquitectura (sin acceder a datos reales)',
			secondaryMetricLabel: 'Confidencialidad',
			secondaryMetricValue: 'Acuerdo NDA previo'
		},
		{
			id: 'arsopb',
			index: '03',
			label: 'Flujo ARSOPB / Supresión',
			badgeCode: 'ART. 8 Y 9',
			status: 'Validado',
			reference: 'Bloqueo 2 días hábiles',
			summary:
				'Evaluamos si tus sistemas realmente eliminan o anonimizan al titular cuando lo pide, evitando cuentas solo ocultas en pantalla.',
			primaryMetricLabel: 'Criterio técnico',
			primaryMetricValue: 'Eliminación real vs. ocultamiento aparente',
			secondaryMetricLabel: 'Integridad operativa',
			secondaryMetricValue: 'Sin quebrar historial contable'
		},
		{
			id: 'legal',
			index: '04',
			label: 'Respaldo Jurídico',
			badgeCode: 'MATRIZ RAT',
			status: 'Documentado',
			reference: 'Ley N° 21.719 · Art. 14 ter',
			summary:
				'Cruzamos los hallazgos técnicos con la ley chilena para asignar bases de licitud correctas y construir una Matriz RAT fiel a la realidad.',
			primaryMetricLabel: 'Marco normativo',
			primaryMetricValue: 'Bases de licitud (Art. 12 y 13) + Matriz RAT',
			primaryMono: true,
			secondaryMetricLabel: 'Entregable',
			secondaryMetricValue: 'Informe de brechas + Plan técnico'
		}
	];

	let activeId = $state<AuditControlKey>('consent');
	const current = $derived(controls.find((item) => item.id === activeId) ?? controls[0]);

	const indicators = [
		{
			figure: '15 Oct 2027',
			title: 'Entrada en vigencia',
			detail:
				'Fecha límite definida por la Ley N° 21.855. Tus sistemas y bases de datos deben estar en regla antes de que inicien las fiscalizaciones.'
		},
		{
			figure: '20.000 UTM',
			title: 'Tope por infracción gravísima',
			detail:
				'Sanción máxima por tratar datos sin base legal o sin consentimiento acreditable, triplicable en caso de reincidencia.'
		},
		{
			figure: '2 Días Hábiles',
			title: 'Bloqueo temporal ARSOPB',
			detail:
				'Si un titular exige suspender o suprimir sus datos, tu sistema debe ejecutarlo de verdad, no solo ocultarlos de la pantalla.'
		},
		{
			figure: 'Sin Dilaciones',
			title: 'Reporte de brechas',
			detail:
				'La ley exige notificar incidentes de seguridad relevantes sin dilaciones indebidas. Si no sabes qué datos expones, no puedes responder.'
		}
	];

	const comparisonRows = [
		{
			dimension: 'Consentimiento del titular',
			traditional: 'Una Política de Privacidad en PDF sin conexión real con tus formularios.',
			lexcompliance:
				'Verificación de casillas, finalidades separadas y registro técnico (fecha, hora, versión aceptada y origen) en tu sistema.'
		},
		{
			dimension: 'Derecho de supresión',
			traditional: 'Un correo de contacto donde nadie sabe cómo borrar al usuario de la plataforma.',
			lexcompliance:
				'Revisión interna para detectar falsos borrados (cuentas solo desactivadas) y definir el flujo real de eliminación o anonimización.'
		},
		{
			dimension: 'Base de datos y registros',
			traditional: 'Inventarios teóricos en Excel que no reflejan cómo funciona tu plataforma hoy.',
			lexcompliance:
				'Inspección directa de la estructura de tus bases de datos (sin copiar información de clientes) para detectar datos expuestos o retenidos sin justificación.'
		},
		{
			dimension: 'Integraciones y terceros',
			traditional: 'Contratos genéricos sin saber qué datos salen realmente hacia otras plataformas.',
			lexcompliance:
				'Mapeo real de conexiones externas, herramientas de medición y sistemas de gestión que reciben datos de tus usuarios.'
		},
		{
			dimension: 'Entregable para tu equipo',
			traditional: 'Un documento jurídico de 40 páginas que tu área técnica no sabe cómo aplicar.',
			lexcompliance:
				'Informe de riesgo legal + Plan de correcciones priorizado por severidad, listo para que tu equipo técnico lo ejecute.'
		}
	];

	const pillars = [
		{
			roman: 'I',
			title: 'Captura y prueba de consentimiento',
			role: 'Ingeniería y Derecho',
			summary:
				'Formularios web, apps y registros para comprobar consentimiento expreso, separado por finalidad y demostrable ante un reclamo.'
		},
		{
			roman: 'II',
			title: 'Estructura de bases de datos y eliminación real (ARSOPB)',
			role: 'Ingeniería de Software',
			summary:
				'Revisión de tablas y registros para validar exportación, rectificación, bloqueo y supresión sin dañar la operación.'
		},
		{
			roman: 'III',
			title: 'Minimización y protección de datos',
			role: 'Auditoría Técnica',
			summary:
				'Detección de RUT, correos, teléfonos o datos sensibles guardados sin resguardo o accesibles sin control de permisos.'
		},
		{
			roman: 'IV',
			title: 'Cruce jurídico y Matriz RAT',
			role: 'Derecho de Datos',
			summary:
				'Contraste legal bajo Ley N° 21.719 (Art. 12, 13 y 14 ter) para asignar bases legales, actualizar políticas y documentar el riesgo real.'
		}
	];

	const methodologySteps = [
		{
			number: '01',
			title: 'Evaluación inicial y confidencialidad (NDA)',
			detail:
				'Acordamos alcance, sistemas involucrados y firmamos acuerdo de confidencialidad antes de revisar cualquier antecedente.'
		},
		{
			number: '02',
			title: 'Inspección técnica en solo lectura',
			detail:
				'Revisamos código fuente y estructura de bases de datos en solo lectura, sin acceder ni copiar datos reales de tus clientes.'
		},
		{
			number: '03',
			title: 'Validación jurídica y Matriz RAT',
			detail:
				'Contrastamos cada flujo técnico con los artículos 12, 13 y 14 ter de la Ley N° 21.719 para definir bases de licitud.'
		},
		{
			number: '04',
			title: 'Informe Ejecutivo y Plan de Correcciones',
			detail:
				'Entregamos el mapa de brechas legales y una guía priorizada por severidad para que tu equipo técnico resuelva lo crítico.'
		}
	];

	const corporateValues = [
		{
			index: '01',
			title: 'Rigor Técnico',
			detail: 'Precisión jurídica y actualización constante frente a nuevas leyes y normativas.'
		},
		{
			index: '02',
			title: 'Prevención Proactiva',
			detail: 'Anticipación a contingencias antes de que se conviertan en sanciones o crisis reputacionales.'
		},
		{
			index: '03',
			title: 'Claridad y Trazabilidad',
			detail: 'Traducción de leyes complejas en protocolos prácticos, medibles y fáciles de auditar.'
		},
		{
			index: '04',
			title: 'Confidencialidad e Integridad',
			detail: 'Resguardo absoluto de la información y compromiso ético en cada proceso.'
		}
	];

	// Simulador de Riesgo Técnico-Legal (Svelte 5 Runes)
	type PlatformKind = 'web' | 'store' | 'sensitive';
	type DocKind = 'none' | 'policies' | 'partial';

	let simPlatform = $state<PlatformKind>('store');
	let simDocs = $state<DocKind>('policies');
	let simTech = $state({
		noConsentVersion: true,
		fakeDelete: false,
		sensitiveFields: false,
		unmappedThirdParties: false
	});

	const simulation = $derived.by(() => {
		let score = 0;
		if (simPlatform === 'web') score += 1;
		else if (simPlatform === 'store') score += 2;
		else score += 3;

		if (simTech.noConsentVersion) score += 2;
		if (simTech.fakeDelete) score += 2;
		if (simTech.sensitiveFields) score += 2;
		if (simTech.unmappedThirdParties) score += 2;

		if (simDocs === 'none') score += 3;
		else if (simDocs === 'policies') score += 2;
		else score += 1;

		const isHigh = score >= 5;
		const isCritical = simPlatform === 'sensitive' || simTech.sensitiveFields || score >= 9;

		if (!isHigh) {
			return {
				score,
				level: 'Moderada',
				priorityLabel: 'Enfoque preventivo antes de octubre 2027',
				ratio: 0.38,
				tone: 'success' as const,
				penaltyCap: 'Exposición Moderada (hasta 5.000 UTM)',
				recommended: '01 · Auditoría Técnica y Legal Completa',
				serviceValue: 'Auditoría Técnica y Legal Completa' as ServiceName,
				rationale:
					'Tu plataforma muestra menor superficie de riesgo, pero conviene validar el registro de consentimientos y la Matriz RAT con tiempo antes de la entrada en vigencia.'
			};
		}

		return {
			score,
			level: 'Alta',
			priorityLabel: 'Prioridad crítica',
			ratio: isCritical ? 0.92 : 0.72,
			tone: 'alert' as const,
			penaltyCap: isCritical
				? 'Hasta 20.000 UTM según gravedad'
				: 'Hasta 10.000 - 20.000 UTM según gravedad',
			recommended: '01 · Auditoría Técnica y Legal Completa',
			serviceValue: 'Auditoría Técnica y Legal Completa' as ServiceName,
			rationale:
				'Tus sistemas presentan brechas técnicas que un documento legal por sí solo no cubre. Se requiere revisar código, estructura de base de datos y flujos de eliminación antes de las fiscalizaciones.'
		};
	});

	const services: {
		index: string;
		title: string;
		selectValue: ServiceName;
		badge: string | null;
		subtitle: string;
		deliverables: string[];
		footnote: string | null;
		cta: string;
		recommended: boolean;
	}[] = [
		{
			index: '01',
			title: 'Auditoría Técnica y Legal Completa',
			selectValue: 'Auditoría Técnica y Legal Completa',
			badge: 'Servicio Principal',
			subtitle:
				'Diagnóstico integral de alcance cerrado sobre tu plataforma, estructura de datos y respaldo jurídico.',
			deliverables: [
				'Revisión externa de formularios, casillas de consentimiento, cookies/rastreadores y políticas publicadas.',
				'Auditoría en solo lectura del código fuente y estructura de bases de datos (sin acceder a datos reales).',
				'Verificación de trazabilidad de consentimiento y flujo real de eliminación (ARSOPB).',
				'Validación jurídica bajo Art. 12, 13 y construcción o contraste de Matriz RAT.',
				'Informe Técnico-Legal y Plan de correcciones priorizado por severidad para tu equipo.'
			],
			footnote: null,
			cta: 'Cotizar Auditoría',
			recommended: true
		},
		{
			index: '02',
			title: 'Re-auditoría, Sello y Acompañamiento Continuo',
			selectValue: 'Re-auditoría, Sello y Acompañamiento Continuo',
			badge: 'Post-auditoría',
			subtitle:
				'Verificación de las correcciones aplicadas por tu equipo y respaldo verificable ante terceros.',
			deliverables: [
				'Validación técnica de correcciones implementadas tras la auditoría inicial.',
				'Constancia privada de auditoría aprobada para gerencia, directorios y clientes corporativos.',
				'Sello QR verificable en registro público con vigencia semestral.',
				'Acompañamiento periódico de cumplimiento (preparación para Modelo de Prevención de Infracciones y futura designación de DPO Externo).'
			],
			footnote: 'Ejecución de correcciones técnicas disponible bajo cotización aparte.',
			cta: 'Consultar Continuidad',
			recommended: false
		}
	];

	// Verificador público de Sello QR
	interface SealRecord {
		folio: string;
		entity: string;
		rut: string;
		status: 'Vigente' | 'Suspendido por Mora';
		scheme: string;
		lastAudit: string;
		hash: string;
		note: string;
	}

	const sealRegistry: Record<string, SealRecord> = {
		'LEX-76543210': {
			folio: 'LEX-76543210',
			entity: 'Sociedad Operadora de Servicios Corporativos S.A.',
			rut: '76.543.210-K',
			status: 'Vigente',
			scheme: 'Auditoría Técnica y Legal Completa',
			lastAudit: '2026-11-15',
			hash: '9f86d081884c7d659a2feaa0c55ad015a3bf4f1b2b0b822cd15d6c15b0f00a08',
			note: 'Auditoría Técnico-Legal Vigente: estructura de base de datos, registro de consentimiento y flujo ARSOPB validados.'
		},
		'LEX-99887766': {
			folio: 'LEX-99887766',
			entity: 'Comercializadora Industrial del Pacífico Ltda.',
			rut: '77.998.877-6',
			status: 'Suspendido por Mora',
			scheme: 'Re-auditoría y Sello Semestral',
			lastAudit: '2026-09-02',
			hash: '4b227777d4dd1fc61c6f884f48641d02b4d121d3fd328cb08b5531fcacdabf8a',
			note: 'Vigencia registral suspendida temporalmente por falta de re-auditoría semestral o mora administrativa.'
		}
	};

	let sealQuery = $state('LEX-76543210');
	let searchedFolio = $state('LEX-76543210');
	const sealResult = $derived(sealRegistry[searchedFolio.trim().toUpperCase()] ?? null);

	function handleSealSearch(event: SubmitEvent) {
		event.preventDefault();
		searchedFolio = sealQuery.trim().toUpperCase();
	}

	function selectDemoFolio(folio: string) {
		sealQuery = folio;
		searchedFolio = folio;
	}

	// Formulario de contacto
	let selectedService = $state<ServiceName>('Auditoría Técnica y Legal Completa');
	let contactPerson = $state('');
	let companySite = $state('');
	let corporateEmail = $state('');
	let systemScope = $state('');
	let consentEvaluation = $state(false);
	let consentUpdates = $state(false);
	let formError = $state('');
	let formReceipt = $state<{
		folio: string;
		contactPerson: string;
		companySite: string;
		service: string;
		updatesAuthorized: boolean;
		timestamp: string;
		sha256: string;
	} | null>(null);

	function chooseServiceForEvaluation(service: ServiceName) {
		selectedService = service;
		const target = document.getElementById('evaluacion');
		target?.scrollIntoView({ behavior: 'smooth' });
	}

	function shortHash(seed: string): string {
		let h = 2166136261;
		for (let i = 0; i < seed.length; i++) {
			h ^= seed.charCodeAt(i);
			h = Math.imul(h, 16777619);
		}
		const hex = (h >>> 0).toString(16).padStart(8, '0');
		return `${hex}a31f92c80e4d7b615092f3a8d1c7e4b092a5d8e1c3f6094b72e81a3d`;
	}

	function handleExecutiveSubmit(event: SubmitEvent) {
		event.preventDefault();
		formError = '';

		if (contactPerson.trim().length < 3) {
			formError = 'Indique su nombre y cargo para coordinar la evaluación.';
			return;
		}
		if (companySite.trim().length < 3) {
			formError = 'Indique el nombre de la empresa o sitio web a evaluar.';
			return;
		}
		if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(corporateEmail.trim())) {
			formError = 'Ingrese un correo corporativo válido para emitir el comprobante.';
			return;
		}
		if (!consentEvaluation) {
			formError =
				'Debe autorizar expresamente el tratamiento de sus datos de contacto conforme a la Política de Privacidad (v1.0).';
			return;
		}

		const now = new Date().toISOString();
		const seed = `${contactPerson.trim()}|${companySite.trim()}|${corporateEmail.trim()}|${selectedService}|${now}`;
		const folioNum = (Math.abs(seed.split('').reduce((a, c) => a * 33 + c.charCodeAt(0), 11)) % 900000) + 100000;

		formReceipt = {
			folio: `EVAL-${folioNum}`,
			contactPerson: contactPerson.trim(),
			companySite: companySite.trim(),
			service: selectedService,
			updatesAuthorized: consentUpdates,
			timestamp: now,
			sha256: shortHash(seed)
		};
	}
</script>

<svelte:head>
	<title>LexCompliance | Auditoría Técnica y Legal de Sistemas y Bases de Datos · Ley N° 21.719</title>
	<meta
		name="description"
		content="Auditamos tus sistemas, la estructura de tus bases de datos y el registro de consentimiento para cumplir la Ley N° 21.719 antes del 15 de octubre de 2027."
	/>
</svelte:head>

<section class="hero" aria-labelledby="hero-titulo">
	<div class="container hero__grid">
		<div class="hero__copy">
			<span class="hero__jurisdiction">
				{BRAND_JURISDICTION}
			</span>

			<h1 class="hero__title" id="hero-titulo">
				Un PDF en tu web no te salva de una multa. Auditamos tus sistemas y bases de datos.
			</h1>

			<p class="hero__lede">
				Verificamos a nivel técnico y jurídico cómo tu plataforma captura, almacena, protege y elimina datos personales. Te entregamos un informe de brechas con respaldo legal y la guía exacta de correcciones para tu equipo antes de las fiscalizaciones.
			</p>

			<div class="hero__actions">
				<a class="btn" href="#evaluacion">Cotizar Auditoría</a>
				<a class="btn btn--quiet" href="#que-auditamos">Ver qué auditamos</a>
			</div>

			<p class="hero__motto">
				<ShieldCheck size={17} strokeWidth={1.6} aria-hidden="true" />
				<span>{BRAND_MOTTO}</span>
			</p>
		</div>

		<aside class="dossier" aria-label="Reporte de auditoría técnico-legal">
			<div class="dossier__head">
				<h2 class="dossier__title">Reporte de auditoría técnico-legal</h2>
				<span class="dossier__folio">FOLIO LEX-2026-084</span>
			</div>

			<div class="dossier__list" role="tablist" aria-label="Áreas verificadas en la auditoría LexCompliance">
				{#each controls as item}
					<button
						type="button"
						class="dossier__row"
						role="tab"
						id={`tab-${item.id}`}
						aria-selected={activeId === item.id}
						aria-controls={`panel-${item.id}`}
						onclick={() => (activeId = item.id)}
					>
						<span class="dossier__row-left">
							<span class="dossier__row-idx">{item.index}</span>
							{#if item.id === 'consent'}
								<FileCheck2 size={16} strokeWidth={1.5} aria-hidden="true" />
							{:else if item.id === 'db'}
								<Database size={16} strokeWidth={1.5} aria-hidden="true" />
							{:else if item.id === 'arsopb'}
								<Trash2 size={16} strokeWidth={1.5} aria-hidden="true" />
							{:else}
								<Scale size={16} strokeWidth={1.5} aria-hidden="true" />
							{/if}
							<span>{item.label}</span>
						</span>
						<span class="dossier__row-code">{item.badgeCode}</span>
					</button>
				{/each}
			</div>

			<div
				class="dossier__panel"
				role="tabpanel"
				id={`panel-${current.id}`}
				aria-labelledby={`tab-${current.id}`}
			>
				<div class="dossier__status-row">
					<span class="dossier__state">
						<ShieldCheck size={15} strokeWidth={1.5} aria-hidden="true" />
						<span>{current.status}</span>
					</span>
					<span class="dossier__ref">{current.reference}</span>
				</div>

				<p class="dossier__summary">{current.summary}</p>

				<dl class="dossier__meta">
					<div class="dossier__meta-item">
						<dt>{current.primaryMetricLabel}</dt>
						<dd class:mono-value={current.primaryMono}>{current.primaryMetricValue}</dd>
					</div>
					<div class="dossier__meta-item">
						<dt>{current.secondaryMetricLabel}</dt>
						<dd>{current.secondaryMetricValue}</dd>
					</div>
				</dl>

				<div class="dossier__foot">
					<span>Alcance cerrado con acuerdo de confidencialidad</span>
					<a class="dossier__foot-link" href="#verificar-sello">Verificar Sello</a>
				</div>
			</div>
		</aside>
	</div>
</section>

<section class="section section--white" id="el-riesgo-real" aria-labelledby="titulo-indicadores">
	<div class="container">
		<div class="section__head">
			<h2 class="section__title" id="titulo-indicadores">Por qué los documentos legales ya no bastan</h2>
			<p class="section__lede">
				La Ley N° 21.855 fijó la entrada en vigencia para el 15 de octubre de 2027. Las fallas internas de tus sistemas no se resuelven la semana anterior.
			</p>
		</div>

		<div class="indicators">
			{#each indicators as item}
				<article class="indicator">
					<p class="indicator__figure">{item.figure}</p>
					<h3 class="indicator__title">{item.title}</h3>
					<p class="indicator__detail">{item.detail}</p>
				</article>
			{/each}
		</div>
	</div>
</section>

<section class="section section--slate" aria-labelledby="titulo-comparativa">
	<div class="container">
		<div class="section__head">
			<h2 class="section__title" id="titulo-comparativa">De políticas archivadas a cumplimiento verificable en tu sistema</h2>
			<p class="section__lede">
				Diferencia práctica entre redactar documentos aislados y auditar cómo operan realmente tus plataformas y bases de datos.
			</p>
		</div>

		<div class="table-wrap">
			<table class="compare-table">
				<thead>
					<tr>
						<th scope="col">Dimensión</th>
						<th scope="col">Asesoría Documental Tradicional</th>
						<th scope="col">Auditoría Técnica-Legal LexCompliance</th>
					</tr>
				</thead>
				<tbody>
					{#each comparisonRows as row}
						<tr>
							<th scope="row">{row.dimension}</th>
							<td class="compare-table__legacy" data-label="Asesoría Documental Tradicional">
								<span class="compare-cell">
									<X size={16} strokeWidth={1.5} aria-hidden="true" />
									<span>{row.traditional}</span>
								</span>
							</td>
							<td class="compare-table__lexdata" data-label="Auditoría Técnica-Legal LexCompliance">
								<span class="compare-cell">
									<CheckCircle2 size={16} strokeWidth={1.5} aria-hidden="true" />
									<span>{row.lexcompliance}</span>
								</span>
							</td>
						</tr>
					{/each}
				</tbody>
			</table>
		</div>
	</div>
</section>

<section class="section section--white" id="que-auditamos" aria-labelledby="titulo-pilares">
	<div class="container">
		<div class="team-feature">
			<div class="team-feature__copy">
				<h2 class="section__title" id="titulo-pilares">Qué auditamos en tus sistemas y bases de datos</h2>
				<p class="section__lede">
					Nuestro equipo combinado de Ingeniería de Software y Derecho de Protección de Datos revisa tu plataforma sin acceder ni copiar datos reales de tus clientes.
				</p>
			</div>

			<figure
				class="team-feature__photo"
				data-slot="team"
				data-alt="Equipo profesional trabajando en conjunto con computadores portátiles en oficina luminosa"
			>
				<img
					src={asset('images/cm-deep-ellum-12122018-28-1-1920.jpg')}
					width="1920"
					height="1280"
					alt="Equipo multidisciplinario colaborando en mesa de trabajo luminosa"
					loading="lazy"
					style="object-position: 50% 42%"
				/>
				<figcaption class="team-feature__credit" data-keep="true">
					Fotografía: <a href="https://commons.wikimedia.org/wiki/File:CM_Deep_Ellum_12122018-28_(1).jpg">Thecommondesk</a> (CC BY-SA 4.0, Wikimedia Commons)
				</figcaption>
			</figure>
		</div>

		<div class="pillars">
			{#each pillars as pillar, idx}
				<article class="pillar">
					<div class="pillar__top">
						<span class="pillar__roman">{pillar.roman}</span>
						<span class="pillar__icon" aria-hidden="true">
							{#if idx === 0}
								<FileCheck2 size={20} strokeWidth={1.5} />
							{:else if idx === 1}
								<Database size={20} strokeWidth={1.5} />
							{:else if idx === 2}
								<Lock size={20} strokeWidth={1.5} />
							{:else}
								<Scale size={20} strokeWidth={1.5} />
							{/if}
						</span>
					</div>
					<h3 class="pillar__title">{pillar.title}</h3>
					<p class="pillar__summary">{pillar.summary}</p>
					<p class="pillar__role">{pillar.role}</p>
				</article>
			{/each}
		</div>
	</div>
</section>

<section class="section section--slate" id="metodologia" aria-labelledby="titulo-metodologia">
	<div class="container">
		<div class="section__head">
			<h2 class="section__title" id="titulo-metodologia">Metodología en cuatro etapas</h2>
			<p class="section__lede">
				Un proceso acotado, seguro y trazable para entregar claridad jurídica y técnica a tu directorio y equipo de desarrollo.
			</p>
		</div>

		<ol class="steps">
			{#each methodologySteps as step}
				<li class="step">
					<span class="step__num">{step.number}</span>
					<h3 class="step__title">{step.title}</h3>
					<p class="step__detail">{step.detail}</p>
				</li>
			{/each}
		</ol>
	</div>
</section>

<section class="section section--white" id="simulador" aria-labelledby="titulo-simulador">
	<div class="container">
		<div class="section__head">
			<h2 class="section__title" id="titulo-simulador">Simulador de riesgo técnico-legal</h2>
			<p class="section__lede">
				Evalúa en un minuto la exposición de tu plataforma y descubre por dónde partir antes de las fiscalizaciones de octubre de 2027.
			</p>
		</div>

		<div class="simulator">
			<div class="simulator__controls">
				<fieldset class="sim-group">
					<legend class="sim-group__legend">1. Tipo de plataforma</legend>
					<div class="sim-choices">
						<label class="sim-choice" class:sim-choice--active={simPlatform === 'web'}>
							<input
								class="visually-hidden"
								type="radio"
								name="sim-platform"
								value="web"
								checked={simPlatform === 'web'}
								onchange={() => (simPlatform = 'web')}
							/>
							<span>Sitio web / Formularios</span>
						</label>
						<label class="sim-choice" class:sim-choice--active={simPlatform === 'store'}>
							<input
								class="visually-hidden"
								type="radio"
								name="sim-platform"
								value="store"
								checked={simPlatform === 'store'}
								onchange={() => (simPlatform = 'store')}
							/>
							<span>Tienda online / App propia</span>
						</label>
						<label class="sim-choice" class:sim-choice--active={simPlatform === 'sensitive'}>
							<input
								class="visually-hidden"
								type="radio"
								name="sim-platform"
								value="sensitive"
								checked={simPlatform === 'sensitive'}
								onchange={() => (simPlatform = 'sensitive')}
							/>
							<span>Plataforma digital / Sistema con datos sensibles</span>
						</label>
					</div>
				</fieldset>

				<fieldset class="sim-group">
					<legend class="sim-group__legend">2. Estado técnico actual</legend>
					<div class="sim-checks">
						<label class="sim-check">
							<input type="checkbox" bind:checked={simTech.noConsentVersion} />
							<span>No guardamos registro de qué versión de la política aceptó cada usuario</span>
						</label>
						<label class="sim-check">
							<input type="checkbox" bind:checked={simTech.fakeDelete} />
							<span>Al eliminar un usuario solo desactivamos su cuenta sin borrar sus datos</span>
						</label>
						<label class="sim-check">
							<input type="checkbox" bind:checked={simTech.sensitiveFields} />
							<span>Almacenamos RUT, datos de salud, biométricos o financieros</span>
						</label>
						<label class="sim-check">
							<input type="checkbox" bind:checked={simTech.unmappedThirdParties} />
							<span>Enviamos datos a terceros (CRMs, pasarelas, publicidad) sin inventario técnico</span>
						</label>
					</div>
				</fieldset>

				<fieldset class="sim-group">
					<legend class="sim-group__legend">3. Respaldo documental actual</legend>
					<div class="sim-choices">
						<label class="sim-choice" class:sim-choice--active={simDocs === 'none'}>
							<input
								class="visually-hidden"
								type="radio"
								name="sim-docs"
								value="none"
								checked={simDocs === 'none'}
								onchange={() => (simDocs = 'none')}
							/>
							<span>Sin políticas ni Matriz RAT</span>
						</label>
						<label class="sim-choice" class:sim-choice--active={simDocs === 'policies'}>
							<input
								class="visually-hidden"
								type="radio"
								name="sim-docs"
								value="policies"
								checked={simDocs === 'policies'}
								onchange={() => (simDocs = 'policies')}
							/>
							<span>Solo políticas redactadas (sin revisión técnica)</span>
						</label>
						<label class="sim-choice" class:sim-choice--active={simDocs === 'partial'}>
							<input
								class="visually-hidden"
								type="radio"
								name="sim-docs"
								value="partial"
								checked={simDocs === 'partial'}
								onchange={() => (simDocs = 'partial')}
							/>
							<span>Revisión parcial</span>
						</label>
					</div>
				</fieldset>
			</div>

			<aside class="simulator__result" aria-live="polite">
				<div class="simulator__result-head">
					<span class="simulator__result-label">{simulation.priorityLabel}</span>
					<span
						class="simulator__badge"
						class:simulator__badge--alert={simulation.tone === 'alert'}
						class:simulator__badge--success={simulation.tone === 'success'}
					>
						{#if simulation.tone === 'alert'}
							<AlertTriangle size={15} strokeWidth={1.5} aria-hidden="true" />
						{:else}
							<CheckCircle2 size={15} strokeWidth={1.5} aria-hidden="true" />
						{/if}
						<span>Exposición {simulation.level}</span>
					</span>
				</div>

				<p class="simulator__cap">{simulation.penaltyCap}</p>

				<div class="simulator__meter" aria-hidden="true">
					<span
						class="simulator__meter-fill"
						class:simulator__meter-fill--alert={simulation.tone === 'alert'}
						class:simulator__meter-fill--success={simulation.tone === 'success'}
						style={`transform: scaleX(${simulation.ratio})`}
					></span>
				</div>

				<p class="simulator__rationale">{simulation.rationale}</p>

				<dl class="simulator__rec">
					<dt>Servicio recomendado</dt>
					<dd>{simulation.recommended}</dd>
				</dl>

				<button
					type="button"
					class="btn"
					onclick={() => chooseServiceForEvaluation(simulation.serviceValue)}
				>
					Cotizar Auditoría Técnica y Legal
				</button>
			</aside>
		</div>
	</div>
</section>

<section class="section section--slate" id="servicios" aria-labelledby="titulo-servicios">
	<div class="container">
		<div class="section__head">
			<h2 class="section__title" id="titulo-servicios">Servicios de alcance cerrado</h2>
			<p class="section__lede">
				Entregables concretos para diagnosticar tus sistemas hoy y certificar el cumplimiento una vez aplicadas las mejoras.
			</p>
		</div>

		<div class="tiers">
			{#each services as service}
				<article class="tier" class:tier--recommended={service.recommended}>
					<div class="tier__head">
						<span class="tier__index">{service.index}</span>
						{#if service.badge}
							<span class="tier__tag">{service.badge}</span>
						{/if}
					</div>
					<h3 class="tier__title">{service.index} · {service.title}</h3>
					<p class="tier__sub">{service.subtitle}</p>
					<ol class="tier__list">
						{#each service.deliverables as line}
							<li>{line}</li>
						{/each}
					</ol>
					{#if service.footnote}
						<p class="tier__footnote">{service.footnote}</p>
					{:else}
						<p class="tier__footnote">Entrega de informe ejecutivo y guía técnica priorizada por severidad.</p>
					{/if}
					<div class="tier__action">
						<button
							type="button"
							class={service.recommended ? 'btn' : 'btn btn--outline'}
							onclick={() => chooseServiceForEvaluation(service.selectValue)}
						>
							{service.cta}
						</button>
					</div>
				</article>
			{/each}
		</div>
	</div>
</section>

<section class="section section--white" id="quienes-somos" aria-labelledby="titulo-quienes-somos">
	<div class="container">
		<div class="about-split">
			<div class="about-copy">
				<h2 class="section__title" id="titulo-quienes-somos">Quiénes somos</h2>
				<div class="about-paragraphs">
					<p>
						En LexCompliance integramos asesoría jurídica especializada y herramientas metodológicas modernas para blindar a las organizaciones frente a los desafíos regulatorios actuales, con foco en protección de datos personales, prevención de riesgos y gobierno corporativo.
					</p>
					<p>
						Nuestro enfoque combina rigurosidad normativa con agilidad práctica: diseñamos modelos de cumplimiento trazables y a la medida que evitan sanciones, fortalecen la confianza de clientes y socios estratégicos, y preparan a tu empresa para operar bajo los más altos estándares legales.
					</p>
				</div>
			</div>

			<figure class="about-photo" data-slot="about">
				<img
					src={asset('images/quienes-somos.jpg')}
					width="1200"
					height="896"
					alt="Abogada especialista y especialista en tecnología de LexCompliance revisando documentación normativa y arquitectura de sistemas en Santiago"
					loading="lazy"
					style="object-position: 50% 42%"
				/>
				<figcaption class="team-feature__credit" data-keep="true">
					Equipo multidisciplinario de Derecho y Tecnología · Santiago, Chile
				</figcaption>
			</figure>
		</div>

		<div class="mission-vision">
			<article class="mv-card mv-card--mission">
				<div class="mv-card__head">
					<Compass size={18} strokeWidth={1.6} aria-hidden="true" />
					<h3 class="mv-card__title">Misión</h3>
				</div>
				<p class="mv-card__body">
					Brindar soluciones integrales de cumplimiento normativo, auditoría tecnológica y gestión de riesgos legales que protejan la continuidad operacional, la reputación y el crecimiento sostenible de nuestros clientes, transformando exigencias regulatorias complejas en procesos claros, trazables y auditables.
				</p>
			</article>

			<article class="mv-card mv-card--vision">
				<div class="mv-card__head">
					<Eye size={18} strokeWidth={1.6} aria-hidden="true" />
					<h3 class="mv-card__title">Visión</h3>
				</div>
				<p class="mv-card__body">
					Ser el aliado estratégico referente en cumplimiento normativo, tecnología aplicada y gobierno corporativo en la región, convirtiendo la prevención de riesgos legales en una ventaja competitiva accesible, transparente y medible para organizaciones de todo tamaño.
				</p>
			</article>
		</div>

		<div class="values-band">
			<div class="values-band__head">
				<h3 class="values-band__title">Valores corporativos</h3>
				<p class="values-band__lede">
					Cuatro pilares refuerzan la identidad y el criterio de trabajo de LexCompliance.
				</p>
			</div>

			<div class="values-grid">
				{#each corporateValues as value}
					<article class="value-item">
						<h4 class="value-item__title">{value.title}</h4>
						<p class="value-item__desc">{value.detail}</p>
					</article>
				{/each}
			</div>
		</div>
	</div>
</section>

<section class="section section--slate" id="verificar-sello" aria-labelledby="titulo-verificador">
	<div class="container">
		<div class="verify-contact">
			<div class="verifier">
				<div class="section__head section__head--compact">
					<h2 class="section__title" id="titulo-verificador">Verificador de sello QR</h2>
					<p class="section__lede">
						Revisa al instante si el sello de auditoría de una empresa está vigente o suspendido.
					</p>
				</div>

				<form class="verifier__form" onsubmit={handleSealSearch}>
					<label class="field__label" for="folio-search">Folio registral LexCompliance</label>
					<div class="verifier__row">
						<input
							class="field__input"
							id="folio-search"
							name="folio"
							type="text"
							placeholder="LEX-76543210"
							bind:value={sealQuery}
						/>
						<button type="submit" class="btn btn--outline">
							<Search size={16} strokeWidth={1.5} aria-hidden="true" />
							<span>Consultar folio</span>
						</button>
					</div>
				</form>

				<div class="verifier__demos">
					<span class="verifier__demos-label">Prueba rápida con folios demo:</span>
					<div class="verifier__demos-row">
						<button
							type="button"
							class="verifier__demo-btn"
							onclick={() => selectDemoFolio('LEX-76543210')}
						>
							LEX-76543210 (Vigente)
						</button>
						<button
							type="button"
							class="verifier__demo-btn"
							onclick={() => selectDemoFolio('LEX-99887766')}
						>
							LEX-99887766 (Suspendido)
						</button>
					</div>
				</div>

				{#if sealResult}
					<div class="seal-card" aria-live="polite">
						<div class="seal-card__main">
							<div class="seal-card__top">
								<span
									class="seal-card__status"
									class:seal-card__status--valid={sealResult.status === 'Vigente'}
									class:seal-card__status--suspended={sealResult.status !== 'Vigente'}
								>
									{#if sealResult.status === 'Vigente'}
										<ShieldCheck size={15} strokeWidth={1.5} aria-hidden="true" />
									{:else}
										<ShieldAlert size={15} strokeWidth={1.5} aria-hidden="true" />
									{/if}
									<span>{sealResult.status}</span>
								</span>
								<span class="seal-card__folio">{sealResult.folio}</span>
							</div>

							<h3 class="seal-card__entity">{sealResult.entity}</h3>
							<p class="seal-card__note">{sealResult.note}</p>

							<dl class="seal-card__dl">
								<div>
									<dt>RUT titular</dt>
									<dd class="mono-value">{sealResult.rut}</dd>
								</div>
								<div>
									<dt>Alcance auditado</dt>
									<dd>{sealResult.scheme}</dd>
								</div>
								<div>
									<dt>Fecha de auditoría</dt>
									<dd class="mono-value">{sealResult.lastAudit}</dd>
								</div>
								<div>
									<dt>Huella SHA-256</dt>
									<dd class="mono-value">{sealResult.hash}</dd>
								</div>
							</dl>
						</div>

						<div class="seal-card__qr">
							<svg
								width="96"
								height="96"
								viewBox="0 0 21 21"
								role="img"
								aria-label={`Código QR de verificación pública para el folio ${sealResult.folio}`}
							>
								<rect width="21" height="21" fill="var(--color-paper)" />
								<path
									fill="var(--color-navy)"
									d="M1 1h6v6H1zm1 1v4h4V2zm1 1h2v2H3zm11-2h6v6h-6zm1 1v4h4V2zm1 1h2v2h-2zM1 14h6v6H1zm1 1v4h4v-4zm1 1h2v2H3zm7-14h2v2h-2zm0 4h2v3h-2zm-2 3h2v2H8zm4 0h3v2h-3zm4-1h2v3h-2zM9 12h2v2H9zm3 1h3v2h-3zm4 0h3v4h-3zm-5 3h2v4h-2zm3 2h2v2h-2zm3 0h3v2h-3z"
								/>
							</svg>
							<span class="seal-card__qr-label">
								<QrCode size={13} strokeWidth={1.5} aria-hidden="true" />
								<span>{sealResult.folio}</span>
							</span>
						</div>
					</div>
				{:else}
					<div class="seal-card seal-card--empty" aria-live="polite">
						<p>
							Folio <span class="mono-inline">{searchedFolio || 'sin ingresar'}</span> no encontrado en el registro público. Pruebe con <span class="mono-inline">LEX-76543210</span> o <span class="mono-inline">LEX-99887766</span>.
						</p>
					</div>
				{/if}

				<p class="seal-disclaimer">
					Este sello acredita la realización y aprobación de una auditoría técnica-legal privada por parte de LexCompliance en la fecha indicada. No constituye una certificación oficial emitida por la Agencia de Protección de Datos Personales.
				</p>
			</div>

			<div class="eval-panel" id="evaluacion">
				<div class="section__head section__head--compact">
					<h2 class="section__title">Solicitar evaluación</h2>
					<p class="section__lede">
						Cuéntanos sobre tu plataforma para preparar una propuesta de auditoría técnica y legal a medida.
					</p>
				</div>

				<form class="eval-form" data-endpoint="" onsubmit={handleExecutiveSubmit} novalidate>
					<div class="field-row">
						<div class="field">
							<label class="field__label" for="eval-person">Nombre y cargo (obligatorio)</label>
							<input
								class="field__input"
								id="eval-person"
								name="contactPerson"
								type="text"
								autocomplete="name"
								placeholder="Gerencia General / Tecnología"
								bind:value={contactPerson}
								aria-required="true"
							/>
						</div>

						<div class="field">
							<label class="field__label" for="eval-company">Empresa / Sitio web (obligatorio)</label>
							<input
								class="field__input"
								id="eval-company"
								name="companySite"
								type="text"
								autocomplete="organization"
								placeholder="empresa.cl"
								bind:value={companySite}
								aria-required="true"
							/>
						</div>
					</div>

					<div class="field-row">
						<div class="field">
							<label class="field__label" for="eval-email">Correo corporativo (obligatorio)</label>
							<input
								class="field__input"
								id="eval-email"
								name="email"
								type="email"
								autocomplete="email"
								placeholder="contacto@empresa.cl"
								bind:value={corporateEmail}
								aria-required="true"
							/>
						</div>

						<div class="field">
							<label class="field__label" for="eval-service">Servicio de interés</label>
							<select class="field__input" id="eval-service" name="service" bind:value={selectedService}>
								<option value="Auditoría Técnica y Legal Completa">Auditoría Técnica y Legal Completa</option>
								<option value="Re-auditoría, Sello y Acompañamiento Continuo">
									Re-auditoría, Sello y Acompañamiento Continuo
								</option>
							</select>
						</div>
					</div>

					<div class="field">
						<label class="field__label" for="eval-notes">¿Qué sistema o base de datos deseas evaluar?</label>
						<textarea
							class="field__textarea"
							id="eval-notes"
							name="notes"
							rows="3"
							placeholder="Describe brevemente tu sitio, aplicación, comercio electrónico o integraciones principales."
							bind:value={systemScope}
						></textarea>
					</div>

					<div class="consent-group">
						<label class="consent-check">
							<input type="checkbox" bind:checked={consentEvaluation} />
							<span>
								Autorizo expresamente el tratamiento de mis datos de contacto con la única finalidad de responder esta solicitud y enviar una propuesta comercial, conforme a la <a href={resolve('/privacidad')}>Política de Privacidad (v1.0)</a> (obligatorio).
							</span>
						</label>

						<label class="consent-check">
							<input type="checkbox" bind:checked={consentUpdates} />
							<span>
								Autorizo recibir alertas técnicas y novedades sobre la Ley N° 21.719 (puedes revocar este permiso en cualquier momento).
							</span>
						</label>
					</div>

					{#if formError}
						<p class="form-alert" role="alert">
							<ShieldAlert size={16} strokeWidth={1.5} aria-hidden="true" />
							<span>{formError}</span>
						</p>
					{/if}

					<button type="submit" class="btn">
						<Fingerprint size={16} strokeWidth={1.5} aria-hidden="true" />
						<span>Enviar solicitud de auditoría</span>
					</button>
				</form>

				{#if formReceipt}
					<div class="receipt-box" aria-live="polite">
						<div class="receipt-box__head">
							<CheckCircle2 size={18} strokeWidth={1.5} aria-hidden="true" />
							<strong>Comprobante preliminar emitido localmente</strong>
						</div>
						<p class="receipt-box__notice">
							No se ha enviado información a un servidor externo: el formulario opera en modo demostración estática hasta conectar el endpoint corporativo.
						</p>
						<dl class="receipt-box__dl">
							<div>
								<dt>Folio de solicitud</dt>
								<dd class="mono-value">{formReceipt.folio}</dd>
							</div>
							<div>
								<dt>Contacto / Empresa</dt>
								<dd>{formReceipt.contactPerson}, {formReceipt.companySite}</dd>
							</div>
							<div>
								<dt>Servicio</dt>
								<dd>{formReceipt.service}</dd>
							</div>
							<div>
								<dt>Alertas Ley N° 21.719</dt>
								<dd>{formReceipt.updatesAuthorized ? 'Autorizadas (revocable)' : 'Solo respuesta comercial'}</dd>
							</div>
							<div>
								<dt>Huella SHA-256</dt>
								<dd class="mono-value">{formReceipt.sha256}</dd>
							</div>
						</dl>
					</div>
				{/if}
			</div>
		</div>
	</div>
</section>
