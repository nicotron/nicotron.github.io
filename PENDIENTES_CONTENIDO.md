# Pendientes de Contenido: Imágenes y Textos

Lista de verificación con todas las imágenes y textos que faltan o están con contenido genérico/provisional en la rama `v12_mejoras` para completar el portafolio.

---

## 1. Imágenes que faltan

### A. Asignaturas sin galería en `trabajo.html`
Actualmente estas tres secciones solo tienen texto y no cuentan con imágenes ni galería:

- [ ] **Representación de la Información** (`trabajo.html` → `#trabajo-3`)
  - Carpeta sugerida: `img/trabajo/rep_informacion_01.png` ... (4 a 9 imágenes)
  - *Nota*: En `img/trabajo/` ya existen 6 archivos `.pdf` (` Visualización de Datos.pdf`, `Consumo de Comida A3 PDF.pdf`, `s04c00anamaria00.pdf`, `s04c00isi00004.pdf`, `s04c00pancho00.pdf`, `sc04c01maite00003.pdf`) y 65 archivos `Screenshot *.png` sin clasificar. Revisa si alguno corresponde a esta asignatura para exportarlo como PNG/WebP y renombrarlo.
- [ ] **Physical Computing** (`trabajo.html` → `#trabajo-4`)
  - Carpeta sugerida: `img/trabajo/physical_computing_01.png` ... (fotos de prototipos, sensores, placas, instalaciones o montaje)
- [ ] **Tecnologías Interactivas** (`trabajo.html` → `#trabajo-5`)
  - Carpeta sugerida: `img/trabajo/tecnologias_interactivas_01.png` ... (capturas o fotos de proyectos interactivos y sistemas reactivos)

### B. Proyectos mencionados en `acerca.html` que aún no tienen ficha visual en `trabajo.html`
Estas experiencias están descritas en tu perfil y currículum (`acerca.html`), pero no tienen bloque visual en `trabajo.html`:

- [ ] **FabLab Universidad de Chile** — Impresora 3D de hardware abierto / impresora Delta para pastas y biomateriales (`img/trabajo/fablab_01.png` ...)
- [ ] **UDD Facultad de Medicina** — Plataforma web de simulación clínica y visualizaciones de evaluación (`img/trabajo/udd_medicina_01.png` ...)
- [ ] **InteractivaLab** — Interfaz gráfica interactiva de 55" para manipulación musical (`img/trabajo/interactivalab_01.png` ...)
- [ ] **Movistar Chile** — Portadas y sistemas visuales para reportes anuales de datos (`img/trabajo/movistar_01.png` ...)
- [ ] **Processing Community Day (Santiago / Tucumán / Chile)** — Material gráfico, fotos de charlas/workshops o gráficas generativas (`img/trabajo/pcd_01.png` ...)
- [ ] **UDD Facultad de Diseño — Cuadernos diagramados** — Páginas o spreads de los cuadernos de *Programación Creativa* (`img/trabajo/cuadernos_01.png` ...)

### C. Imágenes de proyectos ya presentes en `trabajo.html` e `index.html`
- [ ] **Archivo Ontogenia — Neurozona (MIM)** (`#proyecto-ontogenia`): hoy reutiliza `img/home/home_lg_ontogenia.png` / `home_2xxl_ontogenia.png`. Faltan imágenes secundarias del montaje en sala o detalles del software (`img/trabajo/ontogenia_01.png` ...).
- [ ] **Archivo Colourdar** (`#proyecto-colourdar`): hoy reutiliza `img/home/home_lg_colourdar.png` / `home_2xxl_colourdar.png`. Faltan vistas de detalle, leyenda o comparación entre ciudades (`img/trabajo/colourdar_01.png` ...).
- [ ] **Archivo Actual** (`#proyecto-actual` e `index.html`): hoy reutiliza `img/home/home_lg.png` / `home_2xxl.png`. El texto original menciona *"Archivos de imagen y video"*, pero no hay clips de video/GIF ni capturas adicionales enlazadas.

### D. Identidad visual y metadatos globales (opcional recomendado)
- [ ] **Favicon e icono táctil**: falta `favicon.ico` / `img/favicon.png` y `apple-touch-icon.png` en las 4 páginas HTML.
- [ ] **Imagen para compartir en redes (`og:image`)**: falta una imagen `1200×630 px` (ej. `img/og-cover.png`) para Open Graph y Twitter Cards en `index.html`, `acerca.html`, `trabajo.html` y `contacto.html`.
- [ ] **Retrato / foto de perfil (opcional)**: en `acerca.html` no hay fotografía tuya ni imagen de taller/estudio.
- [ ] **Limpieza de `img/trabajo/`**: revisar y renombrar o descartar los **65** archivos `Screenshot *.png` y **6** `.pdf` existentes en `img/trabajo/` para saber cuáles se publican y cuáles se archivan fuera del repo.

---

## 2. Textos que faltan o están genéricos

### A. `trabajo.html` — Captions y textos alternativos (`alt`) de las galerías
Actualmente las 22 imágenes visibles usan textos genéricos (`"Ejercicio 01"`, `"Obra 01"`, etc.). Falta reemplazar cada uno por:
- Título o nombre del ejercicio / obra (y autor/año si son trabajos de estudiantes)
- Técnica, algoritmo o lenguaje usado (ej. *Processing*, *P5.js*, *Python*)

