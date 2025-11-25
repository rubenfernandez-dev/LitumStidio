/**
 * ARCHIVO PRINCIPAL DE JAVASCRIPT
 * Contiene funcionalidades comunes a todas las páginas
 * Autor: Estudiante
 * Fecha: 2024
 */

// Esperar a que el DOM esté cargado
document.addEventListener('DOMContentLoaded', function() {
    console.log('WebDesign Pro - JavaScript cargado correctamente');
    
    // Inicializar funcionalidades comunes
    initNavigation();
    initScrollEffects();
    loadNews();
});

/**
 * Inicializa la navegación y efectos del header
 */
function initNavigation() {
    const header = document.getElementById('header');
    const navLinks = document.querySelectorAll('.nav-link');
    
    // Efecto de scroll en el header
    window.addEventListener('scroll', function() {
        if (window.scrollY > 100) {
            header.style.backgroundColor = 'rgba(255, 255, 255, 0.95)';
            header.style.backdropFilter = 'blur(10px)';
        } else {
            header.style.backgroundColor = '#ffffff';
            header.style.backdropFilter = 'none';
        }
    });
    
    // Smooth scroll para enlaces internos
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            const href = this.getAttribute('href');
            
            // Si es un enlace a una sección de la misma página
            if (href.startsWith('#')) {
                e.preventDefault();
                const targetSection = document.querySelector(href);
                if (targetSection) {
                    targetSection.scrollIntoView({
                        behavior: 'smooth',
                        block: 'start'
                    });
                }
            }
        });
    });
}

/**
 * Inicializa efectos de scroll y animaciones
 */
function initScrollEffects() {
    // Observador para animaciones al hacer scroll
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };
    
    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, observerOptions);
    
    // Observar elementos que necesitan animación
    const animatedElements = document.querySelectorAll('.service-card, .news-card, .about-content, .contact-item');
    animatedElements.forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(30px)';
        el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        observer.observe(el);
    });
}

/**
 * Carga las noticias desde el archivo JSON
 */
function loadNews() {
    const newsContainer = document.getElementById('news-container');
    
    // Solo ejecutar si estamos en la página de inicio
    if (!newsContainer) return;
    
    // Simular una pequeña demora para mostrar el loading
    setTimeout(() => {
        fetch('data/noticias.json')
            .then(response => {
                if (!response.ok) {
                    throw new Error(`HTTP error! status: ${response.status}`);
                }
                return response.json();
            })
            .then(data => {
                displayNews(data.noticias);
            })
            .catch(error => {
                console.error('Error cargando noticias:', error);
                showNewsError();
            });
    }, 1000);
}

/**
 * Muestra las noticias en el contenedor
 * @param {Array} noticias - Array de objetos noticia
 */
function displayNews(noticias) {
    const newsContainer = document.getElementById('news-container');
    
    if (!noticias || noticias.length === 0) {
        newsContainer.innerHTML = '<p class="no-news">No hay noticias disponibles en este momento.</p>';
        return;
    }
    
    let newsHTML = '';
    
    noticias.forEach((noticia, index) => {
        // Obtener imagen de placeholder temática o usar imagen definida
        const imageUrl = getNewsImage(noticia);
        
        newsHTML += `
            <article class="news-card" style="animation-delay: ${(index + 1) * 0.1}s">
                <div class="news-image">
                    <img src="${imageUrl}" alt="${noticia.titulo}" 
                         loading="lazy"
                         onerror="this.src='https://via.placeholder.com/400x200/3498db/ffffff?text=${encodeURIComponent(noticia.titulo.substring(0, 15))}'"
                         style="width:100%; height:200px; object-fit:cover; border-radius: 8px 8px 0 0;">
                </div>
                <div class="news-content">
                    <div class="news-date">
                        <i class="fas fa-calendar"></i> ${formatDate(noticia.fecha)}
                    </div>
                    <h3 class="news-title">${noticia.titulo}</h3>
                    <p class="news-excerpt">${noticia.extracto}</p>
                    <a href="${noticia.enlace || '#'}" class="news-link" target="_blank">
                        Leer más <i class="fas fa-arrow-right"></i>
                    </a>
                </div>
            </article>
        `;
    });
    
    newsContainer.innerHTML = newsHTML;
}

/**
 * Muestra un mensaje de error al cargar noticias
 */
function showNewsError() {
    const newsContainer = document.getElementById('news-container');
    newsContainer.innerHTML = `
        <div class="news-error">
            <i class="fas fa-exclamation-triangle"></i>
            <p>Error al cargar las noticias. Por favor, inténtalo más tarde.</p>
        </div>
    `;
}

/**
 * Obtiene la imagen apropiada para una noticia
 * @param {Object} noticia - Objeto noticia
 * @returns {string} URL de la imagen
 */
