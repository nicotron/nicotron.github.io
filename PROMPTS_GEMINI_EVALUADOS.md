# Evaluación de Prompts vs. Imágenes y Textos Reales del Portafolio

Este documento evalúa los prompts anteriores contrastándolos directamente con las imágenes reales que existen en `img/home/` e `img/trabajo/` y con los textos de `index.html`, `trabajo.html`, `acerca.html` y `style.css`, y entrega la versión corregida de cada prompt para Gemini.

---

## 1. Diagnóstico: qué se encontró al revisar tus imágenes y textos reales

### A. Hallazgos clave en las imágenes existentes
1. **`Archivo Actual` (`img/home/home_xs.png` … `home_2xxl.png`) son placeholders técnicos**:
   - Al inspeccionar `home_xs.png` y `home_lg.png`, muestran texto rotado `"SM 480 360"` y `"SM 600 450"` (imágenes de prueba de breakpoints).
   - **Impacto**: Es la prioridad #1 del sitio, porque hoy es la **primera imagen visible del `index.html`** y del bloque `#proyecto-actual` en `trabajo.html`.
2. **Los 65 `Screenshot *.png` en `img/trabajo/` SÍ cubren gran parte de los ramos sin galería**:
   - Al revisar una muestra (`5.11.31 PM`, `5.27.28 PM`, `5.37.25 PM`, `6.20.51 PM`, `6.41.18 PM`, `6.56.51 PM`, `7.01.11 PM` y `6.55.18 PM`), corresponden a **fotografías reales de talleres y prototipos** (Arduino Uno, sensores ultrasónicos, pads capacitivos con papel aluminio, guantes e-textiles con cinta conductora, cubos cortados a láser conectados a Processing serial) y **sketches reales de Processing**.
   - **Recomendación**: **No generes imágenes con IA** para `#trabajo-4` (*Physical Computing*) ni `#trabajo-5` (*Tecnologías Interactivas*), ni probablemente para `#trabajo-3` (*Representación de la Información*, donde además tienes 6 PDFs como ` Visualización de Datos.pdf` y `Consumo de Comida A3 PDF.pdf`, más `creative_code_10.png` — *"Precipitaciones mm 2014"*). Usar fotos reales le da mucha más credibilidad a tu trabajo docente.
3. **El lenguaje visual de tus obras reales es distinto al de la UI del sitio**:
   - **Ontogenia (`img/home/home_lg_ontogenia.png`)**: NO es una proyección futurista oscura; es un **dibujo científico-generativo ultra fino en tinta negra sobre blanco puro**, hecho con miles de micropuntos (*stippling*) y filamentos ramificados que reconstruyen un corte sagital cerebral.
   - **Colourdar (`img/home/home_lg_colourdar.png`)**: es una **infografía radial de alta precisión sobre fondo blanco**, con un mapa punteado muy tenue al centro y un anillo segmentado continuo en tonos naranja/terracota.
   - **Programación Creativa (`creative_code_00..12.png`)**: combina retículas suizas planas de alto contraste (azul petróleo, amarillo intenso, coral, verde esmeralda) y visualizaciones lineales minimalistas sobre fondo oscuro (`Precipitaciones mm 2014`).

### B. Errores detectados en los prompts anteriores
- **Se forzó la paleta CSS del sitio (`#F6F7F9` + `#EBDABA`) dentro de todas las obras**: en tu portafolio, las obras viven sobre fondos blancos limpios o contrastan con paletas propias (negro/blanco científico en *Ontogenia*, naranja térmico en *Colourdar*, petróleo/amarillo en *Programación Creativa*). Forzar `#EBDABA` en cada prompt volvía todo monocromático y artificial.
- **Prompts de *Ontogenia* y *Colourdar* desconectados de las piezas reales**: sugerían iluminación o colores que contradicen `home_lg_ontogenia.png` y `home_lg_colourdar.png`.
- **Prompts redundantes para docencia**: proponían generar renders de laboratorio para ramos donde ya tienes decenas de fotos reales en `img/trabajo/Screenshot *.png`.
- **Falta de especificidad en materialidad de proyectos de `acerca.html`**:
  - *FabLab U. de Chile* trata específicamente sobre **impresión 3D con pastas/biomateriales y regeneración de flora urbana** (no un render industrial genérico).
  - *UDD Facultad de Medicina* trata sobre **simulación clínica y evaluación del razonamiento clínico** (lectura sobria, accesibilidad, no un dashboard genérico de startup).
  - *InteractivaLab* describe una **interfaz gráfica interactiva de 55" para manipulación musical**.
  - *Movistar Chile* habla de **portadas y sistemas visuales para reportes anuales basados en análisis de datos internos**.