Listado exacto a completar:
- [ ] **Introducción a la programación creativa** (`#trabajo-1`):
  - `intro_programacion_0.png` → hoy: `"Introducción a la programación creativa — Ejercicio 01"`
  - `intro_programacion_1.png` → hoy: `"Ejercicio 02"`
  - `intro_programacion_2.png` → hoy: `"Ejercicio 03"`
  - `intro_programacion_3.png` → hoy: `"Ejercicio 04"`
  - `intro_programacion_4.png` → hoy: `"Ejercicio 05"`
  - `intro_programacion_5.png` → hoy: `"Ejercicio 06"`
  - `intro_programacion_6.png` → hoy: `"Ejercicio 07"`
  - `intro_programacion_7.png` → hoy: `"Ejercicio 08"`
  - `intro_programacion_8.png` → hoy: `"Ejercicio 09"`
- [ ] **Programación Creativa** (`#trabajo-2`):
  - `creative_code_00.png` a `creative_code_12.png` (13 imágenes) → hoy: `"Programación Creativa — Obra 01"` a `"Obra 13"`

### B. `trabajo.html` — Casos de estudio y metadatos de proyectos y cursos
- [ ] **Proyectos seleccionados** (`#proyecto-ontogenia`, `#proyecto-colourdar`, `#proyecto-actual`):
  - Año exacto de cada proyecto
  - Rol específico y equipo / contraparte
  - Herramientas y tecnologías utilizadas (lenguajes, librerías, hardware)
  - Reto, proceso y resultado (2–3 párrafos por proyecto si quieres convertirlos en casos de estudio completos)
  - Enlaces externos (repositorio en GitHub, demo en vivo, video o documentación)
- [ ] **Nuevos textos para proyectos aún no agregados en `trabajo.html`**:
  - Ficha de **FabLab Universidad de Chile**
  - Ficha de **UDD Facultad de Medicina**
  - Ficha de **InteractivaLab**
  - Ficha de **Movistar Chile**
- [ ] **Asignaturas (`#trabajo-1` a `#trabajo-5`)**:
  - Universidad(es) y años en que se dictó cada ramo en las tarjetas de `trabajo.html`
  - En `#trabajo-3` (*Representación de la Información*), `#trabajo-4` (*Physical Computing*) y `#trabajo-5` (*Tecnologías Interactivas*): ejemplos concretos de proyectos o encargos realizados por estudiantes, y herramientas usadas (Arduino, Processing, D3.js, TouchDesigner, etc.).

### C. `index.html` y `js/hero.js`
- [ ] **Texto y título de `Archivo Actual`** (`js/hero.js`, slide 1): actualmente dice `"Archivos de imagen y video relacionados a la práctica de escribir código."` — definir si se mantiene como colección general o se vincula a un proyecto específico reciente.
- [ ] **Subtítulos / tags del hero**: revisar si quieres cambiar `"software - docencia"` / `"software - agentes autónomos"` / `"visualización de datos"` por descripciones con año o institución.

### D. `acerca.html`
- [ ] **Fechas faltantes** en las tarjetas de *Experiencias laborales relevantes*:
  - Processing Foundation (Worldwide Advisor & Co-organizador PCD Chile): años exactos
  - FabLab Universidad de Chile: años exactos de la residencia
  - Museo Interactivo Mirador (MIM): año(s)
  - InteractivaLab: año(s)
  - Movistar Chile: año(s)
  - UDD Facultad de Medicina y Facultad de Diseño (en el currículum detallado): años exactos
- [ ] **Confirmar descripción de `Tecnologías Interactivas`** (en el currículum detallado de `acerca.html`, línea 250): se unificó con la descripción de `trabajo.html` porque antes repetía el texto de *Laboratorio de Desarrollo Tecnológico I*. Revisar si el programa oficial UDP 2023–2024 requiere ajustes específicos.
- [ ] **Enlaces externos**: hoy no hay enlaces a LinkedIn, GitHub, Instagram, publicaciones académicas o portafolios complementarios.

### E. `contacto.html` y `js/form-validation.js`
- [ ] **Confirmar correo de destino**: el formulario usa `nicolastroncoso@gmail.com` (extraído del `placeholder` original del proyecto). Confirma si ese es el correo definitivo o si prefieres otro (o un servicio como Formspree / Web3Forms si no quieres depender de `mailto:`).
- [ ] **Horarios / reglas de reserva para estudiantes**: en la sección *"Reserva una hora de docencia"* falta indicar días/horarios disponibles o duración de la tutoría.
- [ ] **Canales alternativos**: enlaces directos (GitHub, LinkedIn o correo visible como texto) para quienes prefieran escribir fuera del formulario.

---

## 3. Convención sugerida al preparar los archivos nuevos

1. **Nombres de archivo**: minúsculas, sin espacios ni tildes, separados por guion bajo o medio:
   - Ejemplo: `img/trabajo/rep_info_01.png`, `img/trabajo/physical_01.png`, `img/trabajo/fablab_delta_01.png`.
2. **Resolución recomendada**:
   - Galerías de `trabajo.html`: `1200px` a `1600px` en el lado mayor (PNG o WebP optimizado, ideal `< 400 KB` por imagen).
   - `og:image`: `1200×630 px`.
3. **Al terminar**: cuando tengas las imágenes en `img/trabajo/` y los textos listos en este documento (o en notas aparte), puedo integrarlos todos en `trabajo.html`, `acerca.html`, `index.html` y `contacto.html` en una sola pasada.
