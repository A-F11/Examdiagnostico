# Gestión de Biblioteca - Aplicación CRUD 📚

## Nombre del Proyecto
**LibraryBookCRUD** - Gestor de Colección de Libros (Examen Diagnóstico).

## Descripción
Esta es una aplicación web tipo CRUD (Create, Read, Update, Delete) enfocada en la gestión de una colección de libros. La aplicación fue diseñada para funcionar de forma completamente local en el navegador, sin necesidad de instalación de dependencias, base de datos externa ni internet activo, resolviendo así los problemas de conexión. Cuenta con un diseño premium y moderno, utilizando "Glassmorphism", animaciones sutiles y soporte nativo para modo oscuro/claro con una paleta de colores inmersiva.

## Tecnologías Utilizadas
- **HTML5:** Para la estructura semántica de la aplicación.
- **CSS3 (Vanilla):** Para el diseño premium (Glassmorphism, Flexbox, CSS Grid). No se usaron frameworks como TailwindCSS o Bootstrap.
- **JavaScript (ES6+):** Para la manipulación del DOM y la lógica de negocio (CRUD).
- **LocalStorage:** Tecnología nativa del navegador para persistir los datos (base de datos en memoria local), lo cual permite guardar la información incluso tras recargar la página.

## Funcionalidades
La aplicación administra la entidad **Libro**. Cada registro contiene **4 campos** visibles y un identificador único oculto (5 en total):
1. **Título** (Texto)
2. **Autor** (Texto)
3. **Género** (Selector / Menú desplegable)
4. **Año de Publicación** (Número)

**Capacidades CRUD Implementadas:**
- **Crear registros:** Formulario validado para añadir nuevos libros.
- **Consultar registros:** Visualización tabular y adaptativa de todos los libros añadidos.
- **Editar registros:** Posibilidad de cargar un libro existente en el formulario, modificar sus 4 campos y actualizarlo.
- **Eliminar registros:** Botón de eliminación con ventana de confirmación para prevenir borrados por accidente.

## Instrucciones para ejecutar el proyecto

Puesto que esta aplicación utiliza tecnologías nativas web, no es necesario ejecutar ningún comando de instalación como `npm install`.

1. **Abrir el archivo:** Dirígete a la carpeta raíz del proyecto (`ExamenDiagnostico`).
2. **Lanzar en el navegador:** Haz doble clic sobre el archivo `index.html`. Éste se abrirá automáticamente en tu navegador web predeterminado (Chrome, Edge, Firefox, etc.).
3. **¡Listo!** Ya puedes utilizar la aplicación con todas sus funcionalidades. La información se guardará en tu navegador localmente.

## Evidencias o capturas de pantalla
*(Nota para el estudiante: Reemplaza estos textos con los enlaces a tus capturas de pantalla)*

- **Captura 1:** [Inserta aquí tu imagen de la interfaz vacía]
- **Captura 2:** [Inserta aquí tu imagen creando un registro]
- **Captura 3:** [Inserta aquí tu imagen consultando la lista de registros]
- **Captura 4:** [Inserta aquí tu imagen editando un registro]

## Indicación de si se usó IA y para qué
**Sí, se utilizó Inteligencia Artificial.**
- **Asistente:** Antigravity (Gemini).
- **Propósito:** Se usó la IA como herramienta de "Pair Programming" para diseñar y estructurar la aplicación desde cero. La IA generó el código HTML, CSS y JavaScript base, adaptando la arquitectura para usar LocalStorage tras experimentar problemas de conexión a internet con Node.js/Vite. Además, se usó para maquetar el diseño UI/UX premium y estructurar este documento de `README.md`.

---
