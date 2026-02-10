import { Movie } from '../data/movies';

interface Props {
  movie: Movie;
  selectedTime: string;
  selectedSeats: string[];
  total: number;
  ticketPrice: number;
  onBook: () => void;
  isBooked: boolean;
  extraInfo?: {
    theater: string;
    date: string; // in YYYY-MM-DD format
  };
}

export default function BookingSummary({
  movie,
  selectedTime,
  selectedSeats,
  total,
  ticketPrice,
  onBook,
  isBooked,
  extraInfo,
}: Props) {
  // Format the date nicely if provided
  const formattedDate = extraInfo?.date
    ? new Date(extraInfo.date).toLocaleDateString('en-US', {
        weekday: 'long',
        year: 'numeric',
        month: 'long',
        day: 'numeric',
      })
    : '—';

  return (
    <div
      style={{
        backgroundColor: '#1a1a2e',
        borderRadius: '12px',
        padding: '24px',
        border: '1px solid #2a2a4a',
        marginTop: '40px',
      }}
    >
      <h2 style={{ fontSize: '1.5rem', marginBottom: '20px' }}>Booking Summary</h2>

      <div style={{ display: 'flex', flexDirection: 'column', gap: '12px', marginBottom: '24px' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between' }}>
          <span>Movie</span>
          <span style={{ fontWeight: 'bold' }}>{movie.title}</span>
        </div>

        <div style={{ display: 'flex', justifyContent: 'space-between' }}>
          <span>Theater</span>
          <span style={{ fontWeight: 'bold' }}>{extraInfo?.theater || '—'}</span>
        </div>

        <div style={{ display: 'flex', justifyContent: 'space-between' }}>
          <span>Date</span>
          <span style={{ fontWeight: 'bold' }}>{formattedDate}</span>
        </div>

        <div style={{ display: 'flex', justifyContent: 'space-between' }}>
          <span>Time</span>
          <span style={{ fontWeight: 'bold' }}>{selectedTime}</span>
        </div>

        <div style={{ display: 'flex', justifyContent: 'space-between' }}>
          <span>Seats</span>
          <span style={{ fontWeight: 'bold' }}>
            {selectedSeats.length ? selectedSeats.join(', ') : '—'}
          </span>
        </div>

        <div style={{ display: 'flex', justifyContent: 'space-between' }}>
          <span>Tickets</span>
          <span style={{ fontWeight: 'bold' }}>
            {selectedSeats.length} × ${ticketPrice}
          </span>
        </div>
      </div>

      <div
        style={{
          borderTop: '1px solid #2a2a4a',
          paddingTop: '16px',
          display: 'flex',
          justifyContent: 'space-between',
          fontSize: '1.4rem',
          fontWeight: 'bold',
        }}
      >
        <span>Total</span>
        <span>${total.toFixed(2)}</span>
      </div>

      <button
        disabled={selectedSeats.length === 0 || isBooked}
        onClick={onBook}
        style={{
          width: '100%',
          padding: '16px',
          marginTop: '24px',
          backgroundColor:
            isBooked ? '#4caf50' :
            selectedSeats.length === 0 ? '#444466' : '#e94560',
          color: 'white',
          border: 'none',
          borderRadius: '8px',
          fontSize: '1.2rem',
          fontWeight: 'bold',
          cursor: (selectedSeats.length === 0 || isBooked) ? 'not-allowed' : 'pointer',
        }}
      >
        {isBooked ? 'Tickets Booked ✓' : 'Book Tickets'}
      </button>

      <p
        style={{
          textAlign: 'center',
          marginTop: '16px',
          fontSize: '0.9rem',
          color: '#8888aa',
        }}
      >
        {isBooked ? 'Enjoy your movie!' : 'Payment is simulated — no real transaction occurs'}
      </p>
    </div>
  );
}