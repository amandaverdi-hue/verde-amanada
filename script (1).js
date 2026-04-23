// ========================================
// Cine Verde - JavaScript
// ========================================

// Movies Database
const movies = [
    {
        id: 1,
        title: 'Casablanca Reloaded',
        genre: 'drama',
        year: 2024,
        rating: 8.9,
        director: 'Diretor Renomado',
        cast: ['Ator A', 'Atriz B', 'Ator C'],
        synopsis: 'Uma história clássica de amor e sacrifício em tempos de guerra, reimaginada para os dias modernos com uma perspectiva cinematográfica inovadora.',
        poster: 'https://images.unsplash.com/photo-1485846234645-a62644f84728?w=400&h=600&fit=crop',
        duration: 138
    },
    {
        id: 2,
        title: 'Neon Nights',
        genre: 'ficcao',
        year: 2024,
        rating: 8.5,
        director: 'Cineasta Visionário',
        cast: ['Ator D', 'Atriz E', 'Ator F'],
        synopsis: 'Numa metrópole futurista banhada em neon, um detetive cibernético investiga crimes que desafiam a realidade. Uma jornada visual e emocional através de um mundo digital.',
        poster: 'https://images.unsplash.com/photo-1485846234645-a62644f84728?w=400&h=600&fit=crop',
        duration: 145
    },
    {
        id: 3,
        title: 'Risadas na Chuva',
        genre: 'comedia',
        year: 2023,
        rating: 7.8,
        director: 'Mestre da Comédia',
        cast: ['Ator G', 'Atriz H', 'Ator I'],
        synopsis: 'Uma comédia hilariante sobre dois amigos que tentam resolver seus problemas de vida através de uma série de eventos absurdos e inesperados.',
        poster: 'https://images.unsplash.com/photo-1485846234645-a62644f84728?w=400&h=600&fit=crop',
        duration: 110
    },
    {
        id: 4,
        title: 'Sombras do Passado',
        genre: 'misterio',
        year: 2023,
        rating: 8.2,
        director: 'Suspensista Premiado',
        cast: ['Ator J', 'Atriz K', 'Ator L'],
        synopsis: 'Um investigador privado descobre segredos enterrados há décadas em uma pequena cidade, revelando verdades que alguém preferia manter escondidas.',
        poster: 'https://images.unsplash.com/photo-1485846234645-a62644f84728?w=400&h=600&fit=crop',
        duration: 128
    },
    {
        id: 5,
        title: 'Ação Extrema',
        genre: 'acao',
        year: 2024,
        rating: 7.9,
        director: 'Diretor de Ação',
        cast: ['Ator M', 'Atriz N', 'Ator O'],
        synopsis: 'Um agente secreto é forçado a sair do retiro para uma última missão que o leva ao redor do mundo em perseguições de tirar o fôlego.',
        poster: 'https://images.unsplash.com/photo-1485846234645-a62644f84728?w=400&h=600&fit=crop',
        duration: 142
    },
    {
        id: 6,
        title: 'Aventura nas Montanhas',
        genre: 'aventura',
        year: 2023,
        rating: 8.1,
        director: 'Explorador Cinematográfico',
        cast: ['Ator P', 'Atriz Q', 'Ator R'],
        synopsis: 'Uma expedição em busca de um artefato antigo leva um grupo de aventureiros através de paisagens selvagens e perigos inesperados.',
        poster: 'https://images.unsplash.com/photo-1485846234645-a62644f84728?w=400&h=600&fit=crop',
        duration: 155
    },
    {
        id: 7,
        title: 'Coração Perdido',
        genre: 'romance',
        year: 2024,
        rating: 7.6,
        director: 'Romântica Sensível',
        cast: ['Ator S', 'Atriz T', 'Ator U'],
        synopsis: 'Dois estranhos se encontram em uma estação de trem e descobrem que suas vidas estão conectadas de formas que nunca imaginaram.',
        poster: 'https://images.unsplash.com/photo-1485846234645-a62644f84728?w=400&h=600&fit=crop',
        duration: 118
    },
    {
        id: 8,
        title: 'Pesadelo Noturno',
        genre: 'terror',
        year: 2023,
        rating: 8.3,
        director: 'Mestre do Horror',
        cast: ['Ator V', 'Atriz W', 'Ator X'],
        synopsis: 'Uma família se muda para uma casa antiga que guarda segredos sombrios. O que eles descobrem os forçará a enfrentar seus piores medos.',
        poster: 'https://images.unsplash.com/photo-1485846234645-a62644f84728?w=400&h=600&fit=crop',
        duration: 135
    }
];

// ========================================
// DOM Elements
// ========================================

const menuToggle = document.getElementById('menuToggle');
const navMobile = document.getElementById('navMobile');
const genreButtons = document.querySelectorAll('.genre-btn');
const moviesGrid = document.getElementById('moviesGrid');
const tabButtons = document.querySelectorAll('.tab-btn');
const loginForms = document.querySelectorAll('.login-form');
const contactForm = document.getElementById('contactForm');

// ========================================
// Mobile Menu Toggle
// ========================================

menuToggle.addEventListener('click', () => {
    navMobile.classList.toggle('active');
});

