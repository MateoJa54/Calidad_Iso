# ISO/IEC 29110 — Guía Interactiva

> Aplicación web educativa sobre el estándar ISO/IEC 29110 para Very Small Entities (VSEs).

## 🚀 Stack

- **Astro** — Framework SSG con islands architecture
- **React** — Componentes interactivos (Quiz, Comparador, Buscador)
- **TailwindCSS** — Utility-first CSS framework
- **Fuse.js** — Búsqueda fuzzy en el glosario
- **Lucide** — Iconos

## 📋 Requisitos

- Node.js 20+ 
- npm 9+

## 🛠️ Instalación

```bash
git clone <repo-url>
cd iso29110-guia
npm install
```

## 💻 Comandos

| Comando | Acción |
|---------|--------|
| `npm run dev` | Servidor de desarrollo en `localhost:4321` |
| `npm run build` | Genera el sitio estático en `dist/` |
| `npm run preview` | Sirve el build para preview |

## 📁 Estructura

```
src/
├── components/interactive/  # React islands (Quiz, Comparador, Glosario)
├── data/                    # JSON (glosario, quiz, recursos, equipo) + partes.ts
├── layouts/                 # BaseLayout.astro
├── pages/                   # 9 páginas del sitio
└── styles/                  # Tailwind + estilos globales
```

## 👥 Equipo

- **Mateo** — Líder técnico
- **Mateo C** — Frontend Lead  
- **Eduardo** — Frontend & QA
- **Josué** — Contenido & Documentación

## 📖 Fuentes oficiales

- [ISO Publicly Available Standards](https://standards.iso.org/ittf/PubliclyAvailableStandards/)
- [Deployment Packages — ETS Montreal](https://profs.etsmtl.ca/claporte/english/vse/vse-packages.html)
- [ISO/IEC 29110 Series (JTC1 SC7)](https://committee.iso.org/sites/jtc1sc7/home/projects/flagship-standards/isoiec-29110-series.html)

---

© 2026 — Proyecto académico, Aseguramiento de Calidad de Software, 7° Semestre.
