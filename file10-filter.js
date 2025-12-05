// Filter Functionality Module
function filterByGenre(genre) {
  const movieData = getMovies();

  if (genre === 'all') {
    return movieData;
  }

  return movieData.filter(movie => movie.genre === genre);
}

function filterByYear(startYear, endYear) {
  const movieData = getMovies();

  return movieData.filter(movie => {
    return movie.year >= startYear && movie.year <= endYear;
  });
}

function filterByRating(minRating) {
  const movieData = getMovies();

  return movieData.filter(movie => movie.rating >= minRating);
}

function getUniqueGenres() {
  const movieData = getMovies();
  const genres = movieData.map(movie => movie.genre);
  return [...new Set(genres)];
}
