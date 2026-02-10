interface Props {
  id: string;
  status?: 'available' | 'booked' | 'selected';
  onClick: () => void;
}

export default function Seat({ id, status = 'available', onClick }: Props) {
  let style: React.CSSProperties = {
    width: '40px',
    height: '40px',
    borderRadius: '6px',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    fontSize: '0.9rem',
    fontWeight: 'bold',
    transition: 'all 0.15s',
    cursor: 'pointer',
  };

  if (status === 'booked') {
    style = {
      ...style,
      backgroundColor: '#3a3a5a',
      color: '#666688',
      cursor: 'not-allowed',
    };
  } else if (status === 'selected') {
    style = {
      ...style,
      backgroundColor: '#e94560',
      color: 'white',
    };
  } else {
    style = {
      ...style,
      backgroundColor: '#4a4a6a',
      color: '#d0d0ff',
    };
  }

  return (
    <div style={style} onClick={status !== 'booked' ? onClick : undefined}>
      {id}
    </div>
  );
}