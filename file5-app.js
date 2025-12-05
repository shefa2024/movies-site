// Main Application JavaScript
console.log('Movies Site App Started');

document.addEventListener('DOMContentLoaded', function() {
    initApp();
});

function initApp() {
    console.log('Initializing application...');
    loadMovies();
}

function loadMovies() {
    const movieList = document.getElementById('movie-list');
    if (movieList) {
        renderMovies(movieList);
    }
}