function getNewsImage(noticia) {
    // Si la noticia tiene una imagen específica, usarla
    if (noticia.imagen && !noticia.imagen.includes('img/noticia')) {
        return noticia.imagen;
    }
    
    // Mapear categorías a imágenes temáticas
    const imageMap = {
        'tendencias': 'https://images.unsplash.com/photo-1558655146-9f40138edfeb?w=400&h=200&fit=crop&q=80',
        'seo': 'https://images.unsplash.com/photo-1560472354-b33ff0c44a43?w=400&h=200&fit=crop&q=80',
        'tecnologia': 'https://images.unsplash.com/photo-1518709268805-4e9042af2176?w=400&h=200&fit=crop&q=80',
        'rendimiento': 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=400&h=200&fit=crop&q=80',
        'diseño': 'https://images.unsplash.com/photo-1541462608143-67571c6738dd?w=400&h=200&fit=crop&q=80',
        'seguridad': 'https://images.unsplash.com/photo-1563013544-824ae1b704d3?w=400&h=200&fit=crop&q=80'
    };
    
    // Obtener imagen por categoría o usar imagen genérica
    const defaultImages = [
        'https://images.unsplash.com/photo-1467232004584-a241de8bcf5d?w=400&h=200&fit=crop&q=80',
        'https://images.unsplash.com/photo-1498050108023-c5249f4df085?w=400&h=200&fit=crop&q=80',
        'https://images.unsplash.com/photo-1461749280684-dccba630e2f6?w=400&h=200&fit=crop&q=80',
        'https://images.unsplash.com/photo-1517180102446-f3ece451e9d8?w=400&h=200&fit=crop&q=80',
        'https://images.unsplash.com/photo-1555066931-4365d14bab8c?w=400&h=200&fit=crop&q=80',
        'https://images.unsplash.com/photo-1515879218367-8466d910aaa4?w=400&h=200&fit=crop&q=80'
    ];
    
    return imageMap[noticia.categoria] || defaultImages[noticia.id % defaultImages.length] || defaultImages[0];
}

/**
 * Formatea una fecha en formato español
 * @param {string} dateString - Fecha en formato ISO
 * @returns {string} Fecha formateada
 */
function formatDate(dateString) {
    const date = new Date(dateString);
    const options = { 
        year: 'numeric', 
        month: 'long', 
        day: 'numeric' 
    };
    return date.toLocaleDateString('es-ES', options);
}

/**
 * Genera un color aleatorio para las imágenes placeholder
 * @returns {string} Color hexadecimal
 */
function getRandomColor() {
    const colors = ['#3498db', '#e74c3c', '#2ecc71', '#f39c12', '#9b59b6', '#1abc9c', '#34495e'];
    return colors[Math.floor(Math.random() * colors.length)];
}

/**
 * Utilidad para mostrar notificaciones toast
 * @param {string} message - Mensaje a mostrar
 * @param {string} type - Tipo de notificación (success, error, info)
 */
function showToast(message, type = 'info') {
    // Crear elemento toast
    const toast = document.createElement('div');
    toast.className = `toast toast-${type}`;
    toast.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        background: ${type === 'success' ? '#27ae60' : type === 'error' ? '#e74c3c' : '#3498db'};
        color: white;
        padding: 15px 20px;
        border-radius: 8px;
        box-shadow: 0 4px 12px rgba(0,0,0,0.15);
        z-index: 10000;
        opacity: 0;
        transform: translateX(100%);
        transition: all 0.3s ease;
        max-width: 300px;
        font-size: 14px;
        display: flex;
        align-items: center;
        gap: 10px;
    `;
    
    // Icono según el tipo
    const icon = type === 'success' ? 'fas fa-check-circle' : 
                 type === 'error' ? 'fas fa-exclamation-circle' : 
                 'fas fa-info-circle';
    
    toast.innerHTML = `<i class="${icon}"></i> ${message}`;
    
    document.body.appendChild(toast);
    
    // Animar entrada
    setTimeout(() => {
        toast.style.opacity = '1';
        toast.style.transform = 'translateX(0)';
    }, 100);
    
    // Remover después de 3 segundos
    setTimeout(() => {
        toast.style.opacity = '0';
        toast.style.transform = 'translateX(100%)';
        setTimeout(() => {
            if (toast.parentNode) {
                toast.parentNode.removeChild(toast);
            }
        }, 300);
    }, 3000);
}

/**
 * Utilidad para validar email
 * @param {string} email - Email a validar
 * @returns {boolean} True si es válido
 */
function validateEmail(email) {
    const emailRegex = /^[a-zA-Z0-9._-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,6}$/;
    return emailRegex.test(email);
}

/**
 * Utilidad para sanitizar HTML
 * @param {string} str - String a sanitizar
 * @returns {string} String sanitizado
 */
function sanitizeHTML(str) {
    const temp = document.createElement('div');
    temp.textContent = str;
    return temp.innerHTML;
}

// Exportar funciones globales (para compatibilidad con otros scripts)
window.WebDesignPro = {
    showToast,
    validateEmail,
    sanitizeHTML,
    formatDate
};