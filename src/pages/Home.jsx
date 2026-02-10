import { movies } from '../data/movies';
import MovieCard from '../components/MovieCard';

export default function Home() {
  return (
    <div>
      <h1 style={{
        fontSize: '2.8rem',
        fontWeight: 'bold',
        textAlign: 'center',
        marginBottom: '60px',
        color: '#ffffff'
      }}>
        Now Showing
      </h1>

      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fill, minmax(260px, 1fr))',
        gap: '32px',
        padding: '0 20px'
      }}>
        {movies.map(movie => (
          <MovieCard key={movie.id} movie={movie} />
        ))}
      </div>
    </div>
  );
}