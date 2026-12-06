window.DMI_DIAGRAMS = {
  "campusops-layers": {
    title: "Arquitectura CampusOps — Dirección de Dependencias (Semana 2)",
    defaultCaption: "Haz clic en cualquier capa para ver sus responsabilidades y qué tiene prohibido importar.",
    notes: {
      ui: "UI (IncidentScreen): solo renderiza estados (loading, success, empty, error) y dispara acciones. PROHIBIDO importar Axios, fetch, SQLite o DTOs del servidor.",
      app: "Application (GetIncidents): orquesta casos de uso y flujos de negocio. Recibe el repositorio por Inyección de Dependencias (new GetIncidents(repo)).",
      domain: "Domain (IncidentRepository / Entidades): define los contratos (puertos) y reglas puras. No depende de ninguna librería ni capa externa.",
      infra: "Infrastructure (ApiIncidentRepository / FakeIncidentRepository): implementa el puerto de Dominio, traduce DTOs y encapsula HTTP/SQLite/SDKs.",
      forbidden: "ANTI-PATRÓN (Import prohibido): Si IncidentScreen importa directo de Infrastructure, el código contradice al ADR-001 y falla AC-03."
    },
    svg: `
      <svg viewBox="0 0 820 220" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Arquitectura de 4 capas CampusOps">
        <defs>
          <marker id="arrNavy" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
            <path d="M 0 1 L 10 5 L 0 9 z" fill="#1b365d"/>
          </marker>
          <marker id="arrRed" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
            <path d="M 0 1 L 10 5 L 0 9 z" fill="#b91c1c"/>
          </marker>
        </defs>
        <g class="svg-node" data-note="ui">
          <rect x="20" y="45" width="160" height="96" rx="12" fill="#eaf0f7" stroke="#1b365d" stroke-width="1.8"/>
          <text x="100" y="78" text-anchor="middle" font-size="14" font-weight="700" fill="#1b365d">UI</text>
          <text x="100" y="100" text-anchor="middle" font-size="12" fill="#4e5d73">IncidentScreen</text>
          <text x="100" y="118" text-anchor="middle" font-size="11" fill="#768396">Estados y acciones</text>
        </g>
        <line x1="180" y1="93" x2="228" y2="93" stroke="#1b365d" stroke-width="2" marker-end="url(#arrNavy)"/>
        <g class="svg-node" data-note="app">
          <rect x="232" y="45" width="160" height="96" rx="12" fill="#f7f4ec" stroke="#b45309" stroke-width="1.8"/>
          <text x="312" y="78" text-anchor="middle" font-size="14" font-weight="700" fill="#b45309">Application</text>
          <text x="312" y="100" text-anchor="middle" font-size="12" fill="#4e5d73">GetIncidents</text>
          <text x="312" y="118" text-anchor="middle" font-size="11" fill="#768396">Casos de uso (DI)</text>
        </g>
        <line x1="392" y1="93" x2="440" y2="93" stroke="#1b365d" stroke-width="2" marker-end="url(#arrNavy)"/>
        <g class="svg-node" data-note="domain">
          <rect x="444" y="45" width="160" height="96" rx="12" fill="#dcfce7" stroke="#15803d" stroke-width="2"/>
          <text x="524" y="78" text-anchor="middle" font-size="14" font-weight="700" fill="#15803d">Domain</text>
          <text x="524" y="100" text-anchor="middle" font-size="12" fill="#1b2432">IncidentRepository</text>
          <text x="524" y="118" text-anchor="middle" font-size="11" fill="#4e5d73">Puertos y reglas</text>
        </g>
        <line x1="650" y1="93" x2="608" y2="93" stroke="#1b365d" stroke-width="2" marker-end="url(#arrNavy)"/>
        <g class="svg-node" data-note="infra">
          <rect x="652" y="45" width="150" height="96" rx="12" fill="#fef3c7" stroke="#b45309" stroke-width="1.8"/>
          <text x="727" y="75" text-anchor="middle" font-size="14" font-weight="700" fill="#b45309">Infrastructure</text>
          <text x="727" y="96" text-anchor="middle" font-size="11.5" fill="#4e5d73">ApiRepo / FakeRepo</text>
          <text x="727" y="115" text-anchor="middle" font-size="11" fill="#768396">HTTP · SQLite · SDKs</text>
        </g>
        <g class="svg-node" data-note="forbidden">
          <path d="M 100 144 Q 415 210 725 144" fill="none" stroke="#b91c1c" stroke-width="2" stroke-dasharray="6 5" marker-end="url(#arrRed)"/>
          <rect x="308" y="168" width="215" height="28" rx="14" fill="#fee2e2" stroke="#b91c1c"/>
          <text x="415" y="186" text-anchor="middle" font-size="11.5" font-weight="700" fill="#b91c1c">✕ Import prohibido: UI → Infra</text>
        </g>
      </svg>
    `
  },
  "single-flight": {
    title: "Sesión Segura — Patrón Single-Flight Refresh (Semana 6)",
    defaultCaption: "Haz clic en cada etapa para repasar cómo se coordinan 3 errores 401 concurrentes sin bucles.",
    notes: {
      reqs: "Tres peticiones simultáneas (lista, detalle, asignaciones) salen con el token expirado T0 y las tres reciben HTTP 401.",
      gate: "coordinateRefresh (refreshInFlight): solo la primera llamada dispara el refresh con R0; las otras dos esperan la misma promesa (refreshCount = 1).",
      store: "Al llegar T1/R1 se guardan atómicamente en SecureStore y el bloque finally libera refreshInFlight = null.",
      retry: "Cada petición original se reintenta máximo 1 vez con T1. Si alguna recibe un segundo 401, NO se refresca otra vez: se cierra sesión y se limpia SecureStore."
    },
    svg: `
      <svg viewBox="0 0 820 205" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Flujo Single-Flight Refresh">
        <defs>
          <marker id="arrSF" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto">
            <path d="M 0 1 L 10 5 L 0 9 z" fill="#1b365d"/>
          </marker>
        </defs>
        <g class="svg-node" data-note="reqs">
          <rect x="18" y="20" width="165" height="42" rx="8" fill="#fee2e2" stroke="#b91c1c"/>
          <text x="100" y="45" text-anchor="middle" font-size="12" font-weight="700" fill="#b91c1c">GET /incidents → 401</text>
          <rect x="18" y="78" width="165" height="42" rx="8" fill="#fee2e2" stroke="#b91c1c"/>
          <text x="100" y="103" text-anchor="middle" font-size="12" font-weight="700" fill="#b91c1c">GET /detail → 401</text>
          <rect x="18" y="136" width="165" height="42" rx="8" fill="#fee2e2" stroke="#b91c1c"/>
          <text x="100" y="161" text-anchor="middle" font-size="12" font-weight="700" fill="#b91c1c">GET /assigned → 401</text>
        </g>
        <line x1="183" y1="41" x2="255" y2="95" stroke="#1b365d" stroke-width="1.8" marker-end="url(#arrSF)"/>
        <line x1="183" y1="99" x2="255" y2="99" stroke="#1b365d" stroke-width="1.8" marker-end="url(#arrSF)"/>
        <line x1="183" y1="157" x2="255" y2="103" stroke="#1b365d" stroke-width="1.8" marker-end="url(#arrSF)"/>
        <g class="svg-node" data-note="gate">
          <rect x="260" y="52" width="188" height="94" rx="12" fill="#eaf0f7" stroke="#1b365d" stroke-width="2"/>
          <text x="354" y="83" text-anchor="middle" font-size="13.5" font-weight="700" fill="#1b365d">coordinateRefresh()</text>
          <text x="354" y="104" text-anchor="middle" font-size="12" fill="#4e5d73">Promesa refreshInFlight</text>
          <text x="354" y="126" text-anchor="middle" font-size="11.5" font-weight="700" fill="#15803d">refreshCount === 1 (R0)</text>
        </g>
        <line x1="448" y1="99" x2="490" y2="99" stroke="#1b365d" stroke-width="2" marker-end="url(#arrSF)"/>
        <g class="svg-node" data-note="store">
          <rect x="494" y="52" width="142" height="94" rx="12" fill="#dcfce7" stroke="#15803d" stroke-width="1.8"/>
          <text x="565" y="83" text-anchor="middle" font-size="13" font-weight="700" fill="#15803d">SecureStore</text>
          <text x="565" y="104" text-anchor="middle" font-size="11.5" fill="#1b2432">Guarda T1 / R1</text>
          <text x="565" y="124" text-anchor="middle" font-size="11" fill="#4e5d73">finally: null</text>
        </g>
        <line x1="636" y1="99" x2="672" y2="99" stroke="#1b365d" stroke-width="2" marker-end="url(#arrSF)"/>
        <g class="svg-node" data-note="retry">
          <rect x="676" y="42" width="130" height="114" rx="12" fill="#fef3c7" stroke="#b45309" stroke-width="1.8"/>
          <text x="741" y="74" text-anchor="middle" font-size="12.5" font-weight="700" fill="#b45309">Reintento (×1)</text>
          <text x="741" y="96" text-anchor="middle" font-size="11.5" fill="#1b2432">Con token T1</text>
          <text x="741" y="120" text-anchor="middle" font-size="11" font-weight="700" fill="#b91c1c">2º 401 → Logout</text>
          <text x="741" y="138" text-anchor="middle" font-size="10.5" fill="#4e5d73">y limpiar storage</text>
        </g>
      </svg>
    `
  },
  "resilience-flow": {
    title: "Integración Resiliente y Continuidad Segura (Semana 9)",
    defaultCaption: "Haz clic en cada bloque para repasar validación, backoff + jitter, fallback manual e idempotencia.",
    notes: {
      adapter: "Adaptador de ubicación: aísla a la pantalla del proveedor de mapas. Valida que HTTP 200 traiga label no vacío, lat ∈ [-90,90] y lon ∈ [-180,180].",
      retry: "planRetry: solo reintenta fallas transitorias (429, timeout, 503). Prioriza Retry-After válido, usa backoff exponencial + jitter y detiene en intento 4.",
      fallback: "Fallback manual (selectIncidentLocation): si el mapa falla o da lat=91, devuelve source: 'manual' con la referencia escrita, SIN inventar coordenadas.",
      idemp: "Idempotencia en POST: si se pierde la respuesta tras guardar, reintentar con la MISMA Idempotency-Key + MISMO payload evita duplicados. 409 no se reintenta."
    },
    svg: `
      <svg viewBox="0 0 820 200" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Flujo de integración resiliente">
        <defs>
          <marker id="arrRes" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto">
            <path d="M 0 1 L 10 5 L 0 9 z" fill="#1b365d"/>
          </marker>
        </defs>
        <g class="svg-node" data-note="adapter">
          <rect x="20" y="50" width="175" height="96" rx="12" fill="#eaf0f7" stroke="#1b365d" stroke-width="1.8"/>
          <text x="107" y="82" text-anchor="middle" font-size="13.5" font-weight="700" fill="#1b365d">Adaptador</text>
          <text x="107" y="102" text-anchor="middle" font-size="11.5" fill="#4e5d73">Valida HTTP 200</text>
          <text x="107" y="121" text-anchor="middle" font-size="11" fill="#768396">lat [-90,90] · lon [-180,180]</text>
        </g>
        <line x1="195" y1="80" x2="245" y2="55" stroke="#1b365d" stroke-width="1.8" marker-end="url(#arrRes)"/>
        <line x1="195" y1="115" x2="245" y2="140" stroke="#1b365d" stroke-width="1.8" marker-end="url(#arrRes)"/>
        <g class="svg-node" data-note="retry">
          <rect x="250" y="16" width="235" height="76" rx="12" fill="#fef3c7" stroke="#b45309" stroke-width="1.8"/>
          <text x="367" y="44" text-anchor="middle" font-size="13" font-weight="700" fill="#b45309">planRetry (429 / 503 / timeout)</text>
          <text x="367" y="65" text-anchor="middle" font-size="11.5" fill="#4e5d73">Retry-After &gt; Backoff + Jitter · Tope 4</text>
        </g>
        <g class="svg-node" data-note="fallback">
          <rect x="250" y="108" width="235" height="76" rx="12" fill="#dcfce7" stroke="#15803d" stroke-width="1.8"/>
          <text x="367" y="136" text-anchor="middle" font-size="13" font-weight="700" fill="#15803d">Fallback Manual Seguro</text>
          <text x="367" y="157" text-anchor="middle" font-size="11.5" fill="#1b2432">source: "manual" · Sin inventar coords</text>
        </g>
        <line x1="485" y1="54" x2="545" y2="92" stroke="#1b365d" stroke-width="1.8" marker-end="url(#arrRes)"/>
        <line x1="485" y1="146" x2="545" y2="108" stroke="#1b365d" stroke-width="1.8" marker-end="url(#arrRes)"/>
        <g class="svg-node" data-note="idemp">
          <rect x="550" y="44" width="250" height="108" rx="12" fill="#f7f4ec" stroke="#1b365d" stroke-width="2"/>
          <text x="675" y="76" text-anchor="middle" font-size="13.5" font-weight="700" fill="#1b365d">Escritura POST Segura</text>
          <text x="675" y="98" text-anchor="middle" font-size="11.5" fill="#4e5d73">Misma Idempotency-Key + mismo body</text>
          <text x="675" y="118" text-anchor="middle" font-size="11.5" font-weight="700" fill="#15803d">Cero duplicados ante timeout</text>
          <text x="675" y="136" text-anchor="middle" font-size="11" fill="#b91c1c">409 Conflict → No reintentar</text>
        </g>
      </svg>
    `
  },
  "ai-sup-pipeline": {
    title: "Arquitectura Híbrida — AI Support Engine (POST /api/analyze)",
    defaultCaption: "Haz clic en cada bloque del flujo de AI-SupEng-E07 para repasar contratos, errores HTTP y seguridad.",
    notes: {
      zod: "Validador Zod (src/middleware/validator.ts): exige JSON con message (1–5000 chars) y mode en ['traditional', 'generative', 'ml']. Si falla → HTTP 400.",
      trad: "Motor Tradicional (traditional.ts): determinista, ~0 ms, costo $0, sin red. Reglas ponderadas con desempate SECURITY > BUG > ACCESS > FEATURE.",
      gen: "Motor Generativo (generative.ts): Gemini 2.5 Flash con responseSchema JSON + doble barrera Zod + reintentos 429/503 (maxRetries: 2). Si falla → HTTP 502.",
      ml: "Motor ML Local (ml.ts + ml_worker.py): proceso hijo Python con TF-IDF + LogisticRegression sobre tickets.csv. Si falla → HTTP 503.",
      review: "human-review.ts (applyHumanReview): corre sobre CUALQUIER motor. 15 patrones anti Prompt Injection / Jailbreak fuerzan SECURITY / CRITICAL / requiresHumanReview: true."
    },
    svg: `
      <svg viewBox="0 0 820 220" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Pipeline AI Support Engine">
        <defs>
          <marker id="arrAI" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto">
            <path d="M 0 1 L 10 5 L 0 9 z" fill="#1b365d"/>
          </marker>
        </defs>
        <g class="svg-node" data-note="zod">
          <rect x="16" y="62" width="142" height="96" rx="12" fill="#eaf0f7" stroke="#1b365d" stroke-width="1.8"/>
          <text x="87" y="94" text-anchor="middle" font-size="13" font-weight="700" fill="#1b365d">Zod Validator</text>
          <text x="87" y="114" text-anchor="middle" font-size="11.5" fill="#4e5d73">POST /api/analyze</text>
          <text x="87" y="135" text-anchor="middle" font-size="11" font-weight="700" fill="#b91c1c">Inválido → 400</text>
        </g>
        <line x1="158" y1="110" x2="215" y2="42" stroke="#1b365d" stroke-width="1.8" marker-end="url(#arrAI)"/>
        <line x1="158" y1="110" x2="215" y2="110" stroke="#1b365d" stroke-width="1.8" marker-end="url(#arrAI)"/>
        <line x1="158" y1="110" x2="215" y2="178" stroke="#1b365d" stroke-width="1.8" marker-end="url(#arrAI)"/>
        <g class="svg-node" data-note="trad">
          <rect x="220" y="14" width="215" height="54" rx="10" fill="#dcfce7" stroke="#15803d" stroke-width="1.6"/>
          <text x="327" y="37" text-anchor="middle" font-size="12.5" font-weight="700" fill="#15803d">Tradicional (Reglas)</text>
          <text x="327" y="55" text-anchor="middle" font-size="11" fill="#4e5d73">Determinista · ~0 ms · Local</text>
        </g>
        <g class="svg-node" data-note="gen">
          <rect x="220" y="83" width="215" height="54" rx="10" fill="#fef3c7" stroke="#b45309" stroke-width="1.6"/>
          <text x="327" y="106" text-anchor="middle" font-size="12.5" font-weight="700" fill="#b45309">Generativo (Gemini 2.5)</text>
          <text x="327" y="124" text-anchor="middle" font-size="11" fill="#4e5d73">JSON Schema + Zod · Error → 502</text>
        </g>
        <g class="svg-node" data-note="ml">
          <rect x="220" y="152" width="215" height="54" rx="10" fill="#f7f4ec" stroke="#1b365d" stroke-width="1.6"/>
          <text x="327" y="175" text-anchor="middle" font-size="12.5" font-weight="700" fill="#1b365d">ML Local (ml_worker.py)</text>
          <text x="327" y="193" text-anchor="middle" font-size="11" fill="#4e5d73">TF-IDF + LogReg · Error → 503</text>
        </g>
        <line x1="435" y1="41" x2="500" y2="104" stroke="#1b365d" stroke-width="1.8" marker-end="url(#arrAI)"/>
        <line x1="435" y1="110" x2="500" y2="110" stroke="#1b365d" stroke-width="1.8" marker-end="url(#arrAI)"/>
        <line x1="435" y1="179" x2="500" y2="116" stroke="#1b365d" stroke-width="1.8" marker-end="url(#arrAI)"/>
        <g class="svg-node" data-note="review">
          <rect x="505" y="52" width="295" height="116" rx="12" fill="#fee2e2" stroke="#b91c1c" stroke-width="2"/>
          <text x="652" y="82" text-anchor="middle" font-size="13.5" font-weight="700" fill="#b91c1c">Capa human-review.ts</text>
          <text x="652" y="103" text-anchor="middle" font-size="11.5" fill="#1b2432">Anti Prompt Injection / Jailbreak</text>
          <text x="652" y="123" text-anchor="middle" font-size="11.5" fill="#1b2432">SECURITY / CRITICAL → Review: true</text>
          <text x="652" y="147" text-anchor="middle" font-size="11.5" font-weight="700" fill="#15803d">→ AnalyzeResponse (HTTP 200)</text>
        </g>
      </svg>
    `
  },
  "aws-multi-az": {
    title: "Arquitectura AWS de Alta Disponibilidad (Labs 2, 5 y 6)",
    defaultCaption: "Haz clic en cada componente AWS para repasar VPC, subredes, SG encadenados, IAM Role y Auto Scaling.",
    notes: {
      alb: "Subredes Públicas (AZ 1 y AZ 2): alojan el Application Load Balancer (Capa 7 HTTP/HTTPS) con Internet Gateway (IGW) y Health Checks.",
      asg: "Subredes Privadas (AZ 1 y AZ 2): Auto Scaling Group con instancias EC2 lanzadas desde AMI / Launch Template, escaladas por alarmas de CloudWatch (ej. CPU 60%).",
      rds: "Amazon RDS Multi-AZ en subredes privadas: DB-Security-Group abre puerto 3306 ÚNICAMENTE al ID del Security Group de la app (sg-...), jamás a 0.0.0.0/0.",
      sec: "IAM Role + S3 + Observabilidad: las EC2 usan IAM Role (credenciales temporales) para hablar con S3; CloudWatch monitorea métricas y CloudTrail audita llamadas API."
    },
    svg: `
      <svg viewBox="0 0 820 225" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Arquitectura AWS Multi-AZ">
        <defs>
          <marker id="arrAWS" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto">
            <path d="M 0 1 L 10 5 L 0 9 z" fill="#1b365d"/>
          </marker>
        </defs>
        <rect x="10" y="10" width="800" height="205" rx="16" fill="#f7f4ec" stroke="#cfc5b4" stroke-dasharray="6 4"/>
        <text x="28" y="32" font-size="12" font-weight="700" fill="#526075">Amazon VPC (10.0.0.0/16) · Multi-AZ (AZ 1 + AZ 2)</text>
        <g class="svg-node" data-note="alb">
          <rect x="28" y="50" width="168" height="142" rx="12" fill="#eaf0f7" stroke="#1b365d" stroke-width="1.8"/>
          <text x="112" y="80" text-anchor="middle" font-size="13" font-weight="700" fill="#1b365d">Subredes Públicas</text>
          <text x="112" y="102" text-anchor="middle" font-size="12" fill="#1b2432">IGW + ALB (Capa 7)</text>
          <text x="112" y="122" text-anchor="middle" font-size="11" fill="#4e5d73">NAT Gateway (salida)</text>
          <text x="112" y="144" text-anchor="middle" font-size="11" fill="#768396">Health Checks HTTP</text>
        </g>
        <line x1="196" y1="121" x2="232" y2="121" stroke="#1b365d" stroke-width="2" marker-end="url(#arrAWS)"/>
        <g class="svg-node" data-note="asg">
          <rect x="236" y="50" width="190" height="142" rx="12" fill="#dcfce7" stroke="#15803d" stroke-width="1.8"/>
          <text x="331" y="80" text-anchor="middle" font-size="13" font-weight="700" fill="#15803d">Subredes Privadas</text>
          <text x="331" y="102" text-anchor="middle" font-size="12" fill="#1b2432">EC2 Auto Scaling Group</text>
          <text x="331" y="122" text-anchor="middle" font-size="11" fill="#4e5d73">AMI + Launch Template</text>
          <text x="331" y="144" text-anchor="middle" font-size="11" fill="#15803d">CloudWatch CPU 60%</text>
        </g>
        <line x1="426" y1="121" x2="462" y2="121" stroke="#1b365d" stroke-width="2" marker-end="url(#arrAWS)"/>
        <g class="svg-node" data-note="rds">
          <rect x="466" y="50" width="166" height="142" rx="12" fill="#fef3c7" stroke="#b45309" stroke-width="1.8"/>
          <text x="549" y="80" text-anchor="middle" font-size="13" font-weight="700" fill="#b45309">RDS Multi-AZ</text>
          <text x="549" y="102" text-anchor="middle" font-size="11.5" fill="#1b2432">Subredes privadas</text>
          <text x="549" y="122" text-anchor="middle" font-size="11" fill="#4e5d73">SG 3306 ← sg-app</text>
          <text x="549" y="144" text-anchor="middle" font-size="11" fill="#b45309">Failover automático</text>
        </g>
        <g class="svg-node" data-note="sec">
          <rect x="650" y="50" width="144" height="142" rx="12" fill="#ffffff" stroke="#1b365d" stroke-width="1.6"/>
          <text x="722" y="80" text-anchor="middle" font-size="12.5" font-weight="700" fill="#1b365d">Servicios AWS</text>
          <text x="722" y="104" text-anchor="middle" font-size="11.5" fill="#1b2432">IAM Role → S3</text>
          <text x="722" y="126" text-anchor="middle" font-size="11" fill="#4e5d73">CloudTrail (API)</text>
          <text x="722" y="148" text-anchor="middle" font-size="11" fill="#4e5d73">Trusted Advisor</text>
        </g>
      </svg>
    `
  }
};
