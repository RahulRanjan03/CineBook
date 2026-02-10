import { Star } from 'lucide-react';
import { Link } from 'react-router-dom';
import { Movie } from '../data/movies';

interface Props {
  movie: Movie;
}

export default function MovieCard({ movie }: Props) {
  return (
    <Link
      to={`/movie/${movie.id}`}
      style={{
        textDecoration: 'none',
        color: 'inherit',
        display: 'block',
        transition: 'transform 0.2s',
      }}
      onMouseOver={(e) => (e.currentTarget.style.transform = 'scale(1.04)')}
      onMouseOut={(e) => (e.currentTarget.style.transform = 'scale(1)')}
    >
      <div
        style={{
          backgroundColor: '#1a1a2e',
          borderRadius: '12px',
          overflow: 'hidden',
          boxShadow: '0 8px 24px rgba(0,0,0,0.4)',
          display: 'flex',
          flexDirection: 'column',
          height: '100%', // helps in grid
        }}
      >
        {/* Poster container - fixed aspect ratio */}
        <div
          style={{
            position: 'relative',
            width: '100%',
            paddingTop: '150%', // 2:3 ratio = height 1.5 × width → padding-top 150%
            overflow: 'hidden',
            backgroundColor: '#0f0f1a', // fallback color while loading
          }}
        >
          <img
            src={movie.poster}
            alt={movie.title}
            style={{
              position: 'absolute',
              top: 0,
              left: 0,
              width: '100%',
              height: '100%',
              objectFit: 'cover',     // Crops if needed, keeps proportions
              objectPosition: 'center',
            }}
            onError={(e) => {
              // Optional: fallback image if URL fails
              (e.target as HTMLImageElement).src = 'https://via.placeholder.com/300x450?text=Poster';
            }}
          />
        </div>

        <div style={{ padding: '16px', flexGrow: 1 }}>
          <h3
            style={{
              fontSize: '1.3rem',
              marginBottom: '8px',
              whiteSpace: 'nowrap',
              overflow: 'hidden',
              textOverflow: 'ellipsis',
            }}
          >
            {movie.title}
          </h3>
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '6px',
              color: '#ffd700',
              marginBottom: '8px',
            }}
          >
            <Star size={16} fill="#ffd700" />
            <span>{movie.rating || 'N/A'}</span>
          </div>
          <p style={{ color: '#b0b0ff', fontSize: '0.95rem', marginBottom: '4px' }}>
            {movie.genre.join(' • ')}
          </p>
          <p style={{ color: '#b0b0ff', fontSize: '0.95rem' }}>{movie.duration}</p>
        </div>
      </div>
    </Link>
  );
}