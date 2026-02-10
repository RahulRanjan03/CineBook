import { useParams, Link } from 'react-router-dom';
import { movies } from '../data/movies';
import { Clock, Star, Calendar } from 'lucide-react';

export default function MovieDetail() {
  const { id } = useParams();
  const movie = movies.find(m => m.id === id);

  if (!movie) {
    return (
      <div style={{ textAlign: 'center', padding: '100px 20px' }}>
        <h2>Movie not found</h2>
        <Link to="/" style={{ color: '#e94560', textDecoration: 'none' }}>Back to home</Link>
      </div>
    );
  }

  return (
    <div style={{ maxWidth: '1000px', margin: '0 auto' }}>
      <Link 
        to="/" 
        style={{ 
          color: '#a0a0ff', 
          textDecoration: 'none', 
          display: 'inline-block', 
          marginBottom: '24px' 
        }}
      >
        ← Back to movies
      </Link>

      <div style={{
        display: 'flex',
        flexDirection: 'row',
        gap: '40px',
        flexWrap: 'wrap'
      }}>
        <div style={{ flex: '0 0 320px' }}>
          <img 
            src={movie.poster} 
            alt={movie.title}
            style={{
              width: '100%',
              borderRadius: '12px',
              boxShadow: '0 10px 30px rgba(0,0,0,0.6)',
              objectFit: 'cover'
            }}
          />
        </div>

        <div style={{ flex: '1', minWidth: '300px' }}>
          <h1 style={{ fontSize: '2.6rem', marginBottom: '16px' }}>{movie.title}</h1>
          
          <div style={{
            display: 'flex',
            flexWrap: 'wrap',
            gap: '24px',
            marginBottom: '32px',
            color: '#b0b0ff'
          }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
              <Star size={20} fill="#ffd700" color="#ffd700" />
              <span>{movie.rating}</span>
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
              <Clock size={20} />
              <span>{movie.duration}</span>
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
              <Calendar size={20} />
              <span>2023</span>
            </div>
          </div>

          <div style={{ marginBottom: '32px' }}>
            <h3 style={{ color: '#e94560', marginBottom: '12px', fontSize: '1.4rem' }}>Genres</h3>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '12px' }}>
              {movie.genre.map(g => (
                <span 
                  key={g}
                  style={{
                    backgroundColor: '#2a2a4a',
                    padding: '8px 16px',
                    borderRadius: '20px',
                    fontSize: '0.95rem'
                  }}
                >
                  {g}
                </span>
              ))}
            </div>
          </div>

          <div style={{ marginBottom: '40px' }}>
            <h3 style={{ color: '#e94560', marginBottom: '12px', fontSize: '1.4rem' }}>Synopsis</h3>
            <p style={{ lineHeight: '1.7', color: '#d0d0ff' }}>
              {movie.description}
            </p>
          </div>

          <Link
            to={`/booking/${movie.id}`}
            style={{
              display: 'inline-block',
              backgroundColor: '#e94560',
              color: 'white',
              padding: '16px 40px',
              borderRadius: '8px',
              textDecoration: 'none',
              fontSize: '1.2rem',
              fontWeight: 'bold'
            }}
          >
            Book Tickets
          </Link>
        </div>
      </div>
    </div>
  );
}