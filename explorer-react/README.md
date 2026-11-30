Migración de la versión Vanilla TypeScript de **Explorer App** a **React 18 + TypeScript + Tailwind CSS v4**, organizada bajo arquitectura **Atomic Design**, **Custom Hooks tipados** y navegación SPA con **React Router v6**.

🔗 **Aplicación desplegada en Vercel:** [https://explorer-app-react.vercel.app](https://explorer-app-react.vercel.app) *(reemplaza con tu URL real)*

---

## 🛠️ Stack Tecnológico

- **Librería UI:** React 18 + TypeScript
- **Enrutamiento:** React Router v6 (`BrowserRouter`, `Routes`, `Route`, `useParams`, `useNavigate`)
- **Estilos:** Tailwind CSS v4 (`@tailwindcss/vite`)
- **Entorno y Gestor de Paquetes:** Vite + pnpm

---

## 🚀 Requisitos e Instalación Local

### Requisitos previos
- **Node.js:** `v22.12.0` o superior (`node -v`)
- **pnpm:** `v9.0.0` o superior (`pnpm -v`)

### Pasos para ejecutar el proyecto

1. **Clonar el repositorio y entrar al directorio del proyecto:**
   ```bash
   git clone https://github.com/edgarbma/Explorer-App-React.git
   cd Explorer-App-React/explorer-react

   ## 📊 Auditoría S31

- **URL auditada:** https://explorer-app-react.vercel.app/
- **Configuración:** Lighthouse 13.5.0 · Chrome 158.0.0.0 (Incógnito) · Modo Navigation · Dispositivo Desktop
- **Fecha de medición:** 30/11/2026 (10:30 AM CST)
- **Commit base / cierre:** `bd369b3` (rama `feature/country-card-component`)

| Indicador | Antes | Después | Interpretación |
| :--- | :---: | :---: | :--- |
| **Performance /100** | `89` *(ref. monolítica)* | `90` | Rendimiento sobresaliente tras dividir el bundle en chunks por ruta; el hilo principal queda libre (`TBT: 0 ms`). |
| **Accessibility /100** | `95` | `95` | Buena estructura semántica, etiquetas `alt` y `aria-live="polite"` en `RouteLoading`; persisten 2 textos secundarios con contraste bajo (`text-slate-400`). |
| **Best Practices /100** | `100` | `100` | Cumple al 100 % con HTTPS, ausencia de errores en consola, proporciones de imagen y código moderno sin APIs obsoletas. |
| **SEO /100** | `83` | `83` | Título, idioma y enlaces rastreables correctos; pendiente añadir `<meta name="description">` y excluir `/robots.txt` del rewrite SPA. |
| **FCP** | `0.5 s` | `0.4 s` | Primer renderizado de contenido muy rápido gracias a un bundle inicial ligero (`index.js` + `HomePage.js`). |
| **LCP** | `1.5 s` | `1.4 s` | El elemento más grande es la bandera SVG de Brasil (`flagcdn.com/br.svg`), afectado parcialmente por la latencia de conexión externa (`630 ms` de espera). |
| **Speed Index** | `0.8 s` | `0.7 s` | El viewport se completa visualmente en menos de un segundo. |
| **TBT** | `0 ms` | `0 ms` | Sin bloqueo del hilo principal durante la carga inicial. |
| **CLS** | `0.151` | `0.151` | Desplazamiento moderado (`0.122` en el `footer` y `0.075` en tarjetas) provocado por la inyección asíncrona de tarjetas e imágenes sin altura fija. |

| Métrica (Mobile) | Resultado Post-Optimización | Estado / Interpretación |
| :--- | :---: | :--- |
| **Performance /100** | **`90 / 100`** | Supera la meta de S37 (`≥ 85`) y alcanza la meta del Parcial (`≥ 90`) incluso bajo red Slow 4G. |
| **Accessibility /100** | **`96 / 100`** | Sin errores de contraste en la vista inicial y con atributos `alt` completos en todas las banderas. |
| **Best Practices /100** | **`100 / 100`** | Imágenes con relación de aspecto correcta, resolución adecuada y cero errores en consola. |
| **SEO /100** | **`83 / 100`** | Mantiene rastreabilidad y etiquetas `alt` válidas. |
| **FCP** | **`1.4 s`** | Primer renderizado rápido en emulación móvil Slow 4G. |
| **LCP** | **`2.6 s`** | Elemento LCP: `Bandera de El Salvador` (`flagcdn.com/sv.svg`), validado con `loading="eager"` y `fetchPriority="high"`. |
| **Speed Index** | **`1.4 s`** | Completado visual del viewport inicial en 1.4 segundos. |
| **TBT** | **`30 ms`** | Bloqueo mínimo del hilo principal en hardware móvil emulado. |
| **CLS** | **`0.155`** | El contenedor `aspect-[8/5]` y `width="320" height="200"` eliminaron el salto interno de las imágenes (`0.000` en `<img>`). |

