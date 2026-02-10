import Seat from './Seat';

interface Props {
  selectedSeats: string[];
  onSeatClick: (id: string) => void;
}

export default function SeatMap({ selectedSeats, onSeatClick }: Props) {
  const rows = ['A', 'B', 'C', 'D', 'E', 'F', 'G', 'H'];
  const seatsPerRow = 12;

  return (
    <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '24px' }}>
      <div
        className="screen"
        style={{
          background: 'linear-gradient(to top, #ffffff 10%, #888888)',
          height: '8px',
          width: '70%',
          marginBottom: '40px',
          borderRadius: '4px',
          boxShadow: '0 10px 20px rgba(255,255,255,0.2)',
        }}
      />

      {rows.map((row) => (
        <div key={row} style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
          <div
            style={{
              width: '40px',
              textAlign: 'right',
              fontWeight: 'bold',
              color: '#8888aa',
              paddingRight: '8px',
            }}
          >
            {row}
          </div>
          <div style={{ display: 'flex', gap: '8px' }}>
            {Array.from({ length: seatsPerRow }, (_, i) => {
              const seatId = `${row}${i + 1}`;
              const isSelected = selectedSeats.includes(seatId);
              const status = isSelected ? 'selected' : 'available'; // you can add booked logic later

              return (
                <Seat
                  key={seatId}
                  id={seatId}
                  status={status}
                  onClick={() => onSeatClick(seatId)}
                />
              );
            })}
          </div>
        </div>
      ))}

      <div
        style={{
          marginTop: '32px',
          display: 'flex',
          gap: '32px',
          fontSize: '0.95rem',
          color: '#b0b0ff',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
          <div style={{ width: '20px', height: '20px', backgroundColor: '#4a4a6a', borderRadius: '4px' }} />
          Available
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
          <div style={{ width: '20px', height: '20px', backgroundColor: '#e94560', borderRadius: '4px' }} />
          Selected
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
          <div style={{ width: '20px', height: '20px', backgroundColor: '#3a3a5a', borderRadius: '4px' }} />
          Booked
        </div>
      </div>
    </div>
  );
}