---

## 2. Qué NO generar con IA (usar material real del repo)

- **#trabajo-1 (*Introducción a la programación creativa*)**: ya completo (`intro_programacion_0..8.png`).
- **#trabajo-2 (*Programación Creativa*)**: ya completo (`creative_code_00..12.png`), aunque revisa `creative_code_10.png` (*Precipitaciones mm 2014*) por si prefieres moverlo a *Representación de la Información*.
- **#trabajo-3 (*Representación de la Información*)**: extrae imágenes de los PDFs ya existentes en `img/trabajo/` (` Visualización de Datos.pdf`, `Consumo de Comida A3 PDF.pdf`, etc.).
- **#trabajo-4 (*Physical Computing*) y #trabajo-5 (*Tecnologías Interactivas*)**: selecciona ~6–9 fotos de los 65 `Screenshot *.png` existentes en `img/trabajo/` (recortando el borde blanco/sombra de ventana macOS si quieres un acabado limpio).

---

## 3. Prompts corregidos para Gemini (solo lo que falta)

### Prioridad 1 — Reemplazar placeholders de `Archivo Actual` (`index.html` y `#proyecto-actual`)

En `index.html` (`js/hero.js`), los archivos `home_xs.png` a `home_2xxl.png` necesitan una obra visual real vinculada al texto: *"Archivos de imagen y video relacionados a la práctica de escribir código"* (`software - docencia`).

> **Nota sobre proporciones del Hero**: `home_xs` y `home_lg` actuales son verticales (~`3:4`, ej. `452×600` y `360×480`), mientras que `home_xl`/`xxl` son más anchos. Genera primero una pieza vertical **3:4** (o cuadrada **1:1** de alta resolución para recortar versiones responsive).

#### Prompt 1A — Obra generativa principal para `Archivo Actual` (Recomendado, coherente con `Ontogenia` y `Colourdar`)
- **Destino**: `img/home/home_2xxl.png` (y escalar hacia `xxl`, `xl`, `lg`, `md`, `xs`) + `#proyecto-actual` en `trabajo.html`
- **Formato**: `3:4` vertical (o `1:1`)
```text
Generative computational art print on a pure crisp white background (#FFFFFF), matching a minimalist scientific plotter aesthetic. A dense algorithmic composition of ultra-fine black ink hairline vectors (#020303), modular coordinate grid ticks, and subtle geometric arcs evolving from strict order at the top into organic swarm trajectories below, with a single restrained vermilion accent point (#E84920). High-resolution gallery archival drawing, clean margins, no text, no borders, no mockup frame, 3:4 portrait aspect ratio.
```

#### Prompt 1B — Alternativa estilo retícula suiza de `creative_code_00..08.png`
- **Destino**: alternativa para `Archivo Actual` si prefieres destacar tu línea gráfica geométrica.
- **Formato**: `3:4` vertical
```text
Minimalist Swiss algorithmic graphic composition inspired by creative coding in Processing. Crisp flat geometric grid subdivisions with bold deep teal (#004242), off-white (#F6F7F9), sharp black (#020303), warm coral linework (#E87A5D), and a single geometric yellow square (#F5C400). Clean flat vector output directly filling the canvas, sharp edges, no 3D effects, no shadows, no legible words, 3:4 portrait aspect ratio.
```

---

### Prioridad 2 — Proyectos de `acerca.html` sin ficha visual en `trabajo.html`

