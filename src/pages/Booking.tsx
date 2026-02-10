import { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { movies } from '../data/movies';
import SeatMap from '../components/SeatMap';
import BookingSummary from '../components/BookingSummary';

// Define theater options
const theaters = [
  {
    id: '1',
    name: 'AMC Metropolis 12',
    location: 'Downtown City Center',
    showtimes: ['12:30', '15:45', '19:00', '22:15'],
  },
  {
    id: '2',
    name: 'Cinemark Grand Plaza',
    location: 'Suburban Mall',
    showtimes: ['11:00', '14:20', '17:40', '21:00', '00:30'],
  },
  {
    id: '3',
    name: 'Regal Horizon Cineplex',
    location: 'East Side Entertainment District',
    showtimes: ['13:15', '16:30', '19:50', '23:10'],
  },
];

export default function Booking() {
  const { id } = useParams<{ id: string }>();
  const movie = movies.find(m => m.id === id);

  const [selectedSeats, setSelectedSeats] = useState<string[]>([]);
  const [selectedTheater, setSelectedTheater] = useState(theaters[0]);
  const [selectedTime, setSelectedTime] = useState(selectedTheater.showtimes[0]);
  const [selectedDate, setSelectedDate] = useState(() => {
    const today = new Date();
    return today.toISOString().split('T')[0]; // YYYY-MM-DD format
  });

  const [isBooked, setIsBooked] = useState(false);
  const [bookingDetails, setBookingDetails] = useState<any>(null);

  if (!movie) {
    return (
      <div style={{ textAlign: 'center', padding: '100px 20px' }}>
        <h2>Movie not found</h2>
      </div>
    );
  }

  const ticketPrice = 12;
  const total = selectedSeats.length * ticketPrice;

  const handleTheaterChange = (theaterId: string) => {
    const theater = theaters.find(t => t.id === theaterId);
    if (theater) {
      setSelectedTheater(theater);
      setSelectedTime(theater.showtimes[0]); // Reset time to first available
    }
  };

  const handleBookTickets = () => {
    if (selectedSeats.length === 0) return;

    setBookingDetails({
      movieTitle: movie.title,
      theater: selectedTheater.name,
      location: selectedTheater.location,
      date: new Date(selectedDate).toLocaleDateString('en-US', {
        weekday: 'long',
        year: 'numeric',
        month: 'long',
        day: 'numeric',
      }),
      time: selectedTime,
      seats: [...selectedSeats],
      total,
      bookingId: `BK${Math.floor(Math.random() * 1000000)}`,
    });

    setIsBooked(true);
  };

  if (isBooked) {
    return (
      <div style={{ maxWidth: '700px', margin: '0 auto', textAlign: 'center' }}>
        <div style={{
          backgroundColor: '#1a2a1a',
          border: '2px solid #4caf50',
          borderRadius: '16px',
          padding: '40px 30px',
          marginBottom: '40px',
        }}>
          <h1 style={{ color: '#4caf50', marginBottom: '20px' }}>Booking Confirmed! 🎉</h1>
          <p style={{ fontSize: '1.2rem', marginBottom: '30px', color: '#d0ffd0' }}>
            Your tickets have been booked successfully.
          </p>

          <div style={{
            backgroundColor: '#0f1a0f',
            borderRadius: '12px',
            padding: '24px',
            textAlign: 'left',
            border: '1px solid #4caf50',
            marginBottom: '30px',
          }}>
            <h3 style={{ color: '#4caf50', marginBottom: '16px' }}>Ticket Details</h3>
            
            <div style={{ display: 'flex', flexDirection: 'column', gap: '12px', color: '#e0ffe0' }}>
              <div><strong>Booking ID:</strong> {bookingDetails.bookingId}</div>
              <div><strong>Movie:</strong> {bookingDetails.movieTitle}</div>
              <div><strong>Theater:</strong> {bookingDetails.theater} ({bookingDetails.location})</div>
              <div><strong>Date:</strong> {bookingDetails.date}</div>
              <div><strong>Showtime:</strong> {bookingDetails.time}</div>
              <div><strong>Seats:</strong> {bookingDetails.seats.join(', ')}</div>
              <div><strong>Total Amount:</strong> ${bookingDetails.total.toFixed(2)}</div>
            </div>
          </div>

          <p style={{ color: '#aaffaa', marginBottom: '30px' }}>
            Thank you for booking with CineBook!<br />
            Enjoy your movie 🍿
          </p>

          <div style={{ display: 'flex', gap: '20px', justifyContent: 'center' }}>
            <Link
              to={`/movie/${id}`}
              style={{
                backgroundColor: '#2a4a2a',
                color: '#90ee90',
                padding: '14px 28px',
                borderRadius: '8px',
                textDecoration: 'none',
                fontWeight: 'bold',
              }}
            >
              Back to Movie
            </Link>
            <Link
              to="/"
              style={{
                backgroundColor: '#4caf50',
                color: 'white',
                padding: '14px 28px',
                borderRadius: '8px',
                textDecoration: 'none',
                fontWeight: 'bold',
              }}
            >
              Back to Home
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div style={{ maxWidth: '1100px', margin: '0 auto' }}>
      <div style={{ marginBottom: '40px' }}>
        <Link 
          to={`/movie/${id}`} 
          style={{ 
            color: '#a0a0ff', 
            textDecoration: 'none', 
            display: 'inline-block', 
            marginBottom: '16px' 
          }}
        >
          ← Back to movie details
        </Link>
        <h1 style={{ fontSize: '2.4rem', marginBottom: '12px' }}>{movie.title}</h1>
        <p style={{ color: '#b0b0ff' }}>
          {movie.duration} • {movie.genre.join(" • ")}
        </p>
      </div>

      {/* Date & Theater selection */}
      <div style={{ 
        display: 'flex', 
        flexWrap: 'wrap', 
        gap: '40px', 
        marginBottom: '60px' 
      }}>
        {/* Date Picker */}
        <div style={{ flex: 1, minWidth: '250px' }}>
          <h2 style={{ fontSize: '1.6rem', marginBottom: '20px' }}>Select Date</h2>
          <input
            type="date"
            value={selectedDate}
            onChange={(e) => setSelectedDate(e.target.value)}
            min={new Date().toISOString().split('T')[0]}
            max={new Date(Date.now() + 30 * 24 * 60 * 60 * 1000).toISOString().split('T')[0]}
            style={{
              width: '100%',
              padding: '14px',
              backgroundColor: '#2a2a4a',
              border: '1px solid #3a3a5a',
              borderRadius: '8px',
              color: '#ffffff',
              fontSize: '1.1rem',
            }}
          />
        </div>

        {/* Theater Selection */}
        <div style={{ flex: 1, minWidth: '250px' }}>
          <h2 style={{ fontSize: '1.6rem', marginBottom: '20px' }}>Select Theater</h2>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
            {theaters.map(theater => (
              <button
                key={theater.id}
                onClick={() => handleTheaterChange(theater.id)}
                style={{
                  padding: '14px 20px',
                  backgroundColor: selectedTheater.id === theater.id ? '#e94560' : '#2a2a4a',
                  color: selectedTheater.id === theater.id ? 'white' : '#d0d0ff',
                  border: 'none',
                  borderRadius: '8px',
                  textAlign: 'left',
                  fontSize: '1.1rem',
                  cursor: 'pointer',
                }}
              >
                <strong>{theater.name}</strong><br />
                <span style={{ fontSize: '0.9rem', opacity: 0.8 }}>{theater.location}</span>
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Showtime selection */}
      <div style={{ marginBottom: '60px' }}>
        <h2 style={{ fontSize: '1.6rem', marginBottom: '20px' }}>
          Showtimes at {selectedTheater.name}
        </h2>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '16px' }}>
          {selectedTheater.showtimes.map(time => (
            <button
              key={time}
              onClick={() => setSelectedTime(time)}
              style={{
                padding: '12px 28px',
                backgroundColor: selectedTime === time ? '#e94560' : '#2a2a4a',
                color: selectedTime === time ? 'white' : '#d0d0ff',
                border: 'none',
                borderRadius: '8px',
                fontSize: '1.1rem',
                cursor: 'pointer',
              }}
            >
              {time}
            </button>
          ))}
        </div>
      </div>

      {/* Seat selection */}
      <div style={{ marginBottom: '60px' }}>
        <h2 style={{ 
          fontSize: '1.6rem', 
          textAlign: 'center', 
          marginBottom: '40px' 
        }}>
          Select your seats
        </h2>

        <div 
          style={{
            background: 'linear-gradient(to top, #ffffff 10%, #888888)',
            height: '8px',
            width: '70%',
            margin: '0 auto 60px',
            borderRadius: '4px',
            boxShadow: '0 10px 20px rgba(255,255,255,0.15)'
          }}
        />

        <SeatMap 
          selectedSeats={selectedSeats}
          onSeatClick={(seatId) => {
            setSelectedSeats(prev => 
              prev.includes(seatId)
                ? prev.filter(s => s !== seatId)
                : [...prev, seatId]
            );
          }}
        />
      </div>

      {/* Summary & Book Button */}
      <BookingSummary 
        movie={movie}
        selectedTime={selectedTime}
        selectedSeats={selectedSeats}
        total={total}
        ticketPrice={ticketPrice}
        onBook={handleBookTickets}
        isBooked={isBooked}
        extraInfo={{ theater: selectedTheater.name, date: selectedDate }} // Pass extra for summary if needed
      />
    </div>
  );
}