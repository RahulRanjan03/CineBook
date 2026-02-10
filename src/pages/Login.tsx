import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import AuthForm from '../components/AuthForm';
import { useAuth } from '../context/AuthContext';

export default function Login() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    // Very basic validation (in real app → call API)
    if (!email || !password) {
      setError('Please fill in all fields');
      return;
    }

    // Simulate successful login (in real app → verify with backend)
    login(email); // stores in localStorage + updates context
    navigate('/');
  };

  return (
    <AuthForm
      title="Welcome Back"
      buttonText="Sign In"
      onSubmit={handleSubmit}
      linkText="Don't have an account?"
      linkTo="/register"
    >
      {error && (
        <div style={{
          color: '#ff6b6b',
          marginBottom: '16px',
          textAlign: 'center',
          fontWeight: 'bold'
        }}>
          {error}
        </div>
      )}

      <div style={{ marginBottom: '24px' }}>
        <label style={{ display: 'block', marginBottom: '8px', color: '#c0c0ff', fontWeight: '500' }}>
          Email
        </label>
        <input
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
          style={{
            width: '100%',
            padding: '14px 16px',
            backgroundColor: '#0f0f1a',
            border: '1px solid #3a3a5a',
            borderRadius: '8px',
            color: '#ffffff',
            fontSize: '1rem',
            outline: 'none'
          }}
        />
      </div>

      <div style={{ marginBottom: '16px' }}>
        <label style={{ display: 'block', marginBottom: '8px', color: '#c0c0ff', fontWeight: '500' }}>
          Password
        </label>
        <input
          type="password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
          style={{
            width: '100%',
            padding: '14px 16px',
            backgroundColor: '#0f0f1a',
            border: '1px solid #3a3a5a',
            borderRadius: '8px',
            color: '#ffffff',
            fontSize: '1rem',
            outline: 'none'
          }}
        />
      </div>
    </AuthForm>
  );
}