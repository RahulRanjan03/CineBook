import { Link } from 'react-router-dom';

interface AuthFormProps {
  title: string;
  buttonText: string;
  onSubmit: (e: React.FormEvent) => void;
  linkText: string;
  linkTo: string;
  children: React.ReactNode;
}

export default function AuthForm({
  title,
  buttonText,
  onSubmit,
  linkText,
  linkTo,
  children,
}: AuthFormProps) {
  return (
    <div
      style={{
        maxWidth: '420px',
        margin: '80px auto',
        padding: '40px 32px',
        backgroundColor: '#1a1a2e',
        borderRadius: '12px',
        border: '1px solid #2a2a4a',
        boxShadow: '0 10px 30px rgba(0,0,0,0.5)',
      }}
    >
      <h1 style={{ textAlign: 'center', marginBottom: '32px', fontSize: '2rem' }}>
        {title}
      </h1>

      <form onSubmit={onSubmit}>
        {children}

        <button
          type="submit"
          style={{
            width: '100%',
            padding: '14px',
            backgroundColor: '#e94560',
            color: 'white',
            border: 'none',
            borderRadius: '8px',
            fontSize: '1.1rem',
            fontWeight: 'bold',
            margin: '24px 0 16px',
            cursor: 'pointer',
          }}
        >
          {buttonText}
        </button>
      </form>

      <p style={{ textAlign: 'center', color: '#a0a0ff' }}>
        {linkText}{' '}
        <Link
          to={linkTo}
          style={{ color: '#e94560', textDecoration: 'none', fontWeight: 'bold' }}
        >
          here
        </Link>
      </p>
    </div>
  );
}