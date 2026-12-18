import { useNavigate } from 'react-router-dom';
import LikeButton from '../LikeButton/LikeButton';
import RatingBadge from '../RatingBadge/RatingBadge';
import './MovieDetails.css';

function MovieDetails({ movie }) {
  const navigate = useNavigate();
  const facts = [
    ['Режиссёр', movie.Director],
    ['Сценарий', movie.Writer],
    ['В ролях', movie.Actors],
    ['Дата выхода', movie.Released],
    ['Язык', movie.Language],
    ['Страна', movie.Country],
    ['Награды', movie.Awards],
    ['Сборы', movie.BoxOffice],
  ];

  return (
    <article className="movie-details">
      <button
        type="button"
        className="movie-details__back"
        onClick={() => navigate(-1)}
      >
        ← Ко всем фильмам
      </button>

      <div className="movie-details__layout">
        <div className="movie-details__poster-col">
          {movie.Poster && movie.Poster !== 'N/A' ? (
            <img
              className="movie-details__poster"
              src={movie.Poster}
              alt={movie.Title}
            />
          ) : (
            <div className="movie-details__poster movie-details__poster--placeholder">
              Постер отсутствует
            </div>
          )}
        </div>

        <div className="movie-details__main">
          <div className="movie-details__heading">
            <div>
              <h1 className="movie-details__title">{movie.Title}</h1>
              <p className="movie-details__meta">
                {[movie.Year, movie.Rated, movie.Runtime].filter(Boolean).join(' · ')}
              </p>
            </div>
            <LikeButton />
          </div>

          <p className="movie-details__genre">{movie.Genre}</p>

          <p className="movie-details__plot">{movie.Plot}</p>

          <div className="movie-details__ratings">
            {(movie.Ratings || []).map((rating) => (
              <RatingBadge
                key={rating.Source}
                source={rating.Source}
                value={rating.Value}
              />
            ))}
          </div>

          <dl className="movie-details__facts">
            {facts
              .filter(([, value]) => value && value !== 'N/A')
              .map(([label, value]) => (
                <div className="movie-details__fact" key={label}>
                  <dt>{label}</dt>
                  <dd>{value}</dd>
                </div>
              ))}
          </dl>
        </div>
      </div>
    </article>
  );
}

export default MovieDetails;
