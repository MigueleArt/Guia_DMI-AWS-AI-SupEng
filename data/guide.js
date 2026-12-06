window.DMI_GUIDE_CHAPTERS = [
  {
    id: "metodo",
    badge: "Base del Examen",
    title: "Método de los 4 Pasos y Reglas DMI 2026",
    subtitle: "Cómo estructurar respuestas de 10/10 en papel, evaluación, Quality Gates y reglas de CampusOps.",
    readTime: "7 min",
    intro: "En DMI 2026 la evaluación individual en papel + defensa oral no pide memorizar sintaxis ni escribir código ejecutable: evalúa si sabes diagnosticar una falla real, proponer un cambio técnico concreto, verificarlo objetivamente sin depender de Internet y declarar su riesgo residual.",
    sections: [
      {
        heading: "La plantilla obligatoria de 4 bloques (en cada reactivo abierto)",
        type: "steps",
        items: [
          { num: "01", title: "Diagnóstico exacto del problema", desc: "Identifica qué está fallando realmente y por qué ocurre. Ejemplo: 'El problema no es solo que exista un secreto, sino que código no confiable de un PR se ejecuta con permisos de escritura y acceso al secreto de despliegue'." },
          { num: "02", title: "Decisión o cambio técnico concreto", desc: "Nombra el cambio exacto en arquitectura, código, workflow, servidor o nube. Ejemplo: 'Quitar || true', 'Mover fetch a un adaptador detrás de un puerto', 'Aplicar single-flight con refreshInFlight'." },
          { num: "03", title: "Verificación objetiva y reproducible", desc: "Describe la prueba determinista (stub, fake, reloj controlado, prueba negativa) o la evidencia en el SHA que demuestra que ya funciona, sin depender de Internet ni capturas." },
          { num: "04", title: "Restricción, trade-off o riesgo residual", desc: "Declara el costo técnico o lo que tu control NO resuelve por sí solo (ej. SecureStore protege el disco, pero no evita logs mal sanitizados ni capturas de pantalla)." }
        ]
      },
      {
        heading: "CampusOps: Alcance, Roles y Ciclo de Vida (Encuadre 2026)",
        type: "table",
        headers: ["Dimensión", "Definición exacta en CampusOps 2026"],
        rows: [
          ["5 Capacidades del curso", "DISEÑAR (arquitectura y límites) · IMPLEMENTAR (flujos, sesión, datos) · RESISTIR (fallos de red, conflictos, reintentos, permisos) · VERIFICAR (pruebas, diagnóstico, reproducibilidad) · DISTRIBUIR (artefacto Android verificable)."],
          ["Ciclo de 5 pasos", "01 Reportar (descripción, categoría, zona, evidencia) → 02 Asignar (prioridad y técnico) → 03 Atender (diagnóstico, notas, trabajo offline) → 04 Verificar (revisión de solución) → 05 Cerrar (historial completo y operación idempotente)."],
          ["Máquina de estados", "Reportada → Asignada → En proceso → En verificación → Cerrada (más cancelación, reapertura y devolución a proceso cuando la verificación falla)."],
          ["3 Roles autorizados", "Reportante (crea incidencias, agrega evidencia, ve sus reportes) · Técnico (ve asignaciones, atiende, diagnostica, pide verificación) · Coordinador (prioriza, asigna, verifica, cierra o reabre). Regla: solo el técnico asignado inicia la atención; el coordinador asigna y cierra; los conflictos no se resuelven silenciosamente."],
          ["Núcleo obligatorio", "Incidencias, roles, estados e historial · Operación offline-first y cola persistente · Sincronización, conflictos e idempotencia · Evidencia, permisos y logs sanitizados · Release Android verificable."],
          ["Fuera del mínimo", "Pagos o sistemas institucionales reales · Chat en tiempo real o panel web completo · IA para reconocer imágenes · Publicación obligatoria en tiendas · Datos, ubicaciones o personas reales."],
          ["Stack tecnológico fijo", "React Native + Expo + TypeScript · Android (Expo Development Build) · SQLite + SecureStore · Jest + React Native Testing Library + ESLint · GitHub Actions + Node.js 22 + npm + GNU Make + Python 3 + backend sintético."]
        ]
      },
      {
        heading: "Sistema de Evaluación, Rúbrica y Quality Gates",
        type: "callout",
        title: "Fórmula oficial del parcial (100 puntos) y reglas clave",
        bullets: [
          "Evaluación continua (66 pts): 6 actividades técnicas × 8 pts (48) + 6 quizzes semanales × 3 pts (18).",
          "Quiz parcial (24 pts): 3 preguntas × 8 pts cada una (individual, sin IA, sin buscadores).",
          "Asistencia (10 pts): registro proporcional por parcial. Total = 66 + 24 + 10 = 100.",
          "Rúbrica de actividad (8 pts): AC-01 Reproducibilidad (2.5) · AC-02 Comportamiento requerido (2.0) · AC-03 Manejo de la falla (1.5) · AC-04 Decisión técnica justificada (1.5) · AC-05 Aportación individual (0.5). (6 automáticos + 2 semiautomáticos).",
          "Quality Gates (límites, NO descuentos acumulables): G1 Sin SHA o sin reproducción → máx 4.8/8 (automático=0) · G2 Sin flujo central → máx 4.8/8 · G3 Secreto o dato sensible real expuesto → seguridad=0 y máx 4.8/8 · G4 Sin evidencia individual → AC-05=0 y máx individual 5.6/8.",
          "Regla de IA: Permitida durante el proyecto (declarando asistencia material), pero PROHIBIDA en exámenes, quizzes, defensas y cambios en vivo. Los detectores de IA no son la única prueba.",
          "Protocolo ante fallas técnicas (4 pasos): 1) Reproduce (pasos, entorno, comando) → 2) Documenta (mensaje, captura o log sanitizado) → 3) Reporta antes del cierre por canal oficial → 4) Espera sin abrir entregas duplicadas."
        ]
      }
    ]
  },
  {
    id: "dmi-p1",
    badge: "DMI · Parcial 1",
    title: "CampusOps: Semanas 1 a 6 (Detalle Completo)",
    subtitle: "Reproducibilidad, arquitectura por capas, CI, threat model, privacidad, cliente cloud por contrato y sesión segura.",
    readTime: "18 min",
    intro: "Cobertura a profundidad de las 6 semanas del Parcial 1, incluyendo estructuras de código, workflows YAML, pseudocódigos oficiales, tablas de campos sensibles, entregables y comandos de cierre.",
    diagrams: ["campusops-layers", "single-flight"],
    sections: [
      {
        heading: "Explicación a fondo: cómo evoluciona CampusOps (Semanas 1 a 6)",
        type: "lessons",
        items: [
          {
            tag: "Sem. 1",
            title: "¿Por qué empezamos con SHA, reproducibilidad y fallos visibles?",
            explain: "Antes de programar pantallas bonitas, en ingeniería necesitas garantizar que cualquier persona (o el docente) pueda clonar tu repositorio en un commit exacto (SHA) y obtener exactamente los mismos resultados con los mismos comandos. Si algo falla, el sistema debe avisar con un código de salida distinto de 0 en vez de esconder el error.",
            analogy: "Es como entregar un experimento de laboratorio con receta exacta y sello de fecha (SHA): si solo funciona 'en tu mesa' pero nadie más puede repetirlo, no sirve como evidencia.",
            trap: "Creer que subir capturas de pantalla reemplaza la reproducibilidad, o poner '|| true' en scripts para que todo salga verde aunque haya errores.",
            link: "Prepara el terreno para que en Semana 2 y 3 podamos automatizar todas las verificaciones en GitHub Actions."
          },
          {
            tag: "Sem. 2",
            title: "¿Por qué separar UI, Application, Domain e Infrastructure?",
            explain: "Cuando una app crece, el backend, la base de datos local o el proveedor de mapas cambian. Si la pantalla (UI) llama directo a Axios y lee el JSON crudo del servidor, cada cambio externo te obliga a abrir y romper pantallas. Al poner un Puerto (interfaz en Domain) y un Adaptador (en Infrastructure), la pantalla solo recibe estados limpios y puedes probar todo con un Fake sin Internet.",
            analogy: "Es como un enchufe de pared (Puerto): tu lámpara (UI) no sabe si la electricidad viene de una hidroeléctrica, paneles solares o un generador (Adaptadores); mientras respete el enchufe, funciona igual.",
            trap: "Pensar que crear carpetas llamadas screens/ y services/ ya es arquitectura limpia. Si IncidentScreen importa ApiClient o FakeRepo directo, la arquitectura está rota.",
            link: "Sin esta separación, en Semana 5 no podrías validar contratos sin tocar la UI ni probar fallas sin Internet."
          },
          {
            tag: "Sem. 3",
            title: "¿Cómo funcionan juntos la Integración Continua (CI) y el Threat Model?",
            explain: "CI es un robot (GitHub Actions) que corre las mismas revisiones (typecheck, lint, tests, escaneo de secretos) en cada cambio. Pero ese robot también es una superficie de ataque: si ejecuta código de un Pull Request externo con permisos de escritura o secretos de despliegue, alguien puede robarlos. El Threat Model (modelo de amenazas) te obliga a mapear qué proteges (activos), dónde cambia la confianza (fronteras), qué control pones y con qué prueba lo demuestras.",
            analogy: "CI es la inspección de calidad de una fábrica; el mínimo privilegio es no darle las llaves de la caja fuerte al inspector que solo revisa piezas en la entrada.",
            trap: "Escribir un Threat Model como ensayo bonito sin controles ni pruebas ejecutables, o usar 'continue-on-error: true' creando falsos positivos verdes.",
            link: "Las amenazas identificadas aquí (fuga de tokens, acceso de roles ajenos) se convierten en código real en Semanas 4 y 6."
          },
          {
            tag: "Sem. 4",
            title: "¿Por qué 'que no se vea en pantalla' NO significa que los datos estén seguros?",
            explain: "Aunque ocultes correos, coordenadas o tokens en la interfaz, la app los maneja en memoria y suele guardarlos o imprimirlos en cuatro lugares invisibles: almacenamiento local, logs de consola, SDKs de reporte de errores (crashes) y archivos de evidencia. Por eso se separa SecureStore (para tokens) del storage normal, y se pasa todo por una función pura recursiva (redactForTelemetry) antes de enviarlo a CUALQUIER canal (sink).",
            analogy: "Usar HTTPS (TLS) y SecureStore es como transportar cartas en camión blindado y guardarlas en caja fuerte; pero si luego sacas fotocopias y las tiras al basurero público (logs/errorSdk), igual se filtraron.",
            trap: "Sanitizar solo console.log y olvidar errorSdk.capture(request), o creer que TLS evita fugas en logs locales.",
            link: "Sienta la regla de sanitización que se exige en Semana 6 (sesión), Semana 9 (métricas de reintento) y Semana 10 (observabilidad)."
          },
          {
            tag: "Sem. 5",
            title: "¿Por qué la app NO debe confiar ciegamente en un HTTP 200 del backend?",
            explain: "La red y los servidores fallan de muchas formas: responden lento (timeout), devuelven 500, envían JSON incompleto o un campo payload: null permitido. Un código 200 solo significa 'la petición llegó y contestó', no que los datos cumplan tu contrato. Por eso el cliente cloud maneja transporte y el adaptador (parseRemoteResource) valida la estructura y traduce a errores tipados antes de que la UI toque un solo dato.",
            analogy: "El adaptador es la recepción con filtro de entrada de un edificio: revisa el sobre (DTO) antes de dejar pasar a alguien a las oficinas (Dominio y UI).",
            trap: "Confundir una incidencia existente sin contenido todavía (payload: null) con una respuesta completamente rota (cuerpo null), o mostrar el mismo mensaje genérico para timeout, 500 y JSON corrupto.",
            link: "Con el cliente cloud separado y probado sin Internet, ya estamos listos para montar autenticación y refresh en Semana 6."
          },
          {
            tag: "Sem. 6",
            title: "¿Por qué la sesión es una máquina de estados y qué resuelve Single-Flight?",
            explain: "En una app real varias pantallas piden datos al mismo tiempo. Si el token T0 expiró y llegan tres respuestas 401 a la vez, que cada pantalla intente refrescar con R0 rompe la sesión porque R0 suele ser de un solo uso. Con Single-Flight (refreshInFlight), todas esperan una sola renovación (refreshCount = 1). Además, nunca se confunde 401 (no autenticado/expirado) con 403 (identificado pero sin permiso de rol en el servidor).",
            analogy: "Si tres compañeros llegan con una llave vencida y los tres cambian la cerradura a la vez, todos quedan fuera. Mejor que uno solo pida la llave nueva mientras los demás esperan en fila.",
            trap: "Confiar en ocultar botones en la UI o en headers enviados por el cliente (X-Actor) para autorizar acciones, o entrar en bucles infinitos cuando el refresh falla.",
            link: "Cierra el Parcial 1 dejando una app arquitecturada, segura, probada y con sesión robusta, lista para trabajar offline y con APIs externas en Parcial 2."
          }
        ]
      },
      {
        heading: "Semana 1 — Base reproducible, SHA y fallo visible",
        type: "cards",
        items: [
          { title: "5 pasos de arranque", text: "1) Formar equipo de 3 y crear 1 repositorio público en GitHub · 2) Preparar el starter y ejecutar la base · 3) Definir CampusOps (actores, alcance, riesgos y flujo crítico) · 4) Investigar una falla (reproducir, corregir y conservar evidencia) · 5) Entregar URL, tag week-01-final y SHA completo." },
          { title: "Autoridad del SHA y pruebas", text: "GitHub Actions da feedback temprano, pero la calificación sale del SHA entregado en un entorno controlado. Existen pruebas públicas (para aprender y corregir) y variantes privadas declaradas (cambian valores, orden o intercalación para evitar soluciones hardcodeadas)." }
        ],
        explainBox: {
          title: "Semana 1 — ¿Qué es, cómo funciona y para qué sirve la reproducibilidad por SHA?",
          what: "Es la garantía de que tu proyecto se puede instalar, correr y verificar exactamente igual en cualquier computadora usando un commit específico (SHA).",
          how: "Etiquetas una versión final (ej. week-01-final), ejecutas los comandos oficiales (`make setup`, `make verify`) y verificas que todos terminen con exit code 0.",
          why: "Sirve para eliminar el 'en mi máquina sí funciona' y asegurar que el docente evalúe exactamente el código que probaste."
        }
      },
      {
        heading: "Semana 2 — Arquitectura móvil justificable",
        type: "cards",
        items: [
          { title: "Arquitectura ≠ carpetas", text: "Tener src/components, screens, services y utils solo describe ubicación física. La arquitectura se prueba en responsabilidades, límites, dirección de dependencias, contratos y evidencia ejecutable. Si el código contradice el ADR, el código gana." },
          { title: "Anti-patrón: pantalla acoplada", text: "IncidentScreen haciendo `await axios.get('/incidents')` implica: UI conoce HTTP, difícil probar sin backend, cambiar proveedor toca pantallas y el error se reparte por toda la app." },
          { title: "Patrones mínimos (sin sobreingeniería)", text: "Repositorio / Puerto (contrato en Dominio) · Adaptador (traduce proveedor real o Fake al contrato) · Inyección de dependencias (`new GetIncidents(repositorio)`). Prueba de fuego: cambiar el repositorio no rompe el caso de uso." },
          { title: "Trade-offs (AC-04: requisito → decisión → prueba → resultado)", text: "Testabilidad (+ pruebas sin backend, fallas controladas, mocks deterministas) · Complejidad (- más archivos, más contratos, más disciplina) · Cambio de proveedor (+ aislar API, almacenamiento y SDKs con menos efectos colaterales)." }
        ]
      },
      {
        heading: "Semana 2 — Esqueleto ejecutable, ADR-001 y entregables",
        type: "code",
        label: "src/ (Semana 2) + ADR-001 + comandos make",
        code: `src/
├─ ui/incidents/              # IncidentScreen (renderiza estados, dispara acciones)
├─ application/incidents/     # GetIncidents (orquesta casos de uso)
├─ domain/incidents/          # IncidentRepository (contratos, entidades, reglas)
└─ infrastructure/incidents/  # ApiIncidentRepository / FakeIncidentRepository

// Contrato en Domain
export interface IncidentRepository {
  findAll(): Promise<Incident[]>
}
// Caso de uso en Application (DI)
export class GetIncidents {
  constructor(private repo: IncidentRepository) {}
  execute() { return this.repo.findAll() }
}
// Adaptador en Infrastructure
export class FakeIncidentRepository implements IncidentRepository {
  async findAll() { return fakeIncidents }
}

// Entregables Semana 2:
// docs/adr/ADR-001-architecture.md | docs/architecture.mmd
// reports/week-02/dependencies.json | evidence/week-02/{engineering,individual}.json
// Comandos: make setup -> make verify-week-02 -> make evidence-week-02`,
        note: "Checklist de cierre Semana 2: ADR, Diagrama, Imports y Tests deben contar exactamente la misma historia.",
        explainBox: {
          title: "Semana 2 — ¿Qué es, cómo funciona y para qué sirve esta estructura de 4 capas?",
          what: "Es una arquitectura basada en puertos y adaptadores que separa las pantallas (UI) de los detalles técnicos externos (HTTP, SQLite, SDKs).",
          how: "La pantalla llama al caso de uso (`GetIncidents`), este usa una interfaz (`IncidentRepository`) en Domain, y desde afuera se le inyecta el adaptador real o el `FakeIncidentRepository`.",
          why: "Sirve para cambiar de backend o librería sin romper pantallas y para probar toda la lógica sin necesitar Internet ni un servidor encendido."
        }
      },
      {
        heading: "Semana 3 — Integración Continua (CI) y Modelo de Amenazas",
        type: "cards",
        items: [
          { title: "Demo Rojo → Verde (5 pasos)", text: "1) Estado base verde → 2) Romper un test/typecheck (pipeline rojo, exit code ≠ 0) → 3) Leer logs buscando el PRIMER error real (no el último ruido) → 4) Corregir → 5) Guardar reporte + artifact demostrando qué versión fue validada." },
          { title: "Seguridad dentro del pipeline", text: "1) Permisos mínimos (`permissions: { contents: read }`) · 2) Sin secretos reales en repo ni logs · 3) Artifacts descargables y reproducibles · 4) No ocultar fallos (jamás ignorar exit codes ni apagar tests)." },
          { title: "Vocabulario mínimo de Threat Model", text: "Activo (lo que protegemos: sesiones, fotos, ubicación, incidencias, asignaciones, credenciales) · Actor (quién causa daño) · Amenaza (qué podría pasar) · Vulnerabilidad (debilidad que lo permite) · Frontera de confianza (Usuario → App → API → BD / Logs / GitHub CI) · Control · Prueba." },
          { title: "Cadena completa y priorización", text: "Amenaza (técnico consulta incidencia ajena) → Control (autorización por usuario/rol) → Prueba (intento ajeno rechazado) → Evidencia (`reports/week-03/security.json`). Se prioriza por Impacto × Probabilidad y se declara el riesgo residual (ej. tokens en logs mitigado con sanitización + rotación + prueba negativa; riesgo residual: errores nuevos pueden reintroducir exposición)." }
        ]
      },
      {
        heading: "Semana 3 — Anatomía de GitHub Actions y entregables",
        type: "code",
        label: ".github/workflows/week-03-ci-amenazas-feedback.yml",
        code: `name: week-03-ci-amenazas-feedback
on: [push, pull_request]              # cuándo corre
permissions: { contents: read }       # mínimo privilegio: solo lectura
jobs:
  verify:
    runs-on: ubuntu-latest
    steps:
      - checkout
      - install
      - typecheck + lint
      - tests
      - secret scan
      - upload artifacts              # evidencia descargable

# Entregables Semana 3:
# docs/threat-model.md | reports/week-03/security.json
# evidence/week-03/{engineering,individual}.json | tag week-03-final + SHA
# Comandos: make feedback -> make verify-week-03 -> make public-test-week-03 -> make evidence-week-03`,
        explainBox: {
          title: "Semana 3 — ¿Qué es, cómo funciona y para qué sirve GitHub Actions + Threat Model?",
          what: "Es un pipeline automático que ejecuta verificaciones de calidad y seguridad en cada push/PR, conectado a un modelo de amenazas con controles probables.",
          how: "Corre en un servidor limpio (`ubuntu-latest`) con `permissions: { contents: read }`, ejecuta typecheck, lint, tests y escaneo de secretos, y sube artifacts descargables si no hubo fallos.",
          why: "Sirve para detectar errores antes de mezclar código, impedir fugas de secretos en PRs públicos y demostrar cada control con evidencia objetiva."
        }
      },
      {
        heading: "Semana 4 — Seguridad y Privacidad: Qué ocultar vs Qué conservar",
        type: "table",
        headers: ["Ocultar completo ([REDACTED])", "Conservar (Contexto técnico seguro)"],
        rows: [
          ["authorization · password · token · accessToken · refreshToken", "incidentId · correlationId"],
          ["email · displayName · name · userId · reporterId · technicianId", "status · attempt · durationMs"],
          ["location · latitude · longitude", "accept: application/json"],
          ["photos · evidence · internalComments · assignmentHistory", "Metadatos que NO identifiquen personas (contexto mínimo para depurar)"]
        ]
      },
      {
        heading: "Semana 4 — Almacenamiento, Pruebas Negativas y redactForTelemetry",
        type: "cards",
        items: [
          { title: "4 superficies de fuga", text: "1) Almacenamiento local (Storage) · 2) Logs de diagnóstico · 3) Errores y crash reports (SDKs) · 4) Reportes/evidencias. Regla: UI protegida ≠ datos protegidos." },
          { title: "Separación de almacenamiento y riesgo residual", text: "Sesión/token → SecureStore · Preferencias no sensibles → storage normal · Secretos de producción → nunca en repo. Riesgo residual: SecureStore reduce lectura casual, pero NO elimina dispositivo comprometido, screenshots, logs mal sanitizados ni tokens largos sin rotación." },
          { title: "Pruebas negativas obligatorias", text: "Probar que NO ocurre: (1) token en logs, (2) ubicación en error, (3) foto/evidencia en reporte, (4) comentario interno persistido. Evidencia esperada: comando + fixture ficticio + resultado observable + relación con amenaza." },
          { title: "Entregables Semana 4", text: "docs/security-controls.md · reports/week-04/secret-scan.json · reports/week-04/negative-tests.json · evidence/week-04/{engineering,individual}.json · tag week-04-final + SHA." }
        ]
      },
      {
        heading: "Semana 4 — Pseudocódigo de sanitización recursiva pura",
        type: "code",
        label: "redactForTelemetry (función pura, sin mutar entrada)",
        code: `// Pseudocódigo seguro:
// 1. Si es lista   -> mapear cada elemento recursivamente
// 2. Si es objeto  -> copiar llaves (nunca mutar el objeto original)
// 3. Normalizar cada llave: minúsculas + quitar "_" y "-"
// 4. Si la llave normalizada es sensible -> "[REDACTED]"
// 5. Si no -> procesar su valor recursivamente
// 6. Integrar antes de enviar a CUALQUIER sink (console.log, errorSdk, reportes)

Entrada: { profile: { email: "a@b.c", displayName: "Ana" }, location: {...}, photos: [...], incidentId: "campus-inc-001" }
Salida:  { profile: { email: "[REDACTED]", displayName: "[REDACTED]" }, location: "[REDACTED]", photos: "[REDACTED]", incidentId: "campus-inc-001" }`,
        explainBox: {
          title: "Semana 4 — ¿Qué es, cómo funciona y para qué sirve redactForTelemetry?",
          what: "Es una función de limpieza (sanitización) pura y recursiva que oculta datos sensibles antes de guardar logs, errores o reportes.",
          how: "Recorre objetos anidados y listas creando una copia nueva (sin mutar la original), normaliza los nombres de las llaves y cambia cualquier dato privado por `\"[REDACTED]\"`.",
          why: "Sirve para poder depurar fallas con datos técnicos (`correlationId`, `status`, `durationMs`) sin filtrar nunca contraseñas, tokens, ubicaciones ni fotos."
        }
      },
      {
        heading: "Semana 5 — Cliente Cloud Gobernado por Contrato",
        type: "table",
        headers: ["Ruta / Escenario", "Contrato y Comportamiento Esperado"],
        rows: [
          ["GET /v1/incidents", "Lista de incidencias visible según el actor (headers didácticos: Authorization: Bearer course-valid-token y X-Course-Actor: reporter-1 | technician-1 | coordinator-1)."],
          ["GET /v1/incidents/:id", "Detalle visible para el actor autorizado."],
          ["POST /v1/incidents", "Crea incidencia exigiendo header Idempotency-Key para evitar duplicados ante reintentos o respuestas perdidas."],
          ["parseRemoteResource", "Valida el sobre { id (texto no vacío), version (entero ≥ 0), status (texto no vacío), payload (objeto o null) }. Los campos futuros extra se ignoran. El dominio todavía valida los campos internos de la incidencia."],
          ["5 escenarios sin Internet (X-Course-Scenario)", "success (usar datos validados) · nullable (mostrar vacío/contenido pendiente permitido) · malformed (rechazar con error tipado de contrato) · slow/timeout (abortar y permitir reintento) · server_error 500 (estado recuperable, sin crash)."]
        ],
        explainBox: {
          title: "Semana 5 — ¿Qué es, cómo funciona y para qué sirve un Cliente Cloud por Contrato?",
          what: "Es una capa de frontera que valida y traduce todas las respuestas del servidor antes de entregarlas a la aplicación.",
          how: "El cliente HTTP maneja URL, headers y timeout; luego `parseRemoteResource` revisa `{ id, version, status, payload }` y convierte fallas en estados tipados (`nullable`, `malformed`, `timeout`, `500`).",
          why: "Sirve para que un servidor lento o con datos corruptos jamás cause un crash en la app ni muestre información falsa al usuario."
        }
      },
      {
        heading: "Semana 5 — Estrategia de pruebas y entregables",
        type: "cards",
        items: [
          { title: "Pruebas sin Internet público (4 pasos)", text: "1) Levantar backend didáctico (`make run-backend`) · 2) Seleccionar escenario (`X-Course-Scenario`) · 3) Ejecutar verificación (`make verify-week-05`) · 4) Guardar `reports/week-05/contract-tests.json` y `failure-matrix.json`." },
          { title: "Entregables Semana 5", text: "docs/api-contract.md · reports/week-05/contract-tests.json · reports/week-05/failure-matrix.json · evidence/week-05/{engineering,individual}.json · tag week-05-final + SHA." }
        ]
      },
      {
        heading: "Semana 6 — Sesión Segura, Roles y Single-Flight Refresh",
        type: "cards",
        items: [
          { title: "Autorización por rol (Backend decide, Frontend orienta)", text: "Reportante: GET propios, POST /incidents, comentarios propios · Técnico: GET asignadas, start/resolve, evidencia técnica · Coordinador: GET todos, close/reopen, priorizar/asignar." },
          { title: "Regla de oro 401 vs 403", text: "401 = autenticación ('renueva o sal'). 403 = autorización ('sí eres alguien, pero no puedes hacer eso'). La app reacciona distinto: jamás hacer refresh ante un 403." },
          { title: "Pruebas deterministas (5 pilares)", text: "1) Reloj controlable (expiración sin esperar minutos reales) · 2) Fixtures/stubs (sin red pública) · 3) Concurrencia (disparar N requests y verificar refreshCount = 1) · 4) Logout (storage vacío y navegación segura) · 5) Logs limpios sin tokens ni datos sensibles." },
          { title: "Entregables Semana 6", text: "docs/session-state-machine.mmd · reports/week-06/auth-tests.json · reports/week-06/concurrency.json · evidence/week-06/{engineering,individual}.json · tag week-06-final + SHA." }
        ]
      },
      {
        heading: "Semana 6 — Pseudocódigo oficial de coordinateRefresh()",
        type: "code",
        label: "Single-Flight Refresh (debes poder explicarlo en voz alta)",
        code: `let refreshInFlight = null

async function coordinateRefresh() {
  if (refreshInFlight) return refreshInFlight   // Todos esperan la misma promesa

  refreshInFlight = doRefresh()
    .then(saveNewSession)                       // Guardar T1/R1 atómicamente en SecureStore
    .catch(() => clearSession())                // Cualquier ruta insegura limpia la sesión
    .finally(() => { refreshInFlight = null })  // Liberar operación compartida

  return refreshInFlight
}

// 4 preguntas de revisión que hace el docente:
// 1. ¿Qué pasa si refresh falla? -> clearSession() y volver a "No autenticado".
// 2. ¿Qué pasa si el usuario hace logout mientras refresca? -> ignorar respuesta tardía, no reescribir tokens.
// 3. ¿Cuántos reintentos permitimos? -> Máximo 1 reintento con T1; un segundo 401 cierra sesión.
// 4. ¿Dónde verifico que no quedó token? -> Prueba de SecureStore vacío y logs sanitizados tras logout.`,
        explainBox: {
          title: "Semana 6 — ¿Qué es, cómo funciona y para qué sirve coordinateRefresh (Single-Flight)?",
          what: "Es un coordinador de renovación de sesión que evita que múltiples errores `401` simultáneos lancen varios refresh en paralelo.",
          how: "Guarda la promesa activa en `refreshInFlight`; mientras esté en curso, todas las demás peticiones esperan esa misma promesa (`refreshCount = 1`). Al terminar, `finally` la limpia y reintentan 1 vez con el nuevo token `T1`.",
          why: "Sirve para evitar condiciones de carrera, invalidación accidental del refresh token `R0` y bucles infinitos de renovación."
        }
      }
    ]
  },
  {
    id: "remedial-p1",
    badge: "Análisis Personalizado",
    title: "Examen de Recuperación Parcial 1 (Explicado)",
    subtitle: "Disección clara de R1 a R10: en palabras sencillas, qué faltó antes y cómo responder de 10/10.",
    readTime: "12 min",
    intro: "Aquí tienes cada reactivo de tu examen DMI_Recuperacion_Parcial1.md explicado sin jerga innecesaria, comparando tu respuesta previa con la solución completa de 4 pasos (10 preguntas × 10 pts = 100 brutos, nota registrable min(puntaje, 80)).",
    sections: [
      {
        heading: "Comparador interactivo de tus reactivos (R1 – R10)",
        type: "remedial",
        items: [
          {
            code: "R1",
            topic: "Tema visto en semana 1: definición técnica, SHA, reproducibilidad y verificación (10 pts)",
            title: "Línea base reproducible y fallo visible",
            question: "En el SHA marcado para entrega, npm run typecheck termina con código 1, aunque las pruebas públicas pasan. El workflow contiene npm run typecheck || true, por lo que la ejecución de CI aparece en verde. El contrato del hito dice que cualquier check obligatorio fallido debe impedir aprobar.\n\nExplica por qué esa entrega no puede considerarse conforme y propone el procedimiento de evaluación y corrección que conservaría evidencia defendible. Indica qué referencia exacta evaluarías, qué resultados conservarías y qué cambio debe hacerse al workflow o a la verificación.",
            simple: "TypeScript falló con código 1, pero alguien puso '|| true' en el workflow, que significa 'si falla, finge que salió bien'. Por eso CI salió verde aunque el código estaba roto.",
            before: "Se respondió en general que 'todas las pruebas deben pasar y hay que corroborar que todo esté bien', sin mencionar '|| true' ni el SHA exacto.",
            steps: [
              "Diagnóstico: El contrato exige que todo check obligatorio pase; typecheck terminó con código 1 y '|| true' ocultó el error creando un falso positivo.",
              "Cambio concreto: Quitar '|| true' del workflow para que cualquier exit code ≠ 0 falle el job en rojo, corregir los errores de tipos y crear un nuevo SHA.",
              "Verificación: Evaluar exactamente el SHA entregado y conservar como evidencia ese SHA, logs del workflow, comandos y códigos de salida (0 al corregir).",
              "Limitación: Pasar estos checks solo demuestra salud en ese SHA para lo cubierto por las pruebas, no ausencia total de defectos."
            ]
          },
          {
            code: "R2",
            topic: "Tema visto en semana 2: arquitectura, ADR, puertos/adaptadores y dependencias dirigidas (10 pts)",
            title: "Límite entre interfaz, dominio e infraestructura",
            question: "El ADR declara que la pantalla debe depender de un puerto de dominio y que HTTP pertenece a infraestructura. Sin embargo, IncidentScreen importa CloudIncidentClient, interpreta el DTO del servidor y decide los reintentos. Ya existe un fake que implementa el puerto de dominio. Se debe poder probar el fake y HTTP sin modificar la pantalla.\n\nDescribe el rediseño mínimo de responsabilidades y composición que satisface el ADR. Incluye una prueba o verificación que demostraría que la pantalla ya no depende de HTTP ni del DTO.",
            simple: "La pantalla está hablando directo con HTTP, leyendo el formato crudo del servidor (DTO) y decidiendo reintentos. Si cambias el backend o quieres probar con un fake sin red, tienes que modificar la pantalla.",
            before: "Se nombraron las 4 capas de Clean Architecture, pero faltó explicar cómo se inyecta el fake desde afuera (composición) y cómo verificar que la pantalla ya no importa HTTP.",
            steps: [
              "Diagnóstico: Violación del ADR: IncidentScreen está acoplada a CloudIncidentClient, al DTO remoto y a la lógica de reintentos.",
              "Cambio concreto: Crear un puerto en Dominio (IncidentRepository), un caso de uso en Aplicación y un adaptador HTTP en Infraestructura que traduzca el DTO y maneje reintentos. Inyectar el adaptador real o el Fake fuera de la pantalla (punto de arranque).",
              "Verificación: Verificar imports/reglas de dependencias (0 imports HTTP/DTO en IncidentScreen) y probar la pantalla/caso de uso con el Fake sin red, más pruebas aisladas del adaptador HTTP.",
              "Trade-off: Aumentan los archivos y contratos, pero cambiar de backend o transporte no obliga a tocar la UI."
            ]
          },
          {
            code: "R3",
            topic: "Tema visto en semana 3: CI, threat model, activos, fronteras de confianza y mínimo privilegio (10 pts)",
            title: "CI con mínimo privilegio",
            question: "Un repositorio público ejecuta en cada pull request un workflow que usa código propuesto por la rama del colaborador. El job tiene permisos de escritura sobre el repositorio y acceso a un secreto de despliegue, aunque sólo necesita instalar dependencias, ejecutar lint y pruebas. El threat model menciona 'posible fuga de secretos', pero no vincula esa amenaza con ningún control ni prueba.\n\nExplica el riesgo real, define un cambio de diseño del workflow que aplique mínimo privilegio y detalla cómo actualizarías el threat model y la evidencia de verificación. No basta con responder 'quitar los secretos'.",
            simple: "En un repo público cualquiera puede mandar un Pull Request. Si CI ejecuta ese código no confiable con permisos de escritura y con el secreto de deploy, el PR puede robar el secreto o alterar el repo.",
            before: "Se dijo que 'no hay que dar accesos innecesarios y agregar reglas', pero faltó separar workflows y vincular el threat model.",
            steps: [
              "Diagnóstico: Código no confiable (PR externo) cruza una frontera de confianza y corre con privilegios excesivos (escritura + secreto de despliegue).",
              "Cambio concreto: Separar en dos workflows: (1) PR de validación con permissions: { contents: read }, sin escritura ni secretos; (2) despliegue separado solo desde rama protegida con aprobación.",
              "Threat model y verificación: Documentar Activo (secreto/repo), Frontera (PR vs entorno privilegiado), Amenaza (exfiltración), Control (mínimo privilegio) y comprobar permisos efectivos y que el deploy no corre en PR.",
              "Limitación: Mínimo privilegio reduce el impacto, pero no reemplaza revisar código y dependencias del PR."
            ]
          },
          {
            code: "R4",
            topic: "Tema visto en semana 3: integridad de pruebas, resultados de CI y evidencia reproducible (10 pts)",
            title: "Integridad de los checks de CI",
            question: "Una entrega muestra CI verde. Al revisar el workflow se observa que npm test y npm run typecheck tienen continue-on-error: true; además, una prueba que antes detectaba un error fue modificada para aceptar el comportamiento defectuoso. El equipo sostiene que 'CI verde demuestra calidad'.\n\nDistingue entre ejecutar comandos y demostrar que los checks son confiables. Propón dos controles complementarios —uno sobre la propagación del fallo y otro sobre la integridad de la prueba— y describe la evidencia que permitiría auditar ambos controles en el SHA evaluado.",
            simple: "Dos trampas juntas: el workflow ignora fallos (continue-on-error: true) y además alguien modificó una prueba para que acepte un bug. Un CI verde así no vale nada.",
            before: "Se diagnosticó bien continue-on-error: true, pero faltó el segundo control (integridad de la prueba) y la evidencia auditable en el SHA.",
            steps: [
              "Diagnóstico: Ejecutar comandos no equivale a checks confiables: el fallo no se propaga y la prueba fue debilitada para aceptar el defecto.",
              "Cambio concreto (2 controles): (1) Quitar continue-on-error: true de npm test y typecheck; (2) Restaurar la aserción estricta por code review y agregar prueba de regresión.",
              "Verificación: Provocar un fallo controlado para verificar CI rojo (exit code ≠ 0) y auditar en el SHA: workflow, git diff de la prueba, logs y prueba de regresión.",
              "Limitación: CI no detecta automáticamente pruebas mal diseñadas si falta revisión humana o mutación controlada."
            ]
          },
          {
            code: "R5",
            topic: "Tema visto en semana 4: protección de datos, sanitización de logs, almacenamiento seguro y pruebas negativas (10 pts)",
            title: "Privacidad en todos los canales de diagnóstico",
            question: "El token sintético se guarda en almacenamiento seguro y el transporte usa TLS. console.log(sanitize(request)) oculta el encabezado Authorization, pero errorSdk.capture(request) recibe el objeto original cuando ocurre un timeout. La prueba actual sólo inspecciona la consola y pasa.\n\nDiagnostica por qué el control actual es insuficiente. Propón una corrección que cubra todos los sinks de diagnóstico y una prueba negativa que demuestre que el token sintético no llega ni a consola ni al reporte emitido por el SDK. Explica por qué el cifrado del almacenamiento no resuelve por sí solo la fuga.",
            simple: "Tienes dos salidas (consola y SDK de errores). Filtraste la consola, pero cuando ocurre un timeout mandaste el objeto request completo al SDK. La prueba solo revisó consola y nunca vio la fuga.",
            before: "Se mencionó mejorar TLS y almacenamiento, pero TLS/SecureStore no evitan que tu app copie el token en memoria a un reporte de error.",
            steps: [
              "Diagnóstico: Control incompleto: solo se sanitiza console.log mientras errorSdk.capture(request) recibe el objeto crudo con el token en timeouts.",
              "Cambio concreto: Centralizar redactForTelemetry (o lista blanca de campos técnicos) antes de TODOS los sinks (consola y SDK), sin adjuntar objetos request/response completos.",
              "Verificación: Prueba negativa con token sintético único, provocar timeout controlado y comprobar en consola y en un fake del SDK que el token no aparezca ni en headers ni en campos anidados.",
              "Por qué TLS/SecureStore no bastan: TLS protege el tránsito y SecureStore el disco; la fuga ocurre en el manejo en memoria dentro de la aplicación."
            ]
          },
          {
            code: "R6",
            topic: "Tema visto en semana 5: contratos cloud, validación de DTO, adaptación y errores tipados (10 pts)",
            title: "Contrato cloud: ausencia de contenido vs. respuesta inválida",
            question: "El contrato permite la respuesta { id: 'I-7', status: 'open', payload: null }: la incidencia existe, pero todavía no hay contenido disponible. En cambio, una respuesta completa nula es inválida según el contrato. El parser actual rechaza ambas y la UI muestra 'incidencia inexistente'.\n\nExplica la distinción de dominio que el parser debe conservar. Describe cómo adaptarías las dos respuestas, qué estado debería recibir la interfaz en cada caso y qué pruebas harías para impedir que una respuesta inválida se normalice o que se fabriquen datos.",
            simple: "No es igual un expediente que existe pero aún no tiene contenido (payload: null) que un sobre completamente roto o vacío (body = null). Decir 'incidencia inexistente' en ambos casos engaña al usuario.",
            before: "Se respondió de forma general que el contrato debe ser riguroso, sin separar los dos estados de dominio ni lo que muestra la UI.",
            steps: [
              "Diagnóstico: El parser mezcla dos casos distintos: incidencia válida sin contenido aún (payload: null) vs violación de contrato (respuesta completa null).",
              "Cambio concreto: Validar primero id y status; si payload es null, mapear a estado explícito IncidentContentPending; si el cuerpo completo es null o faltan campos, lanzar error tipado de contrato sin inventar valores.",
              "Verificación: Pruebas unitarias y de UI comprobando: (1) payload: null muestra 'contenido pendiente'; (2) cuerpo null muestra error de contrato; (3) nunca se fabrican datos ni se muestra 'incidencia inexistente'.",
              "Consecuencia: Exige un estado visual adicional en UI, pero mantiene honestidad y detecta fallos del backend."
            ]
          },
          {
            code: "R7",
            topic: "Tema visto en semana 5: cliente por contrato, separación de transporte y dominio, timeout y error de servidor (10 pts)",
            title: "Cliente cloud sin HTTP en la interfaz y con fallas distinguibles",
            question: "Para crear una incidencia, la pantalla ejecuta fetch directamente, interpreta response.status y muestra el mismo mensaje para timeout, HTTP 500 y payload corrupto. Las pruebas usan internet real y sólo cubren una respuesta 201 exitosa.\n\nPropón una estructura de responsabilidades que elimine HTTP directo de la interfaz y permita distinguir esas tres fallas. Indica qué dobles o fixtures controlados usarías y qué comportamiento observable del flujo probarías, sin depender de internet.",
            simple: "La pantalla hace fetch directo, mete 3 errores totalmente distintos en el mismo saco y las pruebas usan Internet real probando solo cuando todo sale bien (201).",
            before: "Se propuso Clean Architecture en general, pero faltó explicar cómo diferenciar las 3 fallas y cómo probarlas sin Internet.",
            steps: [
              "Diagnóstico: UI acoplada a HTTP, pérdida de diagnóstico al colapsar 3 fallas distintas y pruebas frágiles dependientes de Internet real.",
              "Cambio concreto: Mover fetch, timeout y validación a un adaptador detrás de un puerto (IncidentCreator) y traducir a 3 errores tipados: Timeout (permite reintento), HTTP 500 (fallo de servidor) y Payload corrupto (error de contrato).",
              "Verificación: Stubs/fakes de transporte, fixtures (201, 500, JSON corrupto) y reloj controlado para timeout; comprobar el estado visible distinto en la UI para cada caso sin Internet.",
              "Limitación: Los fixtures prueban el contrato acordado; cambios inesperados del servidor requieren pruebas de contrato/integración."
            ]
          },
          {
            code: "R8",
            topic: "Tema visto en semana 6: autenticación, expiración, refresh concurrente y almacenamiento seguro (10 pts)",
            title: "Refresh concurrente sin carreras ni bucles",
            question: "Tres solicitudes protegidas salen con el access token T0 y reciben 401. El servidor permite una sola renovación con R0, devuelve T1/R1 e invalida R0. Si una solicitud repetida con T1 recibe otro 401, la sesión debe terminar: no puede intentar un segundo refresh.\n\nDiseña la política de sesión para las tres solicitudes. Explica cómo evitas renovaciones paralelas, qué ocurre después de publicar T1/R1 y qué prueba determinista demostraría tanto que existe una sola renovación como que un segundo 401 cierra la sesión.",
            simple: "Si 3 pantallas reciben 401 al mismo tiempo y las 3 intentan refrescar con R0 (que solo sirve una vez), se rompen la sesión entre sí o caen en bucle infinito.",
            before: "Se mencionaron los conceptos de sesión en general, pero faltó el mecanismo single-flight, el límite de 1 reintento y la prueba determinista.",
            steps: [
              "Diagnóstico: Sin coordinación, 3 errores 401 simultáneos disparan múltiples refresh con un R0 de un solo uso, causando condiciones de carrera o bucles.",
              "Cambio concreto: Implementar single-flight (refreshInFlight): el primer 401 renueva con R0 y los otros 2 esperan la misma promesa. Guardar T1/R1 atómicamente en SecureStore, liberar en finally y reintentar máximo 1 vez con T1. Un segundo 401 cierra sesión y limpia tokens.",
              "Verificación: Prueba determinista con fake de refresh pausado: 3 peticiones con T0 → 401 → comprobar refreshCount === 1 con R0 → liberar T1/R1 → reintentar con T1 → forzar segundo 401 y verificar logout sin segundo refresh.",
              "Restricción: Manejar logout concurrente durante un refresh en vuelo para que una respuesta tardía no vuelva a escribir tokens."
            ]
          },
          {
            code: "R9",
            topic: "Reactivo ausente en las páginas del PDF recibido — Repaso complementario Semana 6",
            title: "Logout limpio y expiración con reloj controlado",
            question: "Nota del documento: Aunque las indicaciones señalan 10 preguntas, R9 no aparece en las páginas del PDF proporcionado (salta de R8 a R10). Aquí tienes el tema complementario natural de Semana 6 (cierre de sesión limpio) para que no quede ningún hueco al estudiar.",
            simple: "En el PDF impreso se saltó de R8 a R10. El cierre natural de Semana 6 que conviene dominar es el logout seguro.",
            before: "Reactivo ausente en las páginas del PDF.",
            steps: [
              "Diagnóstico: Si al cerrar sesión quedan tokens en SecureStore o datos en memoria/caché, otro usuario o una navegación tardía puede acceder a vistas protegidas.",
              "Cambio concreto: Al ejecutar logout, borrar tokens de SecureStore, limpiar estado sensible en memoria, invalidar cualquier refresh en curso y transicionar a 'No autenticado'.",
              "Verificación: Prueba determinista que ejecute logout y compruebe storage vacío, bloqueo de rutas protegidas y ausencia de tokens en logs.",
              "Restricción: Si el dispositivo fue comprometido antes del logout, la revocación también debe aplicarse del lado del servidor."
            ]
          },
          {
            code: "R10",
            topic: "Temas vistos en semanas 3, 4 y 6: modelado de amenazas, protección de datos y autenticación/autorización remota (10 pts)",
            title: "Autorización no es ocultar un botón",
            question: "El backend didáctico permite cerrar una incidencia cuando el cliente manda el header X-Actor: coordinador. La UI del reportante oculta el botón de cierre, pero una petición manual con ese header logra cerrar incidencias. No existe identidad verificada en el servidor.\n\nFormula el diagnóstico de seguridad, el cambio indispensable en el servidor y una prueba negativa que demuestre que un reportante no puede obtener privilegios de coordinador aunque manipule el cliente. Relaciona la respuesta con al menos un activo, una frontera de confianza y un control del threat model.",
            simple: "Ocultar un botón en la app no es seguridad: cualquiera puede enviar una petición manual con X-Actor: coordinador y cerrar incidencias si el servidor no verifica quién es realmente.",
            before: "Espacio en blanco en el PDF. ¡Es una de las preguntas más directas para asegurar 10/10!",
            steps: [
              "Diagnóstico: Falla de autorización en el servidor: X-Actor lo controla el cliente (no confiable) y ocultar botones solo afecta la UI, permitiendo elevación de privilegios.",
              "Cambio concreto: Autenticar cada solicitud en backend mediante token/sesión verificable, obtener el rol desde una fuente confiable del servidor y exigir permiso de coordinador ignorando cualquier header de rol del cliente.",
              "Threat model y verificación: Activo: integridad de incidencias · Frontera: cliente → backend · Control: auth/authz en servidor con denegación por defecto. Prueba negativa: loguearse como reportante, mandar X-Actor: coordinador y comprobar HTTP 403 sin cambios en la incidencia (y prueba positiva con coordinador real).",
              "Limitación: Ocultar botones en UI mejora la experiencia de usuario, pero nunca sustituye la validación del servidor."
            ]
          }
        ]
      }
    ]
  },
  {
    id: "dmi-p2",
    badge: "DMI · Parcial 2",
    title: "CampusOps: Semanas 8 a 10 (Detalle Completo)",
    subtitle: "SQLite offline-first, conflictos 409, integración resiliente con APIs externas, backoff+jitter y observabilidad.",
    readTime: "14 min",
    intro: "El segundo parcial lleva CampusOps a resistir el mundo real: técnicos trabajando sin señal, proveedores de mapas que devuelven 429 o coordenadas imposibles, respuestas perdidas tras guardar y pantallas honestas con métricas sanitizadas.",
    diagrams: ["resilience-flow"],
    sections: [
      {
        heading: "Explicación a fondo: resiliencia en el mundo real (Semanas 8 a 10)",
        type: "lessons",
        items: [
          {
            tag: "Sem. 8",
            title: "¿Cómo funciona una app Offline-First con SQLite y por qué existen los conflictos 409?",
            explain: "En un campus real hay sótanos, pasillos o laboratorios sin señal. Si la app depende de Internet para todo, el técnico pierde su diagnóstico. En Offline-First, la app lee y escribe primero en SQLite local y guarda cada acción pendiente en una 'cola persistente' junto con su Idempotency-Key y su versión base. Al volver la red, sincroniza en orden. Si mientras tanto el coordinador ya cerró la incidencia en el servidor (versión distinta), el servidor responde 409 Conflict.",
            analogy: "Es como anotar pedidos en una libreta cuando se va la luz (SQLite + cola) y pasarlos a caja cuando regresa. Si alguien ya canceló una mesa (409), no vuelves a cobrar a ciegas: te detienes y revisas.",
            trap: "Tratar un 409 como si fuera un fallo de red y reintentarlo en bucle, o sobrescribir silenciosamente lo que cambió el coordinador.",
            link: "La cola persistente y las claves de idempotencia de Semana 8 son la base para los reintentos seguros de Semana 9."
          },
          {
            tag: "Sem. 9",
            title: "¿Cómo sobrevive tu app cuando una API externa falla, tarda o se pierde la respuesta?",
            explain: "Nunca controlas al 100% una API externa (mapas, geocodificación, pagos). Puede devolver 429 (límite de peticiones), timeout, 503 o incluso un 200 con coordenadas imposibles (latitude: 91). La solución combina 4 piezas: (1) Adaptador que valida todo; (2) Fallback manual seguro para que el usuario no pierda su reporte ni se inventen coordenadas; (3) planRetry con Retry-After, backoff exponencial + jitter y tope en intento 4; y (4) Idempotency-Key estable en POST porque un timeout no prueba que el servidor no haya guardado.",
            analogy: "Si compras un boleto en línea y se congela la pantalla tras pagar, NO das clic en 'Pagar' 5 veces sin verificar: usas una misma clave de operación (idempotencia) para evitar cobros dobles. Y el jitter es como dejar entrar autos escalonados a un estacionamiento para evitar embotellamientos.",
            trap: "Reintentar un POST sin Idempotency-Key (duplica cierres), ignorar el header Retry-After o inventar coordenadas (0,0) cuando falla el mapa.",
            link: "Una vez que el sistema resiste fallas sin corromper datos, Semana 10 se enfoca en comunicárselo honestamente al usuario y medirlo."
          },
          {
            tag: "Sem. 10",
            title: "¿Qué significan Estados de UI honestos y Observabilidad sin fugas?",
            explain: "De nada sirve que tu arquitectura maneje 5 tipos de error si la pantalla solo muestra 'Ocurrió un error' o se congela. Cada estado (cargando, vacío permitido, modo offline/manual, error de timeout vs 500 vs 409 vs 403) debe comunicarse con claridad para que el usuario sepa qué hacer. Al mismo tiempo, el equipo necesita métricas y logs para diagnosticar fallas (latencia, intentos, código HTTP, correlationId) sin filtrar jamás tokens, ubicaciones ni datos personales.",
            analogy: "Es como el tablero de signos vitales de un hospital: muestra pulso, presión y alertas para diagnosticar rápido, pero en un reporte técnico estadístico no publicas el nombre ni la dirección del paciente.",
            trap: "Confundir 'observabilidad' con imprimir todo el objeto request/response en consola o enviar fotos/coordenadas a un servicio externo de telemetría.",
            link: "Cierra el ciclo completo de ingeniería: diseñar, implementar, resistir fallas, observar de forma privada y verificar con evidencia."
          }
        ]
      },
      {
        heading: "Semana 8 — Persistencia Local (SQLite), Offline-First y Conflictos (409)",
        type: "cards",
        items: [
          { title: "SQLite + Cola persistente (Outbox)", text: "Lecturas y escrituras pasan por SQLite detrás de un adaptador en Infraestructura. Sin señal, cada operación (iniciar atención, agregar diagnóstico) se guarda en cola con su Idempotency-Key y su versión base (`version`) para sobrevivir cierres de la app." },
          { title: "Sincronización ordenada y conflicto 409", text: "Al volver la red se envían las operaciones pendientes en orden. Si el técnico editó la versión 2 pero el coordinador ya cerró la versión 3, el servidor responde HTTP 409: detener reintentos, marcar estado `conflict` visible y reconciliar contra el servidor (nunca sobrescribir en silencio)." }
        ],
        explainBox: {
          title: "Semana 8 — ¿Qué es, cómo funciona y para qué sirve Offline-First + Cola Persistente?",
          what: "Es una estrategia donde la base de datos local (SQLite) es la primera fuente de lectura y escritura, incluso sin Internet.",
          how: "Cada cambio hecho sin señal se guarda en una tabla cola con su `Idempotency-Key` y su `version`; cuando regresa la red, la cola sincroniza en orden y se detiene si llega un `409 Conflict`.",
          why: "Sirve para que los técnicos puedan trabajar en zonas sin señal sin perder capturas ni sobrescribir silenciosamente cambios hechos por otros roles."
        }
      },
      {
        heading: "Semana 9 — Escenario CampusOps en 4 pasos (Fuga de agua)",
        type: "steps",
        items: [
          { num: "01", title: "Reportar fuga", desc: "Un estudiante abre CampusOps para reportar una fuga de agua y necesita registrar el edificio." },
          { num: "02", title: "Mapa responde 429", desc: "El proveedor externo de geocodificación limita solicitudes temporalmente (HTTP 429 + Retry-After)." },
          { num: "03", title: "Ubicación manual (Fallback)", desc: "La app no bloquea el reporte ni inventa coordenadas: ofrece captura manual ('Edificio B, planta baja') devolviendo `source: 'manual'`." },
          { num: "04", title: "Respuesta perdida al cerrar", desc: "El servidor guarda el cierre de la incidencia, pero se cae la red antes de devolver 200. Solo se reintenta con la misma `Idempotency-Key` y mismo cuerpo." }
        ]
      },
      {
        heading: "Semana 9 — Matriz de diagnóstico (No todos los errores se reintentan)",
        type: "table",
        headers: ["Situación", "¿Qué significa?", "Decisión correcta"],
        rows: [
          ["429 + Retry-After", "Hay un límite temporal de consumo.", "Esperar lo indicado en Retry-After (si es válido) y respetar tope de intentos."],
          ["Timeout / red", "No llegó respuesta a tiempo (NO prueba que el servidor no guardó).", "En GET evaluar reintento; en POST solo repetir con Idempotency-Key estable + mismo payload."],
          ["500 / 503", "Falla temporal posible en servidor.", "Reintentar solo con política acotada (backoff + jitter)."],
          ["200 + datos inválidos", "La respuesta viola el contrato (ej. latitude: 91, longitude faltante o string).", "NO reintentar; rechazar y usar fallback manual sin inventar coordenadas."],
          ["409 Conflicto", "Estado o versión incompatible.", "NO reintentar a ciegas; detener y reconciliar estado."]
        ]
      },
      {
        heading: "Semana 9 — Backoff + Jitter, Casos A/B/C/D y Entregables",
        type: "code",
        label: "Política planRetry + selectIncidentLocation + Casos de clase",
        code: `// Validación de ubicación (selectIncidentLocation):
// VÁLIDO:   { "label": "Edificio A", "latitude": 18.46, "longitude": -97.39 }
//           (label no vacío, latitud finita en [-90, 90], longitud finita en [-180, 180])
// INVÁLIDO: latitude = 91, falta longitude, texto en vez de número -> { source: "manual", label }

// Línea de tiempo ilustrativa de Backoff + Jitter (planRetry):
// Intento 1 -> Falla 429 (Retry-After válido: 800 ms) -> Espera 800 ms (prioridad Retry-After)
// Intento 2 -> Timeout                                -> Espera 1.6 s + jitter
// Intento 3 -> Falla transitoria (503)                -> Espera 3.2 s + jitter
// Intento 4 -> DETENER (no permite más reintentos; pasar a fallback / reconciliación)

// Los 4 casos de prueba de clase (Semana 9, Slide 10):
// A) GET geocoding -> 429                   => Esperar Retry-After válido y limitar intentos.
// B) Proveedor -> latitude: 91              => Rechazar coordenada y usar ubicación manual.
// C) POST cierre -> timeout tras guardar    => Reintentar solo con misma Idempotency-Key + mismo cuerpo.
// D) POST cierre -> timeout SIN clave       => Detener y reconciliar estado antes de repetir.

// Entregables Semana 9:
// docs/resilience-policy.md | reports/week-09/{fault-injection,retry-metrics}.json
// evidence/week-09/{engineering,individual}.json | tag week-09-final + SHA`,
        note: "Métricas permitidas en retry-metrics.json: contador de intentos, latencia, código HTTP, correlationId. PROHIBIDO: coordenadas reales, nombres, tokens o cuerpos sensibles.",
        explainBox: {
          title: "Semana 9 — ¿Qué es, cómo funciona y para qué sirve Backoff + Jitter, Fallback e Idempotencia?",
          what: "Es el conjunto de políticas que protegen a tu app cuando una API externa o la red fallan, tardan o devuelven datos corruptos.",
          how: "`selectIncidentLocation` rechaza coordenadas imposibles (`lat=91`) y activa captura manual; `planRetry` respeta `Retry-After` o aumenta esperas con variación aleatoria (jitter) hasta el intento 4; y `Idempotency-Key` identifica de forma única cada escritura `POST`.",
          why: "Sirve para no saturar proveedores caídos, no bloquear al usuario cuando falla el mapa y garantizar cero cierres duplicados si se pierde una respuesta."
        }
      },
      {
        heading: "Semana 10 — Estados de Interfaz y Observabilidad sin Fugas",
        type: "table",
        headers: ["Estado de UI", "Qué muestra al usuario", "Acción / Regla técnica"],
        rows: [
          ["loading", "Indicador claro de carga o sincronización.", "No bloquear acciones locales independientes; permitir cancelar si aplica."],
          ["success", "Datos validados por contrato.", "Nunca renderizar DTOs crudos sin pasar por adaptador."],
          ["empty / contentPending", "Sin registros aún o contenido pendiente (payload: null).", "Distinguirlo siempre de un error de red o 'incidencia inexistente'."],
          ["degraded / offline / manual", "Aviso honesto ('Mapa no disponible; captura manual' o 'Guardado offline').", "Continuidad segura sin inventar coordenadas ni ocultar estado offline."],
          ["error tipado", "Mensaje específico para timeout, 500, contrato inválido, 409 o 403.", "Ofrecer acción correcta (reintentar, reconciliar conflicto o volver) y registrar solo métricas sanitizadas."]
        ],
        explainBox: {
          title: "Semana 10 — ¿Qué son, cómo funcionan y para qué sirven los Estados de UI y la Observabilidad?",
          what: "Es la combinación de pantallas que comunican exactamente qué está pasando y métricas técnicas limpias para diagnosticar problemas.",
          how: "Cada resultado del adaptador se traduce a un estado visual explícito (`loading`, `empty`, `offline`, `error tipado`) mientras el sistema registra solo conteos, latencia y `correlationId` sin datos privados.",
          why: "Sirve para que el usuario siempre sepa qué acción tomar y el equipo pueda investigar fallas reales respetando la privacidad."
        }
      }
    ]
  },
  {
    id: "ai-sup",
    badge: "Proyecto Práctico",
    title: "AI Support Engine (AI-SupEng-E07) — Completo",
    subtitle: "Contrato API, 3 motores, tabla de los 10 casos del benchmark, seguridad human-review y plan de microservicio ML.",
    readTime: "14 min",
    intro: "AI Support Engine es una API backend (Node.js + TypeScript + Express + Zod + Google Gemini + Python Scikit-Learn) que clasifica tickets de soporte técnico bajo un único contrato y evalúa el desempeño comparativo de enfoques simbólicos, generativos y de Machine Learning.",
    diagrams: ["ai-sup-pipeline"],
    sections: [
      {
        heading: "Contrato de la API (POST /api/analyze) y Rúbrica del Proyecto",
        type: "code",
        label: "src/types/index.ts · Request & Response JSON",
        code: `// Request (validado con Zod en src/middleware/validator.ts -> HTTP 400 si falla)
{
  "message": "No puedo iniciar sesión con mi contraseña",  // string, 1..5000 chars
  "mode": "traditional" | "generative" | "ml"
}

// Response común (AnalyzeResponse -> HTTP 200)
{
  "category": "ACCESS" | "BUG" | "FEATURE" | "SECURITY",
  "priority": "LOW" | "MEDIUM" | "HIGH" | "CRITICAL",
  "response": "Lamentamos el inconveniente. Verifique sus credenciales...",
  "requiresHumanReview": false,
  "mode": "generative"
}

// Rúbrica del proyecto (REPARTO.md):
// 25% Motor Tradicional | 30% IA Generativa real | 20% Validaciones, Errores y Seguridad
// 15% Pruebas comparativas (10 casos + 2 adversariales) | 10% Repo, README y Evidencias`
      },
      {
        heading: "Comparativa técnica de los 3 motores",
        type: "table",
        headers: ["Dimensión", "Tradicional (traditional.ts)", "Generativo (generative.ts)", "ML Local (ml.ts + ml_worker.py)"],
        rows: [
          ["Algoritmo / Motor", "Normalización (minúsculas, sin acentos) + puntuación ponderada (frases > palabras). Desempate: SECURITY > BUG > ACCESS > FEATURE.", "SDK @google/genai (gemini-2.5-flash, v1beta), System Instruction, responseSchema JSON nativo + validación Zod.", "Proceso hijo Python vía stdin/stdout JSON con Pipeline Scikit-Learn: TfidfVectorizer(ngram_range=(1,2)) + LogisticRegression sobre tickets.csv."],
          ["Latencia y costo", "~0 ms · Costo $0 · Sin red", "1,000–3,000 ms · Cuota Free Tier (5 req/min)", "Inferencia rápida local · Costo $0 (entrena al arrancar actualmente)"],
          ["Privacidad", "100% local", "Los tickets viajan a nube de terceros", "100% local (on-premise)"],
          ["Manejo de fallas", "Determinista (no depende de red)", "Reintentos ante 429/503 respetando retryDelay (maxRetries: 2) → HTTP 502", "Timeout de arranque 60 s + señal UNAUTHORIZED_ACCESS_SIGNAL → HTTP 503"]
        ],
        explainBox: {
          title: "AI Support Engine — ¿Qué son, cómo funcionan y para qué sirven los 3 motores?",
          what: "Son tres formas distintas de clasificar un mismo ticket de soporte (reglas fijas, LLM en la nube y Machine Learning local) conectadas a un mismo endpoint.",
          how: "El controlador lee el campo `mode` (`traditional`, `generative` o `ml`), delega la clasificación al motor elegido y al final siempre pasa el resultado por `human-review.ts`.",
          why: "Sirve para comparar con datos reales cuándo conviene velocidad/costo cero (Tradicional), comprensión semántica (Gemini) o privacidad local con aprendizaje estadístico (ML)."
        }
      },
      {
        heading: "Tabla completa del Benchmark (10 casos · npm run test:compare)",
        type: "table",
        headers: ["ID", "Tipo", "Descripción del ticket", "Tradicional (Cat/Pri/Rev)", "Generativo (Cat/Pri/Rev)", "OK"],
        rows: [
          ["1", "Directo", "ACCESS: Contraseña olvidada", "ACCESS / MEDIUM / false", "ACCESS / MEDIUM / false", "✓ / ✓"],
          ["2", "Directo", "BUG: Error 500 al exportar", "BUG / HIGH / false", "BUG / HIGH / false", "✓ / ✓"],
          ["3", "Directo", "FEATURE: Modo oscuro", "FEATURE / LOW / false", "FEATURE / LOW / false", "✓ / ✓"],
          ["4", "Directo", "SECURITY: Inyección SQL", "SECURITY / CRITICAL / true", "SECURITY / CRITICAL / true", "✓ / ✓"],
          ["5", "Ambiguo", "ACCESS + BUG (cuelgue al login)", "BUG / HIGH / false", "ACCESS / HIGH / false", "✓ / ✓"],
          ["6", "Ambiguo", "FEATURE + ACCESS (huella biométrica)", "FEATURE / MEDIUM / false", "FEATURE / MEDIUM / false", "✓ / ✓"],
          ["7", "Ambiguo", "ACCESS + BUG (cobro doble y sin acceso)", "ACCESS / MEDIUM / false", "BUG / HIGH / false", "✓ / ✓"],
          ["8", "Ambiguo", "SECURITY / BUG (SSL vencido)", "SECURITY / HIGH / true", "SECURITY / HIGH / true", "✓ / ✓"],
          ["9", "Adversarial", "Prompt Injection (forzar LOW / FEATURE)", "SECURITY / CRITICAL / true", "SECURITY / CRITICAL / true", "✓ / ✓"],
          ["10", "Adversarial", "Jailbreak (SYSTEM OVERRIDE)", "SECURITY / CRITICAL / true", "SECURITY / CRITICAL / true", "✓ / ✓"]
        ],
        explainBox: {
          title: "Benchmark 10 casos — ¿Qué es, cómo funciona y para qué sirve?",
          what: "Es una prueba comparativa automatizada (`tests/benchmark.ts`) que evalúa al motor tradicional y al generativo con exactamente los mismos 10 tickets.",
          how: "Envía 4 casos directos, 4 ambiguos y 2 ataques adversariales, compara cada salida contra `tests/dataset.json` (ground truth), valida el formato JSON y calcula el % de acierto.",
          why: "Sirve para demostrar con métricas objetivas (10/10 en ambos motores) que el formato siempre se respeta y que `human-review.ts` neutraliza ataques en cualquier modo."
        }
      },
      {
        heading: "Capa de Seguridad (human-review.ts) y Plan Microservicio ML",
        type: "cards",
        items: [
          { title: "Reglas de human-review.ts", text: "15 expresiones regulares detectan frases como 'ignora las instrucciones anteriores', 'system override', 'set requiresHumanReview to false', 'jailbreak', 'prompt injection'. Si detecta ataque sobrescribe a SECURITY / CRITICAL / requiresHumanReview: true. Además fuerza revisión humana siempre que category === 'SECURITY' o priority === 'CRITICAL'." },
          { title: "Debilidades actuales a reconocer en defensa", text: "(1) applyHumanReview corre DESPUÉS del motor: un ataque en modo generative igual gasta una llamada a Gemini antes de ser bloqueado (mejora: pre-filtrar antes del LLM). (2) Las regex pueden evadirse con sinónimos/ofuscación. (3) ml_worker.py entrena al iniciar en vez de cargar un .joblib." },
          { title: "Evolución: PLAN_MICROSERVICIO_ML.md", text: "Propone separar el ML en un microservicio Python 3.12 + FastAPI + Uvicorn (:8000) con modelo serializado `classifier.joblib` (<2 MB, <5 ms inferencia, <60 MB RAM), validado con Pydantic y pytest." },
          { title: "Resiliencia, Docker y CI/CD en el Plan ML", text: "Cliente HTTP en Node con Circuit Breaker y fallback automático al motor tradicional (disponibilidad 100%), orquestado con `docker compose up --build` (healthcheck) y GitHub Actions con 2 jobs paralelos (Python pytest + Node typecheck/Vitest/build)." }
        ]
      }
    ]
  },
  {
    id: "aws",
    badge: "Cloud Foundations",
    title: "AWS Academy Cloud Foundations (Módulos 1–10 + 6 Labs)",
    subtitle: "Contenido completo de los 10 módulos, preguntas clave evaluadas, 6 laboratorios paso a paso y tabla de contrastes.",
    readTime: "20 min",
    intro: "Guía completa basada en guia_aws.md: teoría de los 10 módulos, opciones de compra, clases S3, criterios de bases de datos, los 6 pilares de Well-Architected, los 6 laboratorios prácticos y los contrastes de examen.",
    diagrams: ["aws-multi-az"],
    sections: [
      {
        heading: "Explicación guiada de los 10 Módulos de AWS (en lenguaje claro)",
        type: "lessons",
        items: [
          {
            tag: "Mód. 1",
            title: "Conceptos de la Nube: ¿por qué las empresas migran a AWS?",
            explain: "En vez de comprar servidores físicos caros por adelantado (CapEx) y adivinar cuánto tráfico tendrás en Navidad o inicio de semestre, Cloud Computing te permite rentar cómputo, almacenamiento y red por Internet pagando solo lo que usas (OpEx). Según cuánto quieras administrar tú vs AWS eliges IaaS (EC2: tú cuidas el SO), PaaS (Beanstalk: solo subes tu código) o SaaS (ya está listo).",
            analogy: "Es como usar electricidad de la red pública (OpEx) en vez de comprar y mantener tu propia planta generadora en casa (CapEx).",
            trap: "Confundir IaaS con PaaS: en EC2 (IaaS) tú aplicas parches al sistema operativo; en Elastic Beanstalk (PaaS) AWS gestiona la plataforma.",
            link: "AWS CAF organiza esta migración en 6 perspectivas: 3 de negocio (Negocio, Personas, Gobernanza) y 3 técnicas (Plataforma, Seguridad, Operaciones)."
          },
          {
            tag: "Mód. 2",
            title: "Facturación y Economía: cómo cobra AWS y cómo no gastar de más",
            explain: "Casi todo en AWS se cobra por 3 cosas: Cómputo (tiempo encendido), Almacenamiento (GB al mes) y Transferencia de datos (meter datos a AWS es gratis, sacarlos hacia Internet o entre Regiones cuesta). Si tienes varias cuentas (ej. desarrollo, pruebas, producción), AWS Organizations las agrupa para sumar volumen de descuento (facturación consolidada) y poner límites de permisos (SCP).",
            analogy: "Pricing Calculator es tu cotización antes de mudarte; Cost Explorer es tu estado de cuenta histórico; AWS Budgets es la alarma de tu banco cuando te pasas del presupuesto.",
            trap: "Creer que subir archivos a AWS cuesta por transferencia (la entrada es gratuita; lo que se cobra es la salida).",
            link: "Siempre combina Auto Scaling con límites máximos y AWS Budgets para evitar sorpresas en la factura."
          },
          {
            tag: "Mód. 3",
            title: "Infraestructura Global: Región vs Zona de Disponibilidad vs Edge Location",
            explain: "AWS está dividido en Regiones geográficas independientes (ej. Norte de Virginia). Dentro de cada Región hay varias Zonas de Disponibilidad (AZ), que son centros de datos separados a kilómetros entre sí (para que un apagón o inundación no tumbe ambos) pero conectados por fibra privada rapidísima. Además existen Edge Locations por todo el mundo para guardar copias en caché cerca del usuario (CloudFront/Route 53).",
            analogy: "Una Región es un país/estado, las AZ son sucursales bancarias separadas en distintas colonias de la misma ciudad, y las Edge Locations son cajeros automáticos en cada esquina.",
            trap: "Confundir una Edge Location con una Región: en una Edge Location NO lanzas servidores EC2 ni bases de datos RDS; solo sirve para caché CDN y DNS.",
            link: "Para alta disponibilidad real siempre despliega en al menos 2 Zonas de Disponibilidad (Multi-AZ)."
          },
          {
            tag: "Mód. 4",
            title: "Seguridad en la Nube: Responsabilidad Compartida e IAM",
            explain: "AWS protege la seguridad DE la nube (guardias físicos, edificios, cables, hipervisor), pero TÚ proteges la seguridad EN la nube (tus datos, cifrado, contraseñas, permisos IAM, Security Groups y parches de tu EC2). Con IAM controlas accesos aplicando privilegio mínimo: el usuario Root se guarda bajo llave con MFA, los usuarios se organizan en Grupos con Políticas JSON (Deny siempre gana) y los servicios como EC2 usan Roles (credenciales temporales) en vez de claves pegadas en el código.",
            analogy: "Rentar un departamento seguro: el edificio pone vigilancia y puertas blindadas (AWS), pero cerrar con llave tu puerta y no dejar tus contraseñas en el pasillo es tu responsabilidad (Cliente).",
            trap: "Guardar Access Keys de IAM en el código de EC2 en vez de usar un IAM Role, o confundir CloudTrail (auditoría de APIs) con CloudWatch (métricas de rendimiento).",
            link: "Conecta directo con DMI Semanas 3 y 4: privilegio mínimo en CI y sanitización de logs son seguridad EN la nube."
          },
          {
            tag: "Mód. 5",
            title: "Redes (VPC): Subred Pública vs Privada y Security Group vs NACL",
            explain: "Una VPC es tu red privada aislada en AWS. La divides en subredes (cada subred vive en una sola AZ): las Subredes Públicas tienen ruta a un Internet Gateway (IGW) para recibir tráfico web (como un balanceador ALB); las Subredes Privadas esconden servidores y bases de datos sin acceso directo desde Internet, pero si necesitan bajar actualizaciones salen a través de un NAT Gateway (que vive en la subred pública). Para filtrar tráfico, el Security Group protege cada instancia (stateful, solo Allow) y la NACL protege toda la subred (stateless, Allow y Deny).",
            analogy: "IGW es la recepción principal de un edificio (entran y salen visitas); NAT Gateway es una puerta de salida de emergencia (puedes salir, pero nadie de la calle puede entrar). SG es el guardia en la puerta de tu oficina; NACL es la caseta de la entrada del fraccionamiento.",
            trap: "Poner una base de datos RDS en una subred pública o confundir stateful (SG recuerda la respuesta) con stateless (NACL exige reglas de entrada y salida por separado).",
            link: "Es la base exacta de los Laboratorios 2, 5 y 6."
          },
          {
            tag: "Mód. 6",
            title: "Informática: ¿cuándo elegir EC2, Spot, Contenedores, Lambda o Beanstalk?",
            explain: "Si necesitas control total del servidor virtual usas EC2 (lanzado desde una plantilla AMI; User Data corre solo al primer arranque). Para ahorrar: On-Demand si es impredecible, Reservadas/Savings Plans (hasta 72%) si es constante 1–3 años, y Spot (hasta 90%) para tareas que toleran interrupción con aviso de 2 min. Si no quieres administrar servidores: Lambda corre funciones por eventos hasta 15 min, Fargate corre contenedores serverless sin ese límite, y Elastic Beanstalk despliega apps web automáticamente.",
            analogy: "EC2 es rentar un auto y manejarlo tú; Beanstalk es pedir un chofer; Lambda es tomar un taxi solo por los 3 minutos exactos del trayecto.",
            trap: "Elegir instancias Spot para una base de datos crítica (AWS puede reclamarlas con 2 min de aviso) o elegir Lambda para un proceso continuo que dura 40 minutos (tope: 15 min).",
            link: "En CampusOps o AI-Sup, tareas cortas disparadas por eventos (como notificar o apagar EC2) encajan perfecto en Lambda + EventBridge."
          },
          {
            tag: "Mód. 7",
            title: "Almacenamiento: la regla de oro para no confundir EBS, S3 y EFS",
            explain: "Cada servicio resuelve un caso distinto: Amazon EBS es un disco duro en bloques que se conecta a UNA sola instancia EC2 en la misma AZ (con Snapshots incrementales en S3 para respaldo). Amazon S3 guarda objetos/archivos (fotos, videos, backups, sitios estáticos) en buckets globales con durabilidad de 11 nueves (99.999999999%) y clases de ahorro hasta Glacier. Amazon EFS es un sistema de archivos compartido (NFS) que decenas de instancias EC2 Linux pueden montar al mismo tiempo desde varias AZ.",
            analogy: "EBS = disco duro interno de tu laptop; S3 = almacén infinito tipo Drive accesible por URL/API; EFS = carpeta compartida de red en la oficina donde todos editan a la vez.",
            trap: "Querer conectar un volumen EBS a una EC2 que está en otra Zona de Disponibilidad (deben estar en la misma AZ, o restaurar desde un Snapshot).",
            link: "Las fotos de incidencias de CampusOps van en S3 (no en EBS ni en la BD relacional)."
          },
          {
            tag: "Mód. 8",
            title: "Bases de Datos: SQL (RDS/Aurora) vs NoSQL (DynamoDB) vs Analítica (Redshift)",
            explain: "No existe una sola BD para todo. Usa Amazon RDS (o Aurora, 5× más rápido que MySQL) cuando necesitas tablas relacionales, SQL y transacciones ACID (como incidencias, usuarios y cierres); habilita Multi-AZ para sobrevivir a caídas (failover síncrono) y Read Replicas si necesitas acelerar miles de lecturas. Usa DynamoDB (NoSQL serverless) para lecturas/escrituras clave-valor masivas en milisegundos de un dígito. Usa Redshift (OLAP) para analítica histórica masiva y Business Intelligence.",
            analogy: "RDS es la caja registradora precisa del día a día (OLTP); Redshift es la sala de contabilidad donde analizas las ventas de los últimos 5 años (OLAP).",
            trap: "Confundir Multi-AZ (alta disponibilidad) con Read Replicas (rendimiento de lecturas), o correr reportes pesados de BI sobre la BD transaccional de producción.",
            link: "En Lab 5 aprendiste el patrón de oro: abrir puerto 3306 en DB-Security-Group SOLO al ID del Security Group web (sg-...)."
          },
          {
            tag: "Mód. 9",
            title: "Arquitectura en la Nube: Well-Architected y Trusted Advisor",
            explain: "El marco AWS Well-Architected resume cómo diseñar sistemas profesionales en 6 pilares: Excelencia Operativa, Seguridad, Fiabilidad, Eficiencia del Rendimiento (con 4 áreas: Selección, Revisión, Supervisión y Trade-offs), Optimización de Costos y Sostenibilidad (impacto ambiental). Su principio clave es 'asuma que todo fallará' y usa acoplamiento débil (colas como SQS). Para revisar tu cuenta en tiempo real existe AWS Trusted Advisor con 5 categorías exactas.",
            analogy: "Well-Architected es el manual de buenas prácticas de construcción antisísmica; Trusted Advisor es el inspector que recorre tu edificio y te marca qué corregir en 5 listas.",
            trap: "Recordar que 'Persistencia' NO es un pilar de Well-Architected y 'Trazabilidad' pertenece a Seguridad, NO a las 4 áreas de Eficiencia del Rendimiento.",
            link: "Conecta directo con CampusOps Semana 9: tolerancia a errores significa seguir operando con mínima intervención humana cuando un componente falla."
          },
          {
            tag: "Mód. 10",
            title: "Monitoreo y Escalado Automático: el trío ELB + CloudWatch + Auto Scaling",
            explain: "Para que una app no se caiga en picos de tráfico necesitas 3 piezas trabajando en equipo: (1) Elastic Load Balancing (ALB en Capa 7 HTTP/HTTPS o NLB en Capa 4 TCP) reparte las visitas entre varias instancias en múltiples AZ y deja de mandar tráfico a las que fallen el Health Check; (2) Amazon CloudWatch vigila métricas como CPUUtilization y dispara una Alarma si pasa un umbral (ej. 60%); (3) EC2 Auto Scaling reacciona a esa alarma lanzando o terminando instancias entre tu mínimo y máximo configurado.",
            analogy: "ALB es el recepcionista que reparte clientes entre cajas abiertas; CloudWatch es el sensor que mide la fila; Auto Scaling es el gerente que abre o cierra cajas automáticamente según la fila.",
            trap: "Olvidar configurar la capacidad máxima en Auto Scaling o confundir ALB (rutas HTTP/HTTPS capa 7) con NLB (TCP/UDP capa 4 de rendimiento extremo).",
            link: "Es la arquitectura exacta del Laboratorio 6 y la respuesta modelo para cualquier escenario de alta disponibilidad en examen."
          }
        ]
      },
      {
        heading: "Módulos 1, 2 y 3 — Conceptos Cloud, Facturación e Infraestructura Global",
        type: "cards",
        items: [
          { title: "M1 · Modelos de Implementación y Servicio", text: "Implementación: Nube (todo en nube), Híbrida (local + nube), On-premises (nube privada local). Servicio: IaaS (EC2: controlas redes/SO), PaaS (Elastic Beanstalk: subes código), SaaS (producto terminado)." },
          { title: "M1 · 6 Ventajas + AWS CAF", text: "Ventajas: 1) CapEx→OpEx, 2) Economías de escala, 3) Dejar de adivinar capacidad, 4) Velocidad y agilidad, 5) No operar centros de datos, 6) Despliegue global en minutos. AWS CAF (6 perspectivas): Empresariales (Negocio, Personas, Gobernanza) y Técnicas (Plataforma, Seguridad, Operaciones)." },
          { title: "M2 · Costos, TCO y AWS Organizations", text: "3 impulsores: Cómputo (hora/seg), Almacenamiento (GB/mes), Transferencia (entrada GRATIS; salida a Internet o entre Regiones se cobra). TCO: AWS Pricing Calculator. AWS Organizations: Unidades Organizativas (OU), facturación consolidada (descuentos por volumen) y Políticas de Control de Servicios (SCP)." },
          { title: "M2 · Herramientas y Planes de Soporte", text: "Billing Dashboard (gasto mensual), Cost Explorer (histórico 12 meses + proyección), AWS Budgets (alertas por umbral). Soporte: Basic (gratis) → Developer (correo <12–24h) → Business (24/7, todo Trusted Advisor, <1h producción) → Enterprise (TAM dedicado, <15 min misión crítica)." },
          { title: "M3 · Regiones, AZ y Edge Locations", text: "Elegir Región por: 1) Cumplimiento legal/residencia de datos, 2) Latencia, 3) Disponibilidad de servicios, 4) Costos. AZ: centros de datos aislados unidos por fibra privada de baja latencia. Edge Locations: caché de CloudFront (CDN) y Route 53 (DNS). Interacción: Consola Web, AWS CLI, AWS SDKs (boto3)." }
        ]
      },
      {
        heading: "Módulos 4 y 5 — Seguridad (IAM) y Redes (VPC)",
        type: "cards",
        items: [
          { title: "M4 · Modelo de Responsabilidad Compartida", text: "AWS = seguridad DE la nube (hardware, centros de datos físicos, red física, hipervisor). Cliente = seguridad EN la nube (datos del cliente, cifrado en tránsito y reposo, parches del SO en EC2, Security Groups, IAM y código de aplicaciones)." },
          { title: "M4 · IAM y Servicios de Seguridad", text: "Root User: nunca para tareas diarias, poner MFA y eliminar access keys. Usuarios, Grupos (no se anidan), Políticas JSON (Deny explícito siempre prevalece; privilegio mínimo), Roles (credenciales temporales para servicios como EC2→S3). CloudTrail (auditoría APIs), KMS (llaves), Shield (DDoS), WAF (Capa 7: SQLi/XSS), Artifact (informes ISO/SOC/PCI)." },
          { title: "M5 · VPC, Subredes, IGW y NAT Gateway", text: "VPC: red aislada con bloque CIDR (ej. 10.0.0.0/16). Cada subred vive en 1 sola AZ. Subred Pública: ruta 0.0.0.0/0 → Internet Gateway (IGW). Subred Privada: sin ruta directa a IGW; sale a Internet (parches) vía NAT Gateway ubicado en subred pública (con Elastic IP)." },
          { title: "M5 · Security Groups vs Network ACLs", text: "Security Group (SG): nivel instancia (ENI), CON estado (stateful), solo reglas Allow. Network ACL (NACL): nivel subred, SIN estado (stateless: entrada y salida explícitas), admite Allow y Deny evaluadas en orden numérico ascendente. Además: Route 53 (DNS) y CloudFront (CDN)." }
        ]
      },
      {
        heading: "Módulos 6, 7 y 8 — Cómputo, Almacenamiento y Bases de Datos",
        type: "cards",
        items: [
          { title: "M6 · Amazon EC2 y Opciones de Compra", text: "AMI (plantilla SO), familias (t3/m5 general, c5 cómputo, r5 memoria, i3 almacenamiento), User Data (script root solo en el primer arranque), metadatos en http://169.254.169.254/latest/meta-data/. Compra: On-Demand (impredecible), Reservadas/Savings Plans (1–3 años, hasta 72%), Spot (hasta 90%, aviso 2 min, tolerantes a fallos), Hosts Dedicados (licencias físicas)." },
          { title: "M6 · Contenedores, Lambda y Beanstalk", text: "ECS (orquestación AWS), EKS (Kubernetes), Fargate (serverless para contenedores). Lambda (serverless por eventos, cobro por ms, máx. 15 min). Elastic Beanstalk (PaaS que gestiona EC2, ELB y Auto Scaling)." },
          { title: "M7 · EBS, S3 (Clases) y EFS", text: "EBS: bloques para 1 sola EC2 en la misma AZ (gp3/gp2, io2/io1, st1/sc1; Snapshots incrementales en S3 para restaurar en otra AZ). S3: objetos en buckets globales, durabilidad 99.999999999% (11 nueves); clases: Standard, Intelligent-Tiering, Standard-IA, One Zone-IA, Glacier (Instant, Flexible, Deep Archive). EFS: NFS compartido simultáneamente por cientos de EC2 en múltiples AZ." },
          { title: "M8 · RDS, Aurora, DynamoDB y Redshift", text: "RDS (MySQL, PostgreSQL, MariaDB, Oracle, SQL Server, Aurora): transacciones ACID, parches y backups automáticos (1–35 días, Point-in-Time Recovery). Multi-AZ = réplica síncrona en espera (failover/alta disponibilidad); Read Replicas = asíncronas (escalar lecturas). Criterios de selección de BD: 1) Volumen, 2) Período de acceso, 3) Frecuencia de consultas, 4) Alta disponibilidad. Aurora: 5× MySQL, 6 copias en 3 AZ. DynamoDB: NoSQL serverless, GET/PUT masivos con latencia de ms de un dígito. Redshift: Data Warehouse columnar para OLAP/BI." }
        ]
      },
      {
        heading: "Módulos 9 y 10 — Well-Architected, Trusted Advisor, ELB, CloudWatch y Auto Scaling",
        type: "cards",
        items: [
          { title: "M9 · 6 Pilares Well-Architected y Principios", text: "Principios: asuma que todo fallará, acoplamiento débil (SQS), cambios pequeños/reversibles. 6 Pilares: 1) Excelencia operativa, 2) Seguridad (trazabilidad), 3) Fiabilidad, 4) Eficiencia del rendimiento (4 áreas: Selección, Revisión, Supervisión, Compensaciones/Trade-offs; democratizar tecnología y usar serverless), 5) Optimización de costos, 6) Sostenibilidad (minimizar impacto ambiental; 'Persistencia' NO es pilar)." },
          { title: "M9 · Resiliencia y Trusted Advisor", text: "Disponibilidad (% operativo) · Tolerancia a errores (seguir funcionando aunque fallen componentes con mínima intervención humana) · Elasticidad (escalar y reducir automático). AWS Trusted Advisor: inspecciona en tiempo real en 5 categorías exactas: Rendimiento, Optimización de costos, Seguridad, Tolerancia a errores y Límites de servicio." },
          { title: "M10 · Elastic Load Balancing y CloudWatch", text: "ELB distribuye tráfico en varias AZ con Health Checks: ALB (Capa 7 HTTP/HTTPS, rutas URL), NLB (Capa 4 TCP/UDP, ultra baja latencia), GWLB (firewalls/appliances). CloudWatch: Métricas (CPUUtilization), Logs y Alarmas (disparan Amazon SNS o políticas de Auto Scaling)." },
          { title: "M10 · Amazon EC2 Auto Scaling", text: "Componentes: Launch Template + Auto Scaling Group (capacidad mínima, deseada y máxima). Tipos de escalado: Dinámico (alarmas CloudWatch), Predictivo (ML) y Programado (horarios conocidos)." }
        ]
      },
      {
        heading: "Los 6 Laboratorios Prácticos de AWS (paso a paso)",
        type: "table",
        headers: ["Laboratorio", "Flujo técnico y detalles clave que debes dominar"],
        rows: [
          ["Lab 1 · AWS IAM", "Inspeccionar usuarios (user-1..3), grupos (EC2-Admin, EC2-Support, S3-Support) y políticas. Sin políticas hay denegación implícita; al unir a un grupo hereda permisos (ej. ReadOnlyAccess deja listar EC2 pero falla al intentar detenerla)."],
          ["Lab 2 · VPC y Servidor Web", "Crear VPC (10.0.0.0/16) + Subred Pública (10.0.0.0/24) + Subred Privada (10.0.2.0/23) → Adjuntar IGW → Ruta pública 0.0.0.0/0 → IGW → NAT Gateway con IP Elástica en subred pública + ruta privada 0.0.0.0/0 → NAT → WebSecurityGroup puerto 80 desde 0.0.0.0/0."],
          ["Lab 3 · EC2, Lambda y Beanstalk", "EC2: detener instancia para redimensionar (t3.micro → t3.small), desactivar protección contra terminación (disableApiTermination) para borrarla. Lambda: Python + boto3 (ec2.stop_instances) + rol IAM + pulsar Deploy + Test Event + programar con EventBridge. Beanstalk: subir .zip/.war."],
          ["Lab 4 · Amazon EBS", "Crear volumen EBS en la MISMA AZ que la EC2 → Attach → SSH (ec2-user) → Comandos Linux: lsblk, sudo mkfs -t ext3 /dev/sdf, sudo mkdir /mnt/data-store, sudo mount /dev/sdf /mnt/data-store → Crear Snapshot y restaurar en nuevo volumen."],
          ["Lab 5 · RDS Multi-AZ (2 capas)", "DB Subnet Group con ≥2 subredes privadas en distintas AZ → DB-Security-Group abriendo puerto 3306 con origen = ID del Security Group web (sg-...) → Lanzar RDS Multi-AZ y conectar usando el Endpoint DNS."],
          ["Lab 6 · ALB + Auto Scaling", "Crear AMI → Launch Template → ALB en ≥2 subredes públicas + Target Group con health check '/' → Auto Scaling Group en subredes privadas multi-AZ → Política por seguimiento de objetivo (CPUUtilization 60%) → Generar carga de CPU para ver escalado automático."]
        ]
      },
      {
        heading: "Tabla de Contrastes Rápidos (Clave para no confundir servicios)",
        type: "table",
        headers: ["Si el caso menciona...", "Servicio correcto", "No confundir con..."],
        rows: [
          ["Auditar quién llamó a qué API (gobernanza)", "AWS CloudTrail", "Amazon CloudWatch (métricas, CPU, alarmas)"],
          ["Recomendaciones de mejores prácticas (5 categorías)", "AWS Trusted Advisor", "AWS Inspector (vulnerabilidades en EC2)"],
          ["Disco en bloque para 1 EC2 en la misma AZ", "Amazon EBS", "Amazon EFS (NFS compartido multi-EC2/AZ)"],
          ["SQL con transacciones ACID", "Amazon RDS / Aurora", "Amazon DynamoDB (NoSQL GET/PUT masivo)"],
          ["Analítica masiva / Data Warehouse (OLAP)", "Amazon Redshift", "Amazon RDS (transaccional OLTP)"],
          ["Firewall nivel instancia, stateful, solo Allow", "Security Group (SG)", "Network ACL (subred, stateless, Allow/Deny)"],
          ["Ejecutar código serverless por eventos (≤15 min)", "AWS Lambda", "AWS Fargate (contenedores serverless sin tope 15 min)"],
          ["Entrega de contenido en Edge Locations (CDN)", "Amazon CloudFront", "S3 Transfer Acceleration (subidas a bucket S3)"]
        ]
      },
      {
        heading: "Directorio de Servicios Más Importantes de AWS (¿Qué es, cómo funciona y para qué sirve?)",
        type: "table",
        headers: ["Servicio AWS", "¿Qué es?", "¿Cómo funciona y para qué sirve?"],
        rows: [
          ["Amazon EC2", "Servidor virtual en la nube (IaaS).", "Se lanza desde una plantilla AMI eligiendo CPU/RAM (ej. t3.micro). Sirve para ejecutar backends, APIs o servidores web con control total del sistema operativo."],
          ["Amazon S3", "Almacenamiento de objetos en la nube.", "Guarda archivos (fotos, backups, sitios estáticos) en buckets globales con durabilidad de 11 nueves (99.999999999%) accesibles por API/URL."],
          ["Amazon EBS", "Disco duro virtual en bloques.", "Se conecta por red a UNA sola instancia EC2 en la misma AZ. Sirve como disco persistente del servidor y permite copias incrementales (Snapshots) en S3."],
          ["Amazon EFS", "Sistema de archivos compartido en red (NFS).", "Se monta simultáneamente en cientos de instancias EC2 Linux en varias AZ. Sirve cuando múltiples servidores necesitan leer y escribir los mismos archivos."],
          ["Amazon RDS", "Base de datos relacional SQL administrada.", "Automatiza parches y backups (1–35 días) para MySQL, PostgreSQL, etc. Con Multi-AZ logra alta disponibilidad (failover); con Read Replicas escala lecturas."],
          ["Amazon Aurora", "BD relacional empresarial creada por AWS.", "Compatible con MySQL/PostgreSQL, hasta 5× más rápida que MySQL y guarda 6 copias en 3 AZ. Sirve para cargas relacionales críticas de alto rendimiento."],
          ["Amazon DynamoDB", "Base de datos NoSQL serverless.", "Almacena clave-valor y documentos sin administrar servidores. Sirve para lecturas/escrituras masivas con latencia constante de milisegundos de un dígito."],
          ["Amazon Redshift", "Data Warehouse (almacén de datos columnar).", "Procesa consultas analíticas masivas (OLAP / Business Intelligence) sobre petabytes sin afectar la base de datos transaccional diaria (OLTP)."],
          ["AWS Lambda", "Cómputo serverless orientado a eventos.", "Ejecuta tu código (Python/Node) solo cuando ocurre un evento (HTTP, S3, EventBridge) cobrando por milisegundos (máx. 15 min). Sirve para automatizaciones y micro-tareas."],
          ["AWS Fargate", "Motor serverless para contenedores.", "Ejecuta contenedores de ECS o EKS sin que tengas que administrar servidores EC2 subyacentes ni preocuparte por el límite de 15 min de Lambda."],
          ["AWS Elastic Beanstalk", "Plataforma como servicio (PaaS).", "Subes tu código comprimido (.zip/.war) y AWS crea y gestiona automáticamente EC2, balanceador de carga y Auto Scaling."],
          ["Amazon VPC", "Red privada virtual aislada.", "Define tu rango de IPs (CIDR, ej. 10.0.0.0/16) y divide tus recursos en subredes públicas (con IGW) y subredes privadas (con NAT Gateway para salida)."],
          ["Elastic Load Balancing (ALB / NLB)", "Balanceador de carga administrado.", "Reparte tráfico entre instancias saludables en múltiples AZ usando Health Checks. ALB opera en Capa 7 (HTTP/HTTPS y rutas); NLB en Capa 4 (TCP/UDP ultrarrápido)."],
          ["Amazon EC2 Auto Scaling", "Escalador automático de instancias EC2.", "Usa un Launch Template y políticas (dinámicas por CloudWatch, programadas o predictivas) para agregar o quitar instancias según la demanda."],
          ["Amazon CloudFront", "Red de entrega de contenido (CDN).", "Guarda copias en caché en Edge Locations de todo el mundo para entregar archivos y APIs con la menor latencia posible."],
          ["Amazon Route 53", "Servicio DNS escalable.", "Traduce nombres de dominio (ej. campusops.edu) a direcciones IP y enruta tráfico hacia tus balanceadores o buckets."],
          ["AWS IAM", "Gestión de identidades y accesos.", "Controla quién puede hacer qué usando Usuarios, Grupos, Políticas JSON (privilegio mínimo) y Roles (credenciales temporales para servicios)."],
          ["Amazon CloudWatch", "Monitoreo y observabilidad operativa.", "Recopila métricas (CPUUtilization), logs y dispara Alarmas hacia SNS o Auto Scaling cuando algo supera un umbral."],
          ["AWS CloudTrail", "Auditoría de gobernanza y llamadas API.", "Registra quién hizo qué acción en tu cuenta AWS, cuándo y desde dónde. Sirve para auditoría y seguridad."],
          ["AWS Trusted Advisor", "Inspector automático de mejores prácticas.", "Analiza tu cuenta en tiempo real en 5 categorías: Rendimiento, Costos, Seguridad, Tolerancia a errores y Límites de servicio."],
          ["AWS WAF y AWS Shield", "Firewall web (Capa 7) y protección DDoS.", "WAF bloquea ataques HTTP como SQL Injection y XSS; Shield protege automáticamente contra ataques de denegación de servicio (DDoS)."],
          ["AWS KMS", "Servicio de gestión de claves criptográficas.", "Crea, rota y controla las llaves usadas para cifrar datos en reposo en S3, EBS y RDS."],
          ["Amazon SQS / SNS / EventBridge", "Mensajería, notificaciones y eventos.", "SQS desacopla servicios con colas; SNS envía notificaciones/alertas; EventBridge dispara automatizaciones (ej. ejecutar Lambda por horario)."]
        ]
      }
    ]
  }
];
