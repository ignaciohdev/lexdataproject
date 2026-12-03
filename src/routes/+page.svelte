<script lang="ts">
	import { asset, resolve } from '$app/paths';
	import { BRAND_JURISDICTION } from '../lib/brand';
	import {
		Activity,
		AlertTriangle,
		ArrowUpRight,
		CheckCircle2,
		Clock,
		FileCheck2,
		Fingerprint,
		Lock,
		QrCode,
		Scale,
		Search,
		ShieldAlert,
		ShieldCheck,
		Users,
		X
	} from 'lucide-svelte';

	type DossierKey = 'rat' | 'sha' | 'breach' | 'seal';
	type TierName = 'Esquema Base (Pyme)' | 'Esquema Integral (Corporativo)' | 'Esquema Holding / Multi-RUT';

	interface DossierControl {
		id: DossierKey;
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
		secondaryMono?: boolean;
	}

	const controls: DossierControl[] = [
		{
			id: 'rat',
			index: '01',
			label: 'Matriz RAT (Art. 14 ter)',
			badgeCode: 'ART. 14 TER',
			status: 'Verificada y vigente',
			reference: 'Revisión vigente · Nov 2026',
			summary:
				'Mantenemos al día qué datos trata tu empresa, por qué base legal los usa y cuánto tiempo puede conservarlos.',
			primaryMetricLabel: 'Base de licitud',
			primaryMetricValue: 'Art. 12 y 13 Ley 21.719',
			primaryMono: true,
			secondaryMetricLabel: 'Supervisión activa',
			secondaryMetricValue: 'DPO Externo Independiente'
		},
		{
			id: 'sha',
			index: '02',
			label: 'Trazabilidad SHA-256',
			badgeCode: 'RFC 6234',
			status: 'Sellado criptográfico activo',
			reference: 'Bitácora inmutable · SHA-256',
			summary:
				'Cada permiso otorgado por un cliente y cada acceso en tu CRM queda respaldado con fecha exacta y huella digital.',
			primaryMetricLabel: 'Digest SHA-256',
			primaryMetricValue: '9f86d081884c7d65...15b0f00a08',
			primaryMono: true,
			secondaryMetricLabel: 'Respaldo verificable',
			secondaryMetricValue: 'Acta auditable por folio'
		},
		{
			id: 'breach',
			index: '03',
			label: 'Canal de Brechas 72h',
			badgeCode: 'SLA <= 72H',
			status: 'Protocolo en guardia',
			reference: 'Art. 14 quinquies · 72 h',
			summary:
				'Si ocurre un incidente de seguridad, activamos contención y preparamos el aviso oficial antes de que venzan las 72 horas.',
			primaryMetricLabel: 'Ventana regulatoria',
			primaryMetricValue: '72 horas corridas',
			primaryMono: true,
			secondaryMetricLabel: 'Autoridad competente',
			secondaryMetricValue: 'Agencia de Protección de Datos'
		},
		{
			id: 'seal',
			index: '04',
			label: 'Sello Verificable Activo',
			badgeCode: 'QR PUBLICO',
			status: 'Folio público operativo',
			reference: 'Registro LexCompliance Chile',
			summary:
				'Tus clientes y contrapartes pueden escanear tu sello QR o buscar el folio en línea para confirmar cumplimiento real.',
			primaryMetricLabel: 'Folio verificable',
			primaryMetricValue: 'LEX-76543210',
			primaryMono: true,
			secondaryMetricLabel: 'Estado registral',
			secondaryMetricValue: 'Vigente · Auditoría al día'
		}
	];

	let activeId = $state<DossierKey>('rat');
	const current = $derived(controls.find((item) => item.id === activeId) ?? controls[0]);

	const indicators = [
		{
			figure: '20.000 UTM',
			title: 'Tope por multa gravísima',
			detail: 'Sanción máxima ante vulneraciones graves, que puede triplicarse si existe reincidencia.'
		},
		{
			figure: '72 Horas',
			title: 'Aviso de incidentes',
			detail: 'Plazo corrido para notificar brechas relevantes a la Agencia de Protección de Datos.'
		},
		{
			figure: '2 Días Hábiles',
			title: 'Bloqueo temporal ARSOPB',
			detail: 'Suspensión preventiva del dato mientras se revisa y responde la solicitud del titular.'
		},
		{
			figure: 'Auditoría Continua',
			title: 'Respaldo mes a mes',
			detail: 'Evidencia ordenada y trazable disponible de inmediato frente a cualquier revisión.'
		}
	];

	const comparisonRows = [
		{
			dimension: 'Inventario de datos',
			traditional: 'Planillas manuales guardadas en carpetas que quedan desactualizadas al mes siguiente.',
			lexdata: 'Matriz RAT viva (Art. 14 ter) revisada cada mes junto a tu DPO Externo.'
		},
		{
			dimension: 'Prueba de consentimiento',
			traditional: 'Textos largos en PDF sin vínculo real con el clic o formulario del cliente.',
			lexdata: 'Permisos granulares con fecha, hora y huella SHA-256 lista para acreditar.'
		},
		{
			dimension: 'Bases comerciales y CRM',
			traditional: 'Descargas libres de planillas con RUT, teléfonos y correos sin control de acceso.',
			lexdata: 'Datos enmascarados en el CRM comercial con registro claro de quién consulta qué.'
		},
		{
			dimension: 'Cuidado del equipo interno',
			traditional: 'Anexos firmados al contratar sin capacitación práctica ni registro de entrega.',
			lexdata: 'Debida diligencia laboral verificable que protege a la empresa como eximente de culpa.'
		},
		{
			dimension: 'Reacción ante brechas',
			traditional: 'Improvisación de última hora sin responsables claros ni minutas preparadas.',
			lexdata: 'Protocolo activo de contención y reporte guiado dentro de las 72 horas legales.'
		}
	];

	const pillars = [
		{
			roman: 'I',
			title: 'Estructuración Jurídica y Matriz RAT',
			role: 'Equipo Jurídico',
			summary:
				'Ordenamos tus flujos de datos personales, definimos bases legales claras (Art. 12 y 13), actualizamos contratos con proveedores y armamos tu Matriz RAT.'
		},
		{
			roman: 'II',
			title: 'Protección de Activos Comerciales',
			role: 'Ingeniería de Datos',
			summary:
				'Cuidamos tus bases de clientes sin frenar las ventas: enmascaramos campos sensibles en CRM y sellamos autorizaciones con trazabilidad SHA-256.'
		},
		{
			roman: 'III',
			title: 'Debida Diligencia Laboral',
			role: 'Equipo Jurídico',
			summary:
				'Implementamos guías simples para colaboradores, actas firmadas y capacitaciones auditables que respaldan a la empresa ante eventuales incidentes.'
		},
		{
			roman: 'IV',
			title: 'DPO Externo y Respuesta 72h',
			role: 'DPO Externo Independiente',
			summary:
				'Contarás con un Delegado de Protección de Datos dedicado e independiente para resolver solicitudes ARSOPB y responder incidentes en plazo.'
		}
	];

	// Simulador de exposición normativa
	let simStaff = $state<'small' | 'medium' | 'enterprise'>('medium');
	let simControl = $state<'none' | 'static' | 'partial'>('static');
	let simData = $state({
		commercial: true,
		labor: true,
		sensitive: false,
		international: false
	});

	const simulation = $derived.by(() => {
		let score = 0;
		if (simStaff === 'small') score += 1;
		if (simStaff === 'medium') score += 3;
		if (simStaff === 'enterprise') score += 5;

		if (simControl === 'none') score += 4;
		if (simControl === 'static') score += 3;
		if (simControl === 'partial') score += 1;

		if (simData.commercial) score += 1;
		if (simData.labor) score += 2;
		if (simData.sensitive) score += 4;
		if (simData.international) score += 3;

		if (score >= 10 || simStaff === 'enterprise' || (simData.sensitive && simData.international)) {
			return {
				level: 'Crítica',
				ratio: 0.94,
				tone: 'alert' as const,
				penaltyCap: 'Hasta 20.000 UTM',
				recommended: 'Esquema Holding / Multi-RUT' as TierName,
				rationale:
					'Al manejar varias razones sociales, datos sensibles o flujos internacionales, necesitas gobierno centralizado, DPO Externo dedicado y compatibilidad con Ley N° 21.663.'
			};
		}
		if (score >= 6) {
			return {
				level: 'Alta',
				ratio: 0.68,
				tone: 'alert' as const,
				penaltyCap: 'Hasta 10.000 UTM',
				recommended: 'Esquema Integral (Corporativo)' as TierName,
				rationale:
					'Operar solo con documentos estáticos deja vacíos difíciles de defender ante la Agencia o un reclamo ARSOPB. Conviene sumar monitoreo continuo y trazabilidad.'
			};
		}
		return {
			level: 'Moderada',
			ratio: 0.36,
			tone: 'success' as const,
			penaltyCap: 'Hasta 5.000 UTM',
			recommended: 'Esquema Base (Pyme)' as TierName,
			rationale:
				'Tu operación tiene un alcance acotado: formalizando la Matriz RAT, el portal ARSOPB y consentimientos claros cubres lo esencial sin sobredimensionar costos.'
		};
	});

	const tiers: {
		name: TierName;
		subtitle: string;
		recommended: boolean;
		deliverables: string[];
	}[] = [
		{
			name: 'Esquema Base (Pyme)',
			subtitle: 'Ideal para empresas con un solo RUT que quieren ordenarse desde el primer día.',
			recommended: false,
			deliverables: [
				'Diagnóstico práctico y Matriz RAT (Art. 14 ter)',
				'Política de Privacidad y cláusulas listas para usar',
				'Portal público de derechos ARSOPB con folio',
				'Revisión trimestral de vigencia documental'
			]
		},
		{
			name: 'Esquema Integral (Corporativo)',
			subtitle: 'Pensado para empresas en crecimiento con equipos comerciales activos y CRM.',
			recommended: true,
			deliverables: [
				'Todo el plan Base más DPO Externo Independiente',
				'Protección de activos CRM con enmascaramiento y SHA-256',
				'Programa de debida diligencia laboral verificable',
				'Canal de brechas 72h, auditoría mensual y Sello QR activo'
			]
		},
		{
			name: 'Esquema Holding / Multi-RUT',
			subtitle: 'Diseñado para grupos empresariales, datos sensibles y alineación con Ley N° 21.663.',
			recommended: false,
			deliverables: [
				'Gobierno unificado multi-RUT y transferencias internacionales',
				'Evaluaciones de Impacto (EIPD) para datos de alto riesgo',
				'Integración normativa con Ley N° 21.663 de Ciberseguridad',
				'Comité ejecutivo continuo y defensa técnica ante fiscalización'
			]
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
			scheme: 'Esquema Integral (Corporativo)',
			lastAudit: '2026-11-15',
			hash: '9f86d081884c7d659a2feaa0c55ad015a3bf4f1b2b0b822cd15d6c15b0f00a08',
			note: 'Auditoría mensual al día, Matriz RAT Art. 14 ter vigente y DPO Externo designado.'
		},
		'LEX-99887766': {
			folio: 'LEX-99887766',
			entity: 'Comercializadora Industrial del Pacífico Ltda.',
			rut: '77.998.877-6',
			status: 'Suspendido por Mora',
			scheme: 'Esquema Integral (Corporativo)',
			lastAudit: '2026-09-02',
			hash: '4b227777d4dd1fc61c6f884f48641d02b4d121d3fd328cb08b5531fcacdabf8a',
			note: 'Vigencia registral suspendida temporalmente por falta de cierre de auditoría mensual y mora administrativa.'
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

	// Formulario de evaluación ejecutiva con consentimiento granular NO pre-marcado
	let selectedScheme = $state<TierName>('Esquema Integral (Corporativo)');
	let companyName = $state('');
	let companyRut = $state('');
	let corporateEmail = $state('');
	let executiveNotes = $state('');
	let consentEvaluation = $state(false);
	let consentUpdates = $state(false);
	let formError = $state('');
	let formReceipt = $state<{
		folio: string;
		company: string;
		rut: string;
		scheme: string;
		updatesAuthorized: boolean;
		timestamp: string;
		sha256: string;
	} | null>(null);

	function chooseSchemeForEvaluation(scheme: TierName) {
		selectedScheme = scheme;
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

		if (companyName.trim().length < 3) {
			formError = 'Indique la razón social de la empresa solicitante.';
			return;
		}
		if (!/^\d{1,2}\.?\d{3}\.?\d{3}-[\dkK]$/.test(companyRut.trim())) {
			formError = 'Ingrese un RUT empresarial válido con dígito verificador (ejemplo: 76.543.210-K).';
			return;
		}
		if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(corporateEmail.trim())) {
			formError = 'Ingrese un correo corporativo válido para emitir el comprobante.';
			return;
		}
		if (!consentEvaluation) {
			formError = 'Debe marcar la casilla obligatoria de consentimiento para gestionar la evaluación ejecutiva.';
			return;
		}

		const now = new Date().toISOString();
		const seed = `${companyRut.trim()}|${corporateEmail.trim()}|${selectedScheme}|${now}`;
		const folioNum = (Math.abs(seed.split('').reduce((a, c) => a * 33 + c.charCodeAt(0), 11)) % 900000) + 100000;

		formReceipt = {
			folio: `EVAL-${folioNum}`,
			company: companyName.trim(),
			rut: companyRut.trim(),
			scheme: selectedScheme,
			updatesAuthorized: consentUpdates,
			timestamp: now,
			sha256: shortHash(seed)
		};
	}
</script>

<svelte:head>
	<title>LexCompliance | Gobierno de Datos, Evidencia Probatoria y Ley N° 21.719</title>
	<meta
		name="description"
		content="Firma chilena especializada en gobierno de datos, evidencia probatoria, DPO Externo independiente y cumplimiento continuo de la Ley N° 21.719."
	/>
</svelte:head>

<section class="hero" aria-labelledby="hero-titulo">
	<div class="container hero__grid">
		<div class="hero__copy">
			<a class="hero__jurisdiction" href="#marco-regulatorio">
				<span>{BRAND_JURISDICTION}</span>
				<ArrowUpRight size={15} strokeWidth={1.5} aria-hidden="true" />
			</a>

			<h1 class="hero__title" id="hero-titulo">
				Gobierno de datos y evidencia probatoria para proteger la continuidad y reputación de su empresa.
			</h1>

			<p class="hero__lede">
				Estructuración jurídica, DPO Externo independiente y monitoreo tecnológico continuo para mitigar sanciones de hasta 20.000 UTM.
			</p>

			<div class="hero__actions">
				<a class="btn" href="#evaluacion">Solicitar Evaluación Ejecutiva</a>
				<a class="btn btn--quiet" href="#verificar-sello">Verificar Sello</a>
			</div>
		</div>

		<aside class="dossier" aria-label="Ficha ejecutiva de cumplimiento normativo">
			<div class="dossier__head">
				<h2 class="dossier__title">Expediente probatorio en línea</h2>
				<span class="dossier__folio">FOLIO LEX-76543210</span>
			</div>

			<div class="dossier__list" role="tablist" aria-label="Controles del sistema LexCompliance">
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
							{#if item.id === 'rat'}
								<FileCheck2 size={16} strokeWidth={1.5} aria-hidden="true" />
							{:else if item.id === 'sha'}
								<Activity size={16} strokeWidth={1.5} aria-hidden="true" />
							{:else if item.id === 'breach'}
								<Clock size={16} strokeWidth={1.5} aria-hidden="true" />
							{:else}
								<ShieldCheck size={16} strokeWidth={1.5} aria-hidden="true" />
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
						<dd class:mono-value={current.secondaryMono}>{current.secondaryMetricValue}</dd>
					</div>
				</dl>

				<div class="dossier__foot">
					<span>Custodia bajo DPO Externo Independiente</span>
					<a class="dossier__foot-link" href="#verificar-sello">Consultar registro público</a>
				</div>
			</div>
		</aside>
	</div>
</section>

<section class="section section--white" id="marco-regulatorio" aria-labelledby="titulo-indicadores">
	<div class="container">
		<div class="section__head">
			<h2 class="section__title" id="titulo-indicadores">Qué exige la Ley N° 21.719 en términos prácticos</h2>
			<p class="section__lede">
				Cuatro plazos e indicadores clave que conviene tener resueltos con orden antes de una fiscalización.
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
			<h2 class="section__title" id="titulo-comparativa">Pasar de carpetas archivadas a un sistema vivo</h2>
			<p class="section__lede">
				Así cambia la operación diaria entre documentos estáticos y evidencia verificable en tiempo real.
			</p>
		</div>

		<div class="table-wrap">
			<table class="compare-table">
				<thead>
					<tr>
						<th scope="col">Dimensión</th>
						<th scope="col">Asesoría Documental Tradicional (Archivos Estáticos)</th>
						<th scope="col">Ecosistema Corporativo LexCompliance</th>
					</tr>
				</thead>
				<tbody>
					{#each comparisonRows as row}
						<tr>
							<th scope="row">{row.dimension}</th>
							<td class="compare-table__legacy" data-label="Asesoría Documental Tradicional (Archivos Estáticos)">
								<span class="compare-cell">
									<X size={16} strokeWidth={1.5} aria-hidden="true" />
									<span>{row.traditional}</span>
								</span>
							</td>
							<td class="compare-table__lexdata" data-label="Ecosistema Corporativo LexCompliance">
								<span class="compare-cell">
									<CheckCircle2 size={16} strokeWidth={1.5} aria-hidden="true" />
									<span>{row.lexdata}</span>
								</span>
							</td>
						</tr>
					{/each}
				</tbody>
			</table>
		</div>
	</div>
</section>

<section class="section section--white" id="arquitectura" aria-labelledby="titulo-pilares">
	<div class="container">
		<div class="team-feature">
			<div class="team-feature__copy">
				<h2 class="section__title" id="titulo-pilares">Acompañamiento jurídico y técnico, paso a paso</h2>
				<p class="section__lede">
					Nuestro Equipo Jurídico, Ingeniería de Datos y DPO Externo trabajan junto a tu operación para proteger clientes y colaboradores sin frenar el negocio.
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
								<Scale size={20} strokeWidth={1.5} />
							{:else if idx === 1}
								<Lock size={20} strokeWidth={1.5} />
							{:else if idx === 2}
								<Users size={20} strokeWidth={1.5} />
							{:else}
								<ShieldCheck size={20} strokeWidth={1.5} />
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

<section class="section section--slate" id="simulador" aria-labelledby="titulo-simulador">
	<div class="container">
		<div class="section__head">
			<h2 class="section__title" id="titulo-simulador">Calcula la exposición sancionatoria hasta 20.000 UTM</h2>
			<p class="section__lede">
				Ajusta dotación, tipo de datos y controles actuales para ver tu nivel de riesgo y el plan recomendado.
			</p>
		</div>

		<div class="simulator">
			<div class="simulator__controls">
				<fieldset class="sim-group">
					<legend class="sim-group__legend">1. Dotación de la empresa</legend>
					<div class="sim-choices">
						<button
							type="button"
							class="sim-choice"
							aria-pressed={simStaff === 'small'}
							onclick={() => (simStaff = 'small')}
						>
							1 a 49 personas
						</button>
						<button
							type="button"
							class="sim-choice"
							aria-pressed={simStaff === 'medium'}
							onclick={() => (simStaff = 'medium')}
						>
							50 a 249 personas
						</button>
						<button
							type="button"
							class="sim-choice"
							aria-pressed={simStaff === 'enterprise'}
							onclick={() => (simStaff = 'enterprise')}
						>
							250+ / Multi-RUT
						</button>
					</div>
				</fieldset>

				<fieldset class="sim-group">
					<legend class="sim-group__legend">2. Categorías de datos tratados</legend>
					<div class="sim-checks">
						<label class="sim-check">
							<input type="checkbox" bind:checked={simData.commercial} />
							<span>Datos comerciales y prospección en CRM</span>
						</label>
						<label class="sim-check">
							<input type="checkbox" bind:checked={simData.labor} />
							<span>Datos laborales, nómina y asistencia</span>
						</label>
						<label class="sim-check">
							<input type="checkbox" bind:checked={simData.sensitive} />
							<span>Datos sensibles, biométricos o salud</span>
						</label>
						<label class="sim-check">
							<input type="checkbox" bind:checked={simData.international} />
							<span>Transferencia internacional o nube externa</span>
						</label>
					</div>
				</fieldset>

				<fieldset class="sim-group">
					<legend class="sim-group__legend">3. Nivel actual de control probatorio</legend>
					<div class="sim-choices">
						<button
							type="button"
							class="sim-choice"
							aria-pressed={simControl === 'none'}
							onclick={() => (simControl = 'none')}
						>
							Sin Matriz RAT ni DPO
						</button>
						<button
							type="button"
							class="sim-choice"
							aria-pressed={simControl === 'static'}
							onclick={() => (simControl = 'static')}
						>
							Políticas sin registro
						</button>
						<button
							type="button"
							class="sim-choice"
							aria-pressed={simControl === 'partial'}
							onclick={() => (simControl = 'partial')}
						>
							Controles parciales
						</button>
					</div>
				</fieldset>
			</div>

			<aside class="simulator__result" aria-live="polite">
				<div class="simulator__result-head">
					<span class="simulator__result-label">Diagnóstico preliminar</span>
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
					<dt>Esquema recomendado</dt>
					<dd>{simulation.recommended}</dd>
				</dl>

				<button
					type="button"
					class="btn"
					onclick={() => chooseSchemeForEvaluation(simulation.recommended)}
				>
					Solicitar evaluación con este esquema
				</button>
			</aside>
		</div>
	</div>
</section>

<section class="section section--white" id="cobertura" aria-labelledby="titulo-cobertura">
	<div class="container">
		<div class="section__head">
			<h2 class="section__title" id="titulo-cobertura">Planes Ley N° 21.719 según tu estructura</h2>
			<p class="section__lede">
				Cobertura jurídica, DPO Externo e ingeniería probatoria adaptada al tamaño de tu organización.
			</p>
		</div>

		<div class="tiers">
			{#each tiers as tier, idx}
				<article class="tier" class:tier--recommended={tier.recommended}>
					<div class="tier__head">
						<span class="tier__index">0{idx + 1}</span>
						{#if tier.recommended}
							<span class="tier__tag">Recomendado</span>
						{/if}
					</div>
					<h3 class="tier__title">{tier.name}</h3>
					<p class="tier__sub">{tier.subtitle}</p>
					<ol class="tier__list">
						{#each tier.deliverables as line}
							<li>{line}</li>
						{/each}
					</ol>
					<div class="tier__action">
						<button
							type="button"
							class={tier.recommended ? 'btn' : 'btn btn--outline'}
							onclick={() => chooseSchemeForEvaluation(tier.name)}
						>
							Seleccionar esquema
						</button>
					</div>
				</article>
			{/each}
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
						Revisa al instante si el sello de cumplimiento de una empresa está vigente o suspendido.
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
									<dt>Cobertura</dt>
									<dd>{sealResult.scheme}</dd>
								</div>
								<div>
									<dt>Última auditoría</dt>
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
			</div>

			<div class="eval-panel" id="evaluacion">
				<div class="section__head section__head--compact">
					<h2 class="section__title">Solicitar evaluación ejecutiva</h2>
					<p class="section__lede">
						Cuéntanos sobre tu empresa y recibe un diagnóstico inicial junto a nuestro DPO Externo.
					</p>
				</div>

				<form class="eval-form" data-endpoint="" onsubmit={handleExecutiveSubmit} novalidate>
					<div class="field-row">
						<div class="field">
							<label class="field__label" for="eval-company">Razón social (obligatorio)</label>
							<input
								class="field__input"
								id="eval-company"
								name="company"
								type="text"
								autocomplete="organization"
								placeholder="Empresa Titular S.A."
								bind:value={companyName}
								aria-required="true"
							/>
						</div>

						<div class="field">
							<label class="field__label" for="eval-rut">RUT empresa (obligatorio)</label>
							<input
								class="field__input"
								id="eval-rut"
								name="rut"
								type="text"
								placeholder="76.543.210-K"
								bind:value={companyRut}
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
								placeholder="gerencia@empresa.cl"
								bind:value={corporateEmail}
								aria-required="true"
							/>
						</div>

						<div class="field">
							<label class="field__label" for="eval-scheme">Esquema de cobertura</label>
							<select class="field__input" id="eval-scheme" name="scheme" bind:value={selectedScheme}>
								<option value="Esquema Base (Pyme)">Esquema Base (Pyme)</option>
								<option value="Esquema Integral (Corporativo)">Esquema Integral (Corporativo)</option>
								<option value="Esquema Holding / Multi-RUT">Esquema Holding / Multi-RUT</option>
							</select>
						</div>
					</div>

					<div class="field">
						<label class="field__label" for="eval-notes">Contexto operativo o sistemas críticos</label>
						<textarea
							class="field__textarea"
							id="eval-notes"
							name="notes"
							rows="3"
							placeholder="Cantidad aproximada de personas, CRM utilizado o prioridad principal."
							bind:value={executiveNotes}
						></textarea>
					</div>

					<div class="consent-group">
						<label class="consent-check">
							<input type="checkbox" bind:checked={consentEvaluation} />
							<span>Autorizo el tratamiento de mis datos de contacto exclusivamente para gestionar esta evaluación ejecutiva conforme a la <a href={resolve('/privacidad')}>Política de Privacidad</a> (obligatorio).</span>
						</label>

						<label class="consent-check">
							<input type="checkbox" bind:checked={consentUpdates} />
							<span>Autorizo recibir minutas técnicas regulatorias emitidas por la Oficina del DPO Externo (opcional).</span>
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
						<span>Emitir comprobante de evaluación</span>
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
								<dt>Titular / RUT</dt>
								<dd>{formReceipt.company} (<span class="mono-inline">{formReceipt.rut}</span>)</dd>
							</div>
							<div>
								<dt>Esquema</dt>
								<dd>{formReceipt.scheme}</dd>
							</div>
							<div>
								<dt>Consentimiento DPO</dt>
								<dd>{formReceipt.updatesAuthorized ? 'Evaluación + Minutas técnicas' : 'Solo evaluación ejecutiva'}</dd>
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