// Close menu when clicking on a link
document.querySelectorAll('.nav-mobile a').forEach(link => {
    link.addEventListener('click', () => {
        navMobile.classList.remove('active');
    });
});

// ========================================
// Genre Filter
// ========================================

let currentGenre = 'todos';

genreButtons.forEach(button => {
    button.addEventListener('click', () => {
        // Remove active class from all buttons
        genreButtons.forEach(btn => btn.classList.remove('active'));
        
        // Add active class to clicked button
        button.classList.add('active');
        
        // Update current genre
        currentGenre = button.dataset.genre;
        
        // Render movies
        renderMovies();
    });
});

// ========================================
// Render Movies
// ========================================

function renderMovies() {
    const filteredMovies = currentGenre === 'todos' 
        ? movies 
        : movies.filter(movie => movie.genre === currentGenre);

    moviesGrid.innerHTML = filteredMovies.map(movie => `
        <div class="movie-card" onclick="viewMovieDetails(${movie.id})">
            <div class="movie-poster">
                <img src="${movie.poster}" alt="${movie.title}">
                <div class="movie-badge">
                    ★ ${movie.rating}
                </div>
                <div class="movie-genre">${capitalizeGenre(movie.genre)}</div>
            </div>
            <div class="movie-info">
                <h3 class="movie-title">${movie.title}</h3>
                <p class="movie-synopsis">${movie.synopsis}</p>
                <p class="movie-director">Dir. ${movie.director}</p>
            </div>
        </div>
    `).join('');
}

// ========================================
// Movie Details
// ========================================

function viewMovieDetails(movieId) {
    const movie = movies.find(m => m.id === movieId);
    if (movie) {
        alert(`
${movie.title}

Gênero: ${capitalizeGenre(movie.genre)}
Ano: ${movie.year}
Duração: ${movie.duration} min
Avaliação: ${movie.rating}/10
Diretor: ${movie.director}

Sinopse:
${movie.synopsis}

Elenco: ${movie.cast.join(', ')}
        `);
    }
}

// ========================================
// Login/Register Tabs
// ========================================

tabButtons.forEach(button => {
    button.addEventListener('click', () => {
        const tabName = button.dataset.tab;
        
        // Remove active class from all buttons and forms
        tabButtons.forEach(btn => btn.classList.remove('active'));
        loginForms.forEach(form => form.classList.remove('active'));
        
        // Add active class to clicked button and corresponding form
        button.classList.add('active');
        document.getElementById(tabName).classList.add('active');
    });
});

// ========================================
// Contact Form
// ========================================

contactForm.addEventListener('submit', (e) => {
    e.preventDefault();
    
    const formData = new FormData(contactForm);
    const data = Object.fromEntries(formData);
    
    // Simulate form submission
    console.log('Form submitted:', data);
    alert('Mensagem enviada com sucesso! Entraremos em contato em breve.');
    contactForm.reset();
});

// ========================================
// Login Form
// ========================================

document.getElementById('login-form').addEventListener('submit', (e) => {
    e.preventDefault();
    alert('Login realizado com sucesso!');
    e.target.reset();
});

document.getElementById('register-form').addEventListener('submit', (e) => {
    e.preventDefault();
    alert('Conta criada com sucesso! Bem-vindo ao Cine Verde!');
    e.target.reset();
});

// ========================================
// Scroll to Sections
// ========================================

function scrollToFilmes() {
    document.getElementById('filmes').scrollIntoView({ behavior: 'smooth' });
}

function scrollToLogin() {
    document.getElementById('login').scrollIntoView({ behavior: 'smooth' });
}

// ========================================
// Utility Functions
// ========================================

function capitalizeGenre(genre) {
    const genreMap = {
        'acao': 'Ação',
        'comedia': 'Comédia',
        'drama': 'Drama',
        'ficcao': 'Ficção Científica',
        'terror': 'Terror',
        'romance': 'Romance',
        'aventura': 'Aventura',
        'misterio': 'Mistério'
    };
    return genreMap[genre] || genre;
}

// ========================================
// Initialize
// ========================================

document.addEventListener('DOMContentLoaded', () => {
    // Set first tab as active
    if (tabButtons.length > 0) {
        tabButtons[0].classList.add('active');
    }
    if (loginForms.length > 0) {
        loginForms[0].classList.add('active');
    }
    
    // Render initial movies
    renderMovies();
    
    // Set first genre button as active
    if (genreButtons.length > 0) {
        genreButtons[0].classList.add('active');
    }
});

// ========================================
// Smooth Scroll for Navigation Links
// ========================================

document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        const href = this.getAttribute('href');
        if (href !== '#' && href !== '#login' && href !== '#contato' && href !== '#filmes' && href !== '#home') {
            return;
        }
        
        e.preventDefault();
        
        if (href === '#') {
            return;
        }
        
        const target = document.querySelector(href);
        if (target) {
            target.scrollIntoView({ behavior: 'smooth' });
        }
    });
});

// ========================================
// Add Animation on Scroll
// ========================================

const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -100px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, observerOptions);

document.querySelectorAll('.movie-card, .info-box, .featured-grid').forEach(el => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(20px)';
    el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
    observer.observe(el);
});
