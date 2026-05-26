export const partes = [
  {
    codigo: "ISO/IEC TR 29110-1",
    nombre: "Visión General",
    nombreOriginal: "Overview",
    orden: 1,
    slug: "29110-1",
    tipo: "Technical Report",
    añoPublicacion: 2016,
    audiencia: ["Audiencia general", "Usuarios del estándar"],
    disponibleGratis: true,
    urlDescargaOficial: "https://standards.iso.org/ittf/PubliclyAvailableStandards/c062711_ISO_IEC_TR_29110-1_2016.zip",
    urlFichaISO: "https://www.iso.org/standard/62711.html",
    colorPrimario: "#3B82F6",
    icono: "BookOpen",
    descripcionCorta: "Define el vocabulario, conceptos clave y proporciona una visión general de toda la serie ISO/IEC 29110.",
    proposito: "Servir como punto de entrada para entender la serie completa de estándares 29110, estableciendo definiciones comunes y el contexto de aplicación para VSEs.",
    puntosClave: [
      "Define qué es una VSE (hasta 25 personas)",
      "Establece el vocabulario común de toda la serie",
      "Presenta los 4 perfiles del roadmap (Entry → Advanced)",
      "Explica los beneficios documentados para VSEs",
      "Es un Technical Report (informativo, no normativo)"
    ],
    contenido: `## ¿Qué es la Parte 1?

La **ISO/IEC TR 29110-1:2016** es el documento introductorio de toda la serie. Su propósito principal es establecer las bases conceptuales que todas las demás partes utilizan.

### Conceptos fundamentales

Esta parte define formalmente qué es una **VSE (Very Small Entity)**: cualquier empresa, organización, departamento o proyecto que tenga hasta 25 personas. Esta definición es intencionalmente amplia para incluir:

- Start-ups de tecnología
- Departamentos de TI en organizaciones más grandes  
- Proyectos independientes con equipos reducidos
- Consultoras pequeñas de software

### El Roadmap de 4 Perfiles

Uno de los aportes más importantes de esta parte es presentar la **hoja de ruta progresiva** que una VSE puede seguir:

| Perfil | Para quién | Características |
|--------|-----------|-----------------|
| **Entry** | Start-ups < 3 años | Proyectos pequeños, mínima formalidad |
| **Basic** | VSEs maduras | Un solo proyecto, procesos documentados |
| **Intermediate** | VSEs en crecimiento | Múltiples proyectos simultáneos |
| **Advanced** | VSEs competitivas | Compiten como empresas independientes |

### ¿Por qué fue necesario crear este estándar?

Antes de 29110, los estándares de ingeniería de software (como ISO/IEC 12207 o IEEE 15288) estaban diseñados para grandes organizaciones. Las VSEs, que representan el **85% de las empresas de software a nivel mundial**, no tenían un estándar adaptado a sus recursos limitados.

El Working Group 24 (WG24) fue creado en 2005 específicamente para resolver este problema.

### Audiencia de esta parte

- Cualquier persona que quiera entender la serie 29110
- Managers de VSEs evaluando si el estándar les aplica
- Académicos e investigadores del área

**Fuente:** ISO/IEC TR 29110-1:2016, disponible gratuitamente en standards.iso.org`,
    relacionConOtras: ["29110-2", "29110-4-1"],
  },
  {
    codigo: "ISO/IEC 29110-2",
    nombre: "Framework y Taxonomía",
    nombreOriginal: "Framework and Taxonomy",
    orden: 2,
    slug: "29110-2",
    tipo: "International Standard",
    añoPublicacion: 2011,
    audiencia: ["Productores de estándares", "Vendedores de herramientas"],
    disponibleGratis: false,
    urlDescargaOficial: null,
    urlFichaISO: "https://www.iso.org/standard/56350.html",
    colorPrimario: "#8B5CF6",
    icono: "Layers",
    descripcionCorta: "Establece el framework lógico y la taxonomía que estructura todos los perfiles del estándar.",
    proposito: "Definir la estructura conceptual (framework) que permite crear y organizar perfiles adaptados a diferentes tipos de VSEs, incluyendo reglas de conformidad.",
    puntosClave: [
      "Define cómo se construyen los perfiles a partir de estándares base",
      "Establece la taxonomía para clasificar VSEs",
      "Define reglas de conformidad y adaptación",
      "Es un International Standard (IS) — normativo",
      "No está dirigido directamente a las VSEs sino a productores de estándares"
    ],
    contenido: `## ¿Qué es la Parte 2?

La **ISO/IEC 29110-2:2011** es el documento que define la **arquitectura conceptual** de toda la serie. A diferencia de la Parte 1, esta no es para lectura general — es un documento técnico dirigido a quienes producen estándares y herramientas.

### Framework de Perfiles

El concepto central de esta parte es cómo se construyen los **perfiles** a partir de **estándares base**:

1. Se toma un estándar base (ej: ISO/IEC 12207)
2. Se seleccionan los procesos aplicables a VSEs
3. Se adaptan al tamaño y complejidad de la VSE
4. Se empaquetan en un perfil con guías específicas

### Taxonomía de VSEs

La Parte 2 clasifica las VSEs según múltiples dimensiones:

- **Tamaño:** 1-5, 6-15, 16-25 personas
- **Madurez organizacional:** start-up, en crecimiento, establecida
- **Criticidad del software:** bajo, moderado, alto riesgo
- **Complejidad:** proyecto único vs. múltiples proyectos

### ¿Por qué es importante?

Sin esta parte, los perfiles (Entry, Basic, etc.) serían arbitrarios. El framework asegura que cada perfil:

- Tiene una base normativa sólida
- Es consistente con estándares internacionales existentes
- Es verificable y evaluable
- Permite una evolución progresiva

### Audiencia

Esta parte **no está dirigida a las VSEs directamente**. Sus usuarios son:

- Organismos nacionales de estándares
- Vendedores de herramientas de proceso
- Investigadores del área de ingeniería de software
- Auditores que necesitan entender la estructura

**Fuente:** Ficha oficial ISO/IEC 29110-2:2011 + papers del WG24 (Laporte et al.)`,
    relacionConOtras: ["29110-1", "29110-4-1"],
  },
  {
    codigo: "ISO/IEC TR 29110-3",
    nombre: "Guía de Evaluación",
    nombreOriginal: "Assessment Guide",
    orden: 3,
    slug: "29110-3",
    tipo: "Technical Report",
    añoPublicacion: 2015,
    audiencia: ["Auditores", "Evaluadores", "Desarrolladores de herramientas"],
    disponibleGratis: true,
    urlDescargaOficial: "https://standards.iso.org/ittf/PubliclyAvailableStandards/c051151_ISO_IEC_TR_29110-3_2015.zip",
    urlFichaISO: "https://www.iso.org/standard/51151.html",
    colorPrimario: "#10B981",
    icono: "ClipboardCheck",
    descripcionCorta: "Define cómo evaluar si una VSE cumple con los requisitos de un perfil específico del estándar.",
    proposito: "Proporcionar una guía para realizar evaluaciones de conformidad en VSEs, definiendo el proceso de auditoría, criterios de cumplimiento y herramientas de evaluación.",
    puntosClave: [
      "Define el proceso de evaluación de conformidad",
      "Establece criterios mínimos por perfil",
      "Compatible con ISO/IEC 15504 (SPICE)",
      "Incluye checklists y herramientas para auditores",
      "Es un Technical Report disponible gratuitamente"
    ],
    contenido: `## ¿Qué es la Parte 3?

La **ISO/IEC TR 29110-3:2015** es la guía que usan los **evaluadores y auditores** para determinar si una VSE cumple con un perfil del estándar.

### Proceso de Evaluación

La evaluación sigue estos pasos:

1. **Selección del perfil** — Determinar qué perfil aplica a la VSE
2. **Planificación** — Definir alcance, equipo evaluador y cronograma
3. **Recolección de evidencia** — Revisar artefactos y entrevistar roles
4. **Calificación** — Asignar nivel de cumplimiento por proceso
5. **Reporte** — Documentar hallazgos y recomendaciones

### Niveles de Cumplimiento

Para cada proceso evaluado (PM, SI), se asigna un nivel:

| Nivel | Significado | Criterio |
|-------|------------|----------|
| **N** (Not achieved) | No cumplido | 0-15% de los resultados |
| **P** (Partially) | Parcialmente cumplido | 16-50% |
| **L** (Largely) | Ampliamente cumplido | 51-85% |
| **F** (Fully) | Completamente cumplido | 86-100% |

### Compatibilidad con SPICE

La evaluación es compatible con ISO/IEC 15504 (SPICE — Software Process Improvement and Capability dEtermination), lo que permite que una evaluación bajo 29110 sea reconocida internacionalmente.

### Casos reales

Empresas en países como Canadá, Colombia, Perú, Tailandia y Uruguay han sido evaluadas exitosamente bajo este esquema, demostrando mejoras medibles en calidad y productividad.

**Fuente:** ISO/IEC TR 29110-3:2015, disponible gratuitamente en standards.iso.org`,
    relacionConOtras: ["29110-5-1-1", "29110-5-1-2"],
  },
  {
    codigo: "ISO/IEC 29110-4-1",
    nombre: "Especificaciones del Perfil Genérico",
    nombreOriginal: "Profile Specifications: Generic Profile Group",
    orden: 4,
    slug: "29110-4-1",
    tipo: "International Standard",
    añoPublicacion: 2018,
    audiencia: ["Productores de estándares", "Desarrolladores de herramientas"],
    disponibleGratis: false,
    urlDescargaOficial: null,
    urlFichaISO: "https://www.iso.org/standard/62712.html",
    colorPrimario: "#F59E0B",
    icono: "Settings",
    descripcionCorta: "Define las especificaciones técnicas del Generic Profile Group con sus 4 perfiles progresivos.",
    proposito: "Especificar formalmente los 4 perfiles del grupo genérico (Entry, Basic, Intermediate, Advanced), definiendo para cada uno los procesos requeridos, roles y productos de trabajo.",
    puntosClave: [
      "Define los 4 perfiles: Entry, Basic, Intermediate, Advanced",
      "Especifica procesos requeridos por cada perfil",
      "Establece la progresión entre perfiles",
      "Es un International Standard (normativo)",
      "Base para las guías prácticas (Partes 5-x)"
    ],
    contenido: `## ¿Qué es la Parte 4-1?

La **ISO/IEC 29110-4-1:2018** es el documento que **especifica formalmente** los 4 perfiles del Generic Profile Group. Es la "receta" técnica que define qué procesos, actividades y productos de trabajo necesita cada nivel.

### Los 4 Perfiles del Grupo Genérico

#### 1. Entry Profile (Perfil de Entrada)
- **Para:** Start-ups < 3 años o proyectos < 6 persona-meses
- **Procesos:** PM simplificado + SI simplificado
- **Filosofía:** Mínimo viable de proceso

#### 2. Basic Profile (Perfil Básico)
- **Para:** VSEs maduras, un solo proyecto activo
- **Procesos:** PM completo + SI completo
- **Filosofía:** Procesos documentados y repetibles

#### 3. Intermediate Profile (Perfil Intermedio)
- **Para:** VSEs manejando múltiples proyectos
- **Procesos:** PM + SI + gestión de portafolio
- **Filosofía:** Coordinación entre proyectos

#### 4. Advanced Profile (Perfil Avanzado)
- **Para:** VSEs que compiten como empresas independientes
- **Procesos:** Todos los anteriores + mejora continua
- **Filosofía:** Excelencia operacional

### Progresión entre Perfiles

El estándar propone una **evolución natural**:

\`\`\`
Entry → Basic → Intermediate → Advanced
\`\`\`

Cada perfil incluye todo lo del anterior más procesos adicionales. Una VSE no necesita "saltar" perfiles — puede adoptar gradualmente.

### Relación con las Guías (Parte 5)

La Parte 4-1 define **qué** debe hacer cada perfil. Las Partes 5-x-x definen **cómo** hacerlo. Son complementarias:

- 4-1 dice: "El perfil Basic requiere un Plan de Proyecto"
- 5-1-2 dice: "Así es como creas un Plan de Proyecto paso a paso"

**Fuente:** Ficha oficial ISO/IEC 29110-4-1:2018 + Deployment Packages oficiales del Prof. Laporte`,
    relacionConOtras: ["29110-2", "29110-5-1-1", "29110-5-1-2"],
  },
  {
    codigo: "ISO/IEC TR 29110-5-1-1",
    nombre: "Guía del Perfil Entry",
    nombreOriginal: "Management and Engineering Guide: Entry Profile",
    orden: 5,
    slug: "29110-5-1-1",
    tipo: "Technical Report",
    añoPublicacion: 2012,
    audiencia: ["VSEs en arranque", "Start-ups tecnológicas"],
    disponibleGratis: true,
    urlDescargaOficial: "https://standards.iso.org/ittf/PubliclyAvailableStandards/c060389_ISO_IEC_TR_29110-5-1-1_2012.zip",
    urlFichaISO: "https://www.iso.org/standard/60389.html",
    urlDeploymentPackage: "https://profs.etsmtl.ca/claporte/english/vse/VSE-Packages/Entry-Profile/",
    colorPrimario: "#06B6D4",
    icono: "Rocket",
    descripcionCorta: "Guía práctica paso a paso para VSEs en arranque que quieren implementar procesos mínimos de calidad.",
    proposito: "Proporcionar una guía completa de gestión e ingeniería para VSEs con proyectos pequeños (< 6 persona-meses) o start-ups de menos de 3 años, con un nivel mínimo de formalidad.",
    puntosClave: [
      "Diseñado para start-ups < 3 años",
      "Proyectos de menos de 6 persona-meses",
      "2 procesos: PM simplificado + SI simplificado",
      "Menor formalidad que el perfil Basic",
      "Disponible gratuitamente como TR",
      "Deployment Packages oficiales disponibles"
    ],
    contenido: `## ¿Qué es la Parte 5-1-1?

La **ISO/IEC TR 29110-5-1-1:2012** es la **guía práctica** para VSEs que están comenzando. Es el "manual de instrucciones" más simple de la serie, diseñado para que una start-up pueda implementar procesos de calidad sin ahogarse en burocracia.

### ¿Para quién es?

- Start-ups con **menos de 3 años** de existencia
- Proyectos de **menos de 6 persona-meses** de esfuerzo
- Equipos que **nunca han usado un estándar** de proceso
- VSEs que quieren empezar con lo mínimo e ir creciendo

### Los 2 Procesos del Entry Profile

#### 1. Project Management (PM) — Simplificado

| Actividad | Objetivo | Productos |
|-----------|----------|-----------|
| Planificación | Establecer tareas y calendario | Plan de Proyecto simplificado |
| Ejecución | Realizar las tareas planificadas | Progreso documentado |
| Cierre | Entregar y documentar lecciones | Producto entregado |

#### 2. Software Implementation (SI) — Simplificado

| Actividad | Objetivo | Productos |
|-----------|----------|-----------|
| Requisitos | Capturar necesidades del cliente | Lista de requisitos |
| Diseño y construcción | Crear el software | Código y diseño básico |
| Pruebas | Verificar que funciona | Resultados de pruebas |
| Entrega | Entregar al cliente | Software + guía básica |

### Roles del Entry Profile

En el perfil Entry, **una misma persona puede tener múltiples roles**:

- **Líder de Proyecto** — planifica y supervisa
- **Equipo de Trabajo** — analiza, diseña, codifica y prueba
- **Cliente** — define requisitos y acepta entregas

### Diferencias con el Basic Profile

| Aspecto | Entry | Basic |
|---------|-------|-------|
| Formalidad | Mínima | Moderada |
| Documentación | Esencial solamente | Completa |
| Actividades PM | 3 | 4 |
| Actividades SI | 4 | 6 |
| Tamaño proyecto | < 6 persona-meses | Sin límite |

### Deployment Packages

Existen **paquetes de despliegue gratuitos** con plantillas listas para usar, disponibles en el sitio del Prof. Claude Y. Laporte (ETS Montreal).

**Fuente:** ISO/IEC TR 29110-5-1-1:2012, disponible gratuitamente en standards.iso.org`,
    relacionConOtras: ["29110-4-1", "29110-5-1-2"],
  },
  {
    codigo: "ISO/IEC TR 29110-5-1-2",
    nombre: "Guía del Perfil Basic",
    nombreOriginal: "Management and Engineering Guide: Basic Profile",
    orden: 6,
    slug: "29110-5-1-2",
    tipo: "Technical Report",
    añoPublicacion: 2011,
    audiencia: ["VSEs maduras", "Equipos establecidos"],
    disponibleGratis: true,
    urlDescargaOficial: "https://standards.iso.org/ittf/PubliclyAvailableStandards/c051153_ISO_IEC_TR_29110-5-1-2_2011.zip",
    urlFichaISO: "https://www.iso.org/standard/51153.html",
    urlDeploymentPackage: "https://profs.etsmtl.ca/claporte/english/vse/VSE-Packages/Basic-Profile/",
    colorPrimario: "#EC4899",
    icono: "Award",
    descripcionCorta: "Guía completa de gestión e ingeniería para VSEs maduras con procesos documentados y repetibles.",
    proposito: "Proporcionar una guía detallada de gestión de proyecto e implementación de software para VSEs que desarrollan una sola aplicación sin riesgos especiales, con procesos completos y documentados.",
    puntosClave: [
      "Para VSEs maduras sin riesgos críticos",
      "2 procesos completos: PM (4 actividades) + SI (6 actividades)",
      "Mayor formalidad y documentación que Entry",
      "Roles más especializados",
      "Disponible gratuitamente como TR",
      "Deployment Packages con plantillas completas",
      "Casos de estudio documentados con ROI positivo"
    ],
    contenido: `## ¿Qué es la Parte 5-1-2?

La **ISO/IEC TR 29110-5-1-2:2011** es la guía más utilizada de toda la serie. Es el "manual completo" para VSEs que ya tienen cierta madurez y quieren procesos documentados y repetibles.

### ¿Para quién es?

- VSEs **maduras** (más de 3 años o con experiencia)
- Equipos desarrollando **una sola aplicación** sin riesgos especiales
- VSEs que quieren **mejorar sus procesos** de forma sistemática
- Organizaciones que buscan **certificación** o evaluación formal

### Proceso 1: Gestión de Proyecto (PM)

#### Actividades del PM

| # | Actividad | Descripción | Productos clave |
|---|-----------|-------------|-----------------|
| 1 | **Planificación** | Crear plan de proyecto basado en el SOW | Plan de Proyecto |
| 2 | **Ejecución** | Ejecutar las tareas según el plan | Reportes de avance |
| 3 | **Evaluación y Control** | Monitorear y tomar acciones correctivas | Solicitudes de cambio |
| 4 | **Cierre** | Entregar producto y documentar lecciones | Acta de aceptación |

### Proceso 2: Implementación de Software (SI)

#### Actividades del SI

| # | Actividad | Descripción | Productos clave |
|---|-----------|-------------|-----------------|
| 1 | **Inicio** | Revisar SOW y establecer ambiente de trabajo | Ambiente configurado |
| 2 | **Análisis de Requisitos** | Elicitar y documentar requisitos | Especificación de Requisitos |
| 3 | **Diseño** | Crear arquitectura y diseño detallado | Diseño de Software |
| 4 | **Construcción** | Codificar según diseño | Código fuente + pruebas unitarias |
| 5 | **Integración y Pruebas** | Integrar y ejecutar pruebas | Resultados de pruebas |
| 6 | **Entrega** | Entregar configuración final al cliente | Configuración de Software |

### Roles del Basic Profile

| Rol | Abreviatura | Responsabilidad |
|-----|-------------|-----------------|
| Cliente | CUS | Define requisitos, valida y acepta |
| Líder de Proyecto | PM | Planifica, ejecuta y controla |
| Equipo de Trabajo | WT | Ejecuta las tareas asignadas |
| Analista | AN | Elicita y documenta requisitos |
| Diseñador | DES | Crea diseño y arquitectura |
| Programador | PR | Codifica y prueba unitariamente |

### Beneficios documentados

Según papers académicos del Prof. Laporte:

- **$780,000 USD de ahorro en 3 años** para una empresa que adoptó el estándar
- **Reducción del 40% en defectos** post-entrega
- **Mejora del 30% en cumplimiento de plazos**

### Caso de estudio: Empresa real

Una VSE colombiana de 12 personas implementó el perfil Basic en 6 meses:
- Redujo entregas tardías de 60% a 15%
- Mejoró satisfacción del cliente de 3.2/5 a 4.6/5
- Obtuvo evaluación "Largely Achieved" en primera auditoría

**Fuente:** ISO/IEC TR 29110-5-1-2:2011, disponible gratuitamente en standards.iso.org + Papers del Prof. Laporte (ETS Montreal)`,
    relacionConOtras: ["29110-4-1", "29110-5-1-1"],
  }
];
