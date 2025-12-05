// Search Functionality Module
function searchMovies(query) {
  const movieData = getMovies();
  const lowerQuery = query.toLowerCase();

  return movieData.filter(movie => {
    return movie.title.toLowerCase().includes(lowerQuery) ||
      movie.genre.toLowerCase().includes(lowerQuery);
  });
}

function setupSearch() {
  const searchInput = document.getElementById('search-input');
  const movieList = document.getElementById('movie-list');

  if (searchInput) {
    searchInput.addEventListener('input', function (e) {
      const results = searchMovies(e.target.value);
      clearContainer(movieList);
      results.forEach(movie => {
        movieList.appendChild(createMovieCard(movie));
      });
    });
  }
}
