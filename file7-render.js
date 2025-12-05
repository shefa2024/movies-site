// Render Module - Handles UI rendering
function renderMovies(container) {
  const movieData = getMovies();

  movieData.forEach(movie => {
    const movieCard = createMovieCard(movie);
    container.appendChild(movieCard);
  });
}

function createMovieCard(movie) {
  const card = document.createElement('div');
  card.className = 'movie-card';
  card.innerHTML = `
        <h3>${movie.title}</h3>
        <p>Year: ${movie.year}</p>
        <p>Rating: ${movie.rating}/10</p>
        <p>Genre: ${movie.genre}</p>
    `;
  return card;
}

function clearContainer(container) {
  container.innerHTML = '';
}
