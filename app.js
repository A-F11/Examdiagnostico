// app.js
// Lógica principal de la aplicación CRUD para Libros

// Configuración inicial de variables y selección de elementos del DOM
document.addEventListener('DOMContentLoaded', () => {
    // Referencias a los elementos del DOM
    const form = document.getElementById('book-form');
    const bookIdInput = document.getElementById('book-id');
    const titleInput = document.getElementById('title');
    const authorInput = document.getElementById('author');
    const genreInput = document.getElementById('genre');
    const yearInput = document.getElementById('year');
    
    const tableBody = document.getElementById('books-list');
    const totalBooksSpan = document.getElementById('total-books');
    const emptyState = document.getElementById('empty-state');
    const tableContainer = document.querySelector('.table-container');
    
    const formTitle = document.getElementById('form-title');
    const btnSubmit = document.getElementById('btn-submit');
    const btnCancel = document.getElementById('btn-cancel');

    // Clave para guardar en LocalStorage
    const STORAGE_KEY = 'library_books';

    // Estado local para los libros
    let books = [];

    // --- FUNCIONES CRUD ---

    // 1. Leer (Consultar) los libros desde LocalStorage
    function loadBooks() {
        const storedBooks = localStorage.getItem(STORAGE_KEY);
        if (storedBooks) {
            books = JSON.parse(storedBooks);
        } else {
            books = [];
        }
        renderBooks();
    }

    // Guardar los libros actuales en LocalStorage
    function saveBooks() {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(books));
        renderBooks();
    }

    // 2. Renderizar (Mostrar) los libros en la tabla HTML
    function renderBooks() {
        // Limpiar el contenido actual
        tableBody.innerHTML = '';
        
        // Actualizar contador
        totalBooksSpan.textContent = books.length;

        // Mostrar estado vacío si no hay libros
        if (books.length === 0) {
            emptyState.style.display = 'block';
            tableContainer.style.display = 'none';
            return;
        }

        emptyState.style.display = 'none';
        tableContainer.style.display = 'block';

        // Generar las filas de la tabla dinámicamente
        books.forEach(book => {
            const tr = document.createElement('tr');
            
            tr.innerHTML = `
                <td><strong>${escapeHTML(book.title)}</strong></td>
                <td>${escapeHTML(book.author)}</td>
                <td>
                    <span style="background: rgba(255,255,255,0.1); padding: 4px 8px; border-radius: 4px; font-size: 0.85rem;">
                        ${escapeHTML(book.genre)}
                    </span>
                </td>
                <td>${book.year}</td>
                <td class="actions-cell">
                    <!-- Botón para Editar -->
                    <button class="btn btn-sm btn-edit" onclick="editBook('${book.id}')">Editar</button>
                    <!-- Botón para Eliminar -->
                    <button class="btn btn-sm btn-delete" onclick="deleteBook('${book.id}')">Eliminar</button>
                </td>
            `;
            
            tableBody.appendChild(tr);
        });
    }

    // 3. Crear o Actualizar un libro
    form.addEventListener('submit', (e) => {
        e.preventDefault(); // Evita que se recargue la página

        const id = bookIdInput.value;
        
        // Objeto libro con los 4 campos solicitados
        const newBook = {
            id: id || Date.now().toString(), // Genera un ID único si es nuevo
            title: titleInput.value.trim(),
            author: authorInput.value.trim(),
            genre: genreInput.value,
            year: parseInt(yearInput.value, 10)
        };

        if (id) {
            // Actualizar (Update) un libro existente
            const index = books.findIndex(b => b.id === id);
            if (index !== -1) {
                books[index] = newBook;
                alert('Libro actualizado exitosamente.');
            }
        } else {
            // Crear (Create) un nuevo libro
            books.push(newBook);
            alert('Nuevo libro añadido.');
        }

        saveBooks(); // Guarda y renderiza
        resetForm(); // Limpia el formulario
    });

    // 4. Preparar el formulario para Editar un libro
    window.editBook = function(id) {
        const book = books.find(b => b.id === id);
        if (!book) return;

        // Cargar los datos en el formulario
        bookIdInput.value = book.id;
        titleInput.value = book.title;
        authorInput.value = book.author;
        genreInput.value = book.genre;
        yearInput.value = book.year;

        // Cambiar el estilo visual para indicar que estamos editando
        formTitle.textContent = 'Editar Libro';
        btnSubmit.textContent = 'Actualizar Libro';
        btnCancel.style.display = 'inline-block';
        
        // Hacer scroll suave hacia el formulario (útil en móviles)
        formTitle.scrollIntoView({ behavior: 'smooth' });
    };

    // 5. Eliminar (Delete) un libro
    window.deleteBook = function(id) {
        // Confirmación para evitar borrados accidentales
        if (confirm('¿Estás seguro de que deseas eliminar este libro?')) {
            books = books.filter(b => b.id !== id);
            saveBooks();
            
            // Si el libro que eliminamos era el que se estaba editando, limpiamos el formulario
            if (bookIdInput.value === id) {
                resetForm();
            }
        }
    };

    // Función para limpiar el formulario y volver al estado de "Creación"
    function resetForm() {
        form.reset();
        bookIdInput.value = '';
        formTitle.textContent = 'Añadir Nuevo Libro';
        btnSubmit.textContent = 'Guardar Libro';
        btnCancel.style.display = 'none';
    }

    // Evento para el botón Cancelar
    btnCancel.addEventListener('click', resetForm);

    // Función auxiliar para prevenir ataques XSS (Cross-Site Scripting) básicos
    function escapeHTML(str) {
        const div = document.createElement('div');
        div.textContent = str;
        return div.innerHTML;
    }

    // Iniciar la aplicación
    loadBooks();
});
