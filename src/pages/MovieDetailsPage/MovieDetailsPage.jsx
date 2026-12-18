import { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import MovieDetails from '../../components/MovieDetails/MovieDetails';
import Loader from '../../components/Loader/Loader';
import ErrorMessage from '../../components/ErrorMessage/ErrorMessage';
import './MovieDetailsPage.css';

const API_KEY = import.meta.env.VITE_OMDB_API_KEY;

function MovieDetailsPage() {
  const { imdbID } = useParams();
  const [movie, setMovie] = useState(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(null);

  useEffect(() => {
    async function loadMovie() {
      setError(null);
      setIsLoading(true);

      try {
        const url = `https://www.omdbapi.com/?apikey=${API_KEY}&i=${encodeURIComponent(imdbID)}&plot=full`;
        const response = await fetch(url);
        const data = await response.json();

        if (data.Response === 'False') {
          setError(data.Error);
          setMovie(null);
        } else {
          setMovie(data);
        }
      } catch {
        setError('Не удалось связаться с сервером');
        setMovie(null);
      } finally {
        setIsLoading(false);
      }
    }

    loadMovie();
  }, [imdbID]);

  if (isLoading) {
    return (
      <main className="movie-details-page">
        <div className="container">
          <Loader />
        </div>
      </main>
    );
  }

  if (error) {
    return (
      <main className="movie-details-page">
        <div className="container">
          <ErrorMessage message={error} />
        </div>
      </main>
    );
  }

  return (
    <main className="movie-details-page">
      <div className="container">
        {movie && <MovieDetails movie={movie} />}
      </div>
    </main>
  );
}

export default MovieDetailsPage;