#### 2. FabLab Universidad de Chile — *Impresora Delta, Biomateriales y Flora Urbana*
- **Texto en `acerca.html`**: *"Investigación práctica enfocada en la integración de procesos artificiales y biológicos para desarrollar soluciones sostenibles que optimicen la regeneración de flora en las ciudades... adapta una impresora Delta para la impresión con pastas... investiga modelos de crecimiento de especies y diseña propuestas de biomateriales y geometrías..."*
- **Archivo sugerido**: `img/trabajo/fablab_01.png` (`4:3`)
```text
Documentary architectural studio photograph inside a university fabrication lab: a custom open-source Delta 3D printer with black aluminum extrusions and CNC-milled brackets extruding pale organic bio-clay paste layer by layer into a porous, cellular lattice vessel designed to hold moss and small urban plants. Soft natural daylight, clean light concrete workbench, crisp macro detail on the extruded biomaterial texture, authentic research prototype aesthetic (not CGI glossy), 4:3 aspect ratio.
```

#### 3. UDD Facultad de Medicina — *Visualización de Datos para Simulación Clínica*
- **Texto en `acerca.html`**: *"Diseña y desarrolla soluciones de visualización de datos para una plataforma web de simulación clínica, con el objetivo de mejorar la claridad interpretativa y la usabilidad durante evaluaciones del razonamiento clínico."*
- **Archivo sugerido**: `img/trabajo/udd_medicina_01.png` (`4:3`)
```text
Clean flat UI screen presentation on a neutral light grey background (#F6F7F9), showing an accessible clinical reasoning evaluation web platform. Minimalist high-legibility medical interface with structured timeline nodes, step-by-step diagnostic decision trees, and clear comparative bar and radar plots in calm slate blue (#6F96B2), crisp charcoal (#16191D), white cards, and subtle green (#2ECC71) / amber feedback markers. Editorial UX case study presentation, no garbled text or fake unreadable paragraphs, 4:3 aspect ratio.
```

#### 4. InteractivaLab — *Interfaz Gráfica Interactiva de 55" para Manipulación Musical*
- **Texto en `acerca.html`**: *"Liderazgo de diseño de una interfaz gráfica interactiva de 55” para manipulación musical. Trabajo colaborativo con desarrolladores en definición de interacción y experiencia de usuario."*
- **Archivo sugerido**: `img/trabajo/interactivalab_01.png` (`4:3`)
```text
Candid documentary photograph in a dimly lit sound and interaction design studio: two hands interacting directly on a large 55-inch horizontal touchscreen display showing a tactile modular music interface with crisp concentric rhythm rings, waveform arcs, and geometric node connections in luminous white, teal, and warm amber over a matte deep charcoal interface (#16191D). Natural depth of field, authentic hardware prototype feel, no text overlays, 4:3 aspect ratio.
```

#### 5. Movistar Chile — *Portadas y Sistemas Visuales para Reportes Anuales*
- **Texto en `acerca.html`**: *"Diseño de portadas y sistemas visuales para reportes anuales basados en análisis de datos internos."*
- **Archivo sugerido**: `img/trabajo/movistar_01.png` (`4:3`)
```text
Overhead architectural flat-lay photograph of two minimalist printed corporate annual report books resting side by side on a matte light grey table (#F6F7F9). The covers feature clean generative data visualization graphics made of dense parallel frequency lines and structured dot matrices in deep ink black (#020303), corporate cyan-blue (#6F96B2), and subtle metallic foil accents on crisp white stock. High-end Swiss editorial print photography, no readable text, 4:3 aspect ratio.
```

#### 6. Processing Community Day (Santiago / Tucumán / Chile) — *Charlas y Workshop de Patrones Generativos*
- **Texto en `acerca.html`**: *"Diseño y coordinación de eventos digitales (charlas y workshops) enfocados en programación creativa... Diseño y facilitación de un workshop enfocado en patrones visuales y sistemas generativos."*
- **Archivo sugerido**: `img/trabajo/pcd_01.png` (`4:3`)
```text
Clean editorial graphic design showcase on a neutral off-white surface (#F6F7F9): three square algorithmic pattern prints generated with cellular automata and modular rules, featuring bold geometric repetition in deep black (#020303), cobalt blue, and vermilion (#E84920) on crisp white paper. Looks like authentic Processing workshop output sheets arranged cleanly with even margins, no text, 4:3 aspect ratio.
```

