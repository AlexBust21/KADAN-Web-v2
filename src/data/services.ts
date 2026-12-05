// Kenny Bustillo 04/12/2026
// Cada objeto alimenta una tarjeta de Servicios. name y desc quedan visibles.
// detail explica el alcance al abrirla y scope contiene los entregables.
// Si cambio el orden, reviso también service en las constelaciones de index.astro,
// porque ese número apunta a la posición de la tarjeta en esta lista.
export const servicios = [
  {
    icon: 'code',
    name: 'Software empresarial a la medida',
    desc: 'Construimos sistemas web y de escritorio para operar ventas, inventarios, solicitudes y otros procesos internos con las reglas de tu empresa.',
    detail: 'Relevamos el proceso con quienes lo ejecutan, definimos qué se puede digitalizar y entregamos el sistema por etapas para validar cada flujo con sus usuarios.',
    scope: [
      'Portales internos, aplicaciones de gestión y paneles de administración.',
      'Formularios, aprobaciones por etapas y reglas de negocio para casos normales y excepciones.',
      'Roles de usuario, historial de cambios, reportes y exportaciones para supervisión.',
      'Migración de datos, pruebas funcionales y documentación para la puesta en marcha.',
    ],
  },
  {
    icon: 'integrate',
    name: 'Integración de sistemas',
    desc: 'Conectamos sistemas de ventas, inventario y administración mediante APIs, sincronizaciones y cargas de datos.',
    detail: 'Definimos qué aplicación es responsable de cada dato y cómo debe actualizarse para que los equipos puedan rastrear el intercambio.',
    scope: [
      'Diseño de APIs, conectores y avisos entre aplicaciones cuando ocurre una operación.',
      'Importaciones y migraciones con equivalencias de campos, validación y revisión de duplicados.',
      'Sincronización por eventos o por lotes, según la frecuencia que necesite el negocio.',
      'Reintentos, registro de errores y conciliación de los datos entre sistemas.',
    ],
  },
  {
    icon: 'automation',
    name: 'Automatización e IA',
    desc: 'Automatizamos validaciones, avisos y reportes. Incorporamos IA para extraer información y consultar documentos internos.',
    detail: 'Mapeamos qué dispara cada tarea, qué reglas se pueden aplicar automáticamente y quién revisa los casos que requieren criterio.',
    scope: [
      'Flujos de recepción, clasificación, aprobación y asignación de tareas.',
      'Alertas por vencimientos, tareas programadas y reportes recurrentes.',
      'Extracción de datos de documentos con revisión de campos sensibles o dudosos.',
      'Asistentes de consulta con fuentes autorizadas y seguimiento de las respuestas.',
    ],
  },
  {
    icon: 'mobile',
    name: 'Aplicaciones móviles',
    desc: 'Creamos aplicaciones para tienda y campo con captura de datos, escaneo y acceso a la información de la operación.',
    detail: 'Diseñamos recorridos adaptados a pantallas pequeñas, a los permisos del personal y a las condiciones de conexión del puesto de trabajo.',
    scope: [
      'Formularios móviles, listas de verificación y registro de evidencias con cámara.',
      'Lectura de códigos de barras o QR para identificar productos, activos o pedidos.',
      'Consulta de existencias, tareas asignadas y estados de atención.',
      'Integración con la central y sincronización de registros cuando el flujo requiere trabajo sin conexión.',
    ],
  },
  {
    icon: 'cloud',
    name: 'Servicios en la nube',
    desc: 'Preparamos el despliegue, monitoreo y respaldo de aplicaciones y bases de datos para equipos que trabajan desde varias sedes.',
    detail: 'Dimensionamos el entorno según la demanda prevista, los datos que administra y el tiempo de recuperación que necesita la operación.',
    scope: [
      'Ambientes separados para desarrollo, pruebas y producción.',
      'Publicación automatizada de aplicaciones, configuración de dominios y HTTPS.',
      'Monitoreo de disponibilidad, errores y consumo de recursos.',
      'Respaldo de datos, pruebas de restauración y documentación para operar el entorno.',
    ],
  },
  {
    icon: 'shield',
    name: 'Ciberseguridad',
    desc: 'Revisamos accesos, configuraciones y trazabilidad para proteger cuentas, aplicaciones y datos de negocio.',
    detail: 'Identificamos dónde están los datos más sensibles, quién puede acceder a ellos y qué cambios ayudan a reducir la exposición según el impacto operativo.',
    scope: [
      'Inventario de accesos, revisión de perfiles y permisos mínimos por función.',
      'Protección de cuentas con MFA cuando aplica y manejo seguro de credenciales.',
      'Revisión de configuraciones, dependencias y registros de actividad.',
      'Plan de remediación priorizado y comprobación de los controles aplicados.',
    ],
  },
  {
    icon: 'infra',
    name: 'Infraestructura y soporte',
    desc: 'Diagnosticamos incidentes en redes, equipos y aplicaciones, y preparamos procedimientos para recuperar la operación.',
    detail: 'Aislamos la falla, comprobamos qué procesos quedaron afectados y documentamos la corrección para que el equipo pueda dar seguimiento.',
    scope: [
      'Diagnóstico de conectividad, equipos de trabajo y servicios internos.',
      'Revisión de registros y recursos para identificar fallas en aplicaciones en producción.',
      'Acompañamiento en actualizaciones, cambios de entorno y recuperación de servicios.',
      'Documentación de dependencias y procedimientos para incidentes recurrentes.',
    ],
  },
];
