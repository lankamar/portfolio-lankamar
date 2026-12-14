# LANKAMAR — Portfolio profesional

> **El código se mudó a [lankamar.github.io](https://github.com/lankamar/lankamar.github.io)** el 13/12/2026, con todo este historial incluido. Allí se edita y desde allí se publica la página.
> Este repositorio queda como **antecedente** y como **puente hacia el espejo de Hostinger**: su workflow manual «Deploy to Hostinger» descarga el código de lankamar.github.io, lo arma y lo sube por FTP, porque las credenciales de Hostinger están guardadas acá.

> **Sitio en línea:** [lankamar.github.io](https://lankamar.github.io/) · espejo en Hostinger

| Portada | Proyectos con demo y captura |
|---|---|
| ![Portada del portfolio con presentación, actualidad y publicaciones](docs/img/portada.webp) | ![Página de proyectos con capturas de cada demo](docs/img/proyectos.webp) |

Sitio profesional de Marcelo Omar Lancry Kamycki, Licenciado en Enfermería y Jefe de Enfermería de Clínica Médica en el Hospital de Clínicas «José de San Martín» (UBA). Reúne trayectoria clínica y de gestión, docencia, publicaciones con DOI, proyectos de software con demo y un registro verificable de formación continua.

## Qué problema resuelve

Un perfil que combina 35 años de práctica clínica con desarrollo de software asistido por IA no encaja en un CV tradicional ni en un perfil de GitHub. El sitio responde a tres necesidades:

- **Mostrar el trabajo funcionando.** Cada proyecto lleva su demo o su repositorio, y una captura.
- **Respaldar cada afirmación.** Las publicaciones enlazan su DOI y las credenciales su ficha documental.
- **Proteger datos personales.** Los CV completos no son públicos: se piden por correo y se entregan con un enlace verificado de un solo uso.

**Destinatarios:** equipos que buscan perfiles junior en desarrollo o IA aplicada a salud, instituciones académicas y colegas de enfermería y educación.

## Decisiones de diseño y por qué

1. **React + Vite con rutas estáticas generadas.** Es una aplicación de una sola página, pero `scripts/build-static.mjs` genera un `index.html` con metadatos propios para cada ruta (`seo/`). Así cada sección se indexa y se comparte con su título y descripción.
   - *Alternativa descartada:* SPA pura, en la que todas las rutas compartían los metadatos de la portada.
2. **Datos separados de la interfaz.** Proyectos, repositorios, trayectoria y contadores viven en `data.ts`, y el catálogo de formación en `public/certificaciones.json`. Actualizar el contenido no requiere tocar componentes.
3. **Control automático de lo que se publica.** `scripts/check-public.py` revisa el artefacto antes de publicarlo y falla si encuentra archivos privados, bases de datos o secretos. Responde a un riesgo concreto: el sitio convive con un servicio de CV que maneja datos personales.
4. **CV por solicitud, no por descarga directa.** Los tres perfiles de CV (tecnología/IA, salud/gestión y académico) se entregan tras verificar el correo. Los PDF y el backend viven fuera del repositorio. El detalle está en `CV-001_ESTADO.md`.
5. **Fichas documentales en lugar de afirmaciones sueltas.** Cada credencial tiene su ficha. El sitio aclara que una ficha local no reemplaza la validación de la institución emisora.

## Estructura

- `pages/`: vistas (Sobre mí, Trayectoria, Proyectos, Publicaciones, Docencia, Repositorios, Contacto, CV).
- `components/`: navegación, pie y redes.
- `data.ts`: contenido estructurado.
- `public/`: recursos estáticos, capturas (`capturas/`), credenciales, página de videos y circuito de CV.
- `seo/`: metadatos por ruta.
- `scripts/`: construcción estática, control de archivos públicos y preparación de despliegues.

## Desarrollo local

Requisitos: Node.js 20 o superior.

```bash
npm ci
npm run dev      # servidor de desarrollo
npm run build    # compila, genera rutas estáticas y corre el control de archivos públicos
```

El resultado de `dist/` se publica en el repositorio del sitio (GitHub Pages) y en Hostinger.

## Estado y próximos pasos

- Publicado y en uso, con el circuito de CV habilitado. El QA final de descarga en móvil sigue pendiente (ver `CV-001_ESTADO.md`).
- Próximos pasos: demo propia para los proyectos que hoy solo tienen repositorio y publicación automática desde este repositorio.

## Cómo se construyó

El repositorio partió de una plantilla de Google AI Studio, como indica la referencia «Generated from» de GitHub. Los contenidos, la arquitectura posterior y la administración del sitio son del autor. El desarrollo se hace con agentes de IA bajo un método propio: primero se especifican el problema y los criterios de aceptación, después se prototipa, y cada salida se revisa y se prueba en uso real antes de publicarla.

---

*Investigación de Marcelo, basada en evidencia y a la espera de la revisión de sus pares.*