#### 7. UDD Facultad de Diseño — *Cuadernos Diagramados de Programación Creativa*
- **Texto en `acerca.html`**: *"Diseña y desarrolla cuadernos diagramados como material complementario para la asignatura Programación Creativa... metodología que combina pensamiento visual y algorítmico."*
- **Archivo sugerido**: `img/trabajo/cuadernos_01.png` (`4:3`)
```text
Overhead studio photograph of an open printed educational workbook on a matte light grey desk (#F6F7F9). Clean editorial Swiss grid layout: left spread shows step-by-step coordinate geometry diagrams, loop brackets, and monochrome grid schematics; right spread shows small square geometric code output studies in flat black, yellow, and teal. Natural soft studio shadow, crisp paper texture, no readable body text, 4:3 aspect ratio.
```

---

### Prioridad 3 — Complementos opcionales (solo si no tienes fotos reales de archivo)

#### 8. Ontogenia (MIM Neurozona) — Vista en sala del museo
- **Contexto real**: Ya tienes el dibujo generativo blanco (`home_lg_ontogenia.png`). Si además quieres mostrar cómo se ve en la sala *Neurozona* del MIM:
- **Archivo sugerido**: `img/trabajo/ontogenia_01.png` (`4:3`)
```text
Architectural exhibition photograph inside a dark contemporary science museum gallery: a wide luminous wall projection displaying ultra-fine white stippled generative brain cross-section drawings and branching neural filaments (thousands of delicate dots and hairline paths) against pure black, subtly reflecting on a dark polished floor with faint visitor silhouettes for scale. Realistic museum photography, no text, 4:3 aspect ratio.
```

#### 9. Colourdar — Vista comparativa de múltiples ciudades
- **Contexto real**: Ya tienes la lámina individual de Río de Janeiro (`home_lg_colourdar.png`). Este prompt genera una lámina hermana con el mismo estilo visual exacto (fondo blanco + anillo térmico segmentado) comparando ciudades:
- **Archivo sugerido**: `img/trabajo/colourdar_01.png` (`4:3`)
```text
Minimalist scientific data visualization print on pure white background (#FFFFFF) in the exact style of radial climate calendar rings: a 2x2 grid of four crisp circular temperature rings made of fine radial color bars shifting smoothly across cool blue, pale grey, warm amber, and deep terracotta orange, with tiny faint stippled country map silhouettes inside each ring. Clean museum-grade archival chart, no legible text, 4:3 aspect ratio.
```

---

### Prioridad 4 — Identidad global (Open Graph y Favicon)

#### 10. Portada para redes sociales (`img/og-cover.png`, `16:9` → recortar/exportar a `1200×630`)
```text
Minimalist editorial portfolio cover on a clean light cool grey canvas (#F6F7F9) matching a refined Swiss layout: generous empty space on the left half; on the right half, a balanced abstract computational artwork combining a fine black stippled organic cluster (inspired by scientific generative drawing) intersecting with a precise circular data ring in muted slate blue (#6F96B2) and warm terracotta (#E84920). Crisp ultra-clean graphic balance, no text, 16:9 aspect ratio.
```

#### 11. Favicon del sitio (`img/favicon.png`, `1:1`)
```text
Ultra-minimal geometric monogram mark centered on a solid light grey square (#F6F7F9): a bold black square frame (#020303) enclosing a single clean diagonal line and a solid warm gold dot (#EBDABA) in the corner. Flat crisp graphic symbol designed to stay sharp at 32x32 pixels, no gradients, no text, 1:1 square.
```

---

## 4. Orden sugerido para generar e integrar

1. **Primero**: Genera **Prompt 1A** (o **1B**) para reemplazar los placeholders `"SM 480 360"` / `"SM 600 450"` de `img/home/home_*.png` (*Archivo Actual*).
2. **Segundo**: Clasifica tus `Screenshot *.png` y PDFs ya existentes en `img/trabajo/` para poblar `#trabajo-3`, `#trabajo-4` y `#trabajo-5` con material auténtico.
3. **Tercero**: Genera los **Prompts 2 al 7** (proyectos de `acerca.html`) y los **Prompts 10 y 11** (`og-cover.png` y `favicon.png`) para completar todo el portafolio.
