const API_KEY = 'dd5bf7b1776a686a6ecfb49e12e4f9b5'; // Replace with your actual API key
const BASE_URL = 'https://api.themoviedb.org/3';
const IMG_BASE_URL = 'https://image.tmdb.org/t/p/w500';

const searchInput = document.getElementById('search-input');
const searchBtn = document.getElementById('search-btn');
const resultsContainer = document.getElementById('results-container');

// Fetch movies from API
async function fetchMovies(query) {
    try {
        const response = await fetch(`${BASE_URL}/search/movie?api_key=${API_KEY}&query=${query}`);
        const data = await response.json();
        return data.results;
    } catch (error) {
        console.error('Error fetching movies:', error);
        return [];
    }
}

// Display movies
function displayMovies(movies) {
    resultsContainer.innerHTML = '';
    
    if (movies.length === 0) {
        resultsContainer.innerHTML = '<div class="no-results">No movies found. Try another search.</div>';
        return;
    }
    
    movies.forEach(movie => {
        const movieCard = document.createElement('div');
        movieCard.classList.add('movie-card');
        
        const posterPath = movie.poster_path 
            ? `${IMG_BASE_URL}${movie.poster_path}`
            : 'https://via.placeholder.com/500x750?text=No+Poster';
            
        const releaseYear = movie.release_date ? movie.release_date.split('-')[0] : 'N/A';
        const voteAverage = movie.vote_average ? movie.vote_average.toFixed(1) : 'N/A';
        
        movieCard.innerHTML = `
            <img src="${posterPath}" alt="${movie.title}" class="movie-poster">
            <div class="movie-info">
                <h3 class="movie-title">${movie.title}</h3>
                <div class="movie-details">
                    <span>${releaseYear}</span>
                    <span><i class="fas fa-star"></i> ${voteAverage}</span>
                </div>
                <p class="movie-overview">${movie.overview || 'No overview available.'}</p>
            </div>
        `;
        
        resultsContainer.appendChild(movieCard);
    });
}

// Search button click handler
searchBtn.addEventListener('click', async () => {
    const query = searchInput.value.trim();
    if (query) {
        const movies = await fetchMovies(query);
        displayMovies(movies);
    }
});

// Enter key handler
searchInput.addEventListener('keypress', async (e) => {
    if (e.key === 'Enter') {
        const query = searchInput.value.trim();
        if (query) {
            const movies = await fetchMovies(query);
            displayMovies(movies);
        }
    }
});