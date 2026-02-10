import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import AuthForm from '../components/AuthForm';
import { useAuth } from '../context/AuthContext';

export default function Register() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    if (!name || !email || !password) {
      setError('Please fill in all fields');
      return;
    }

    // Simulate registration success
    // In real app → send to backend, then login
    login(email); // we "log in" the user right after register
    navigate('/');
  };

  return (
    <AuthForm
      title="Create Account"
      buttonText="Sign Up"
      onSubmit={handleSubmit}
      linkText="Already have an account?"
      linkTo="/login"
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
          Full Name
        </label>
        <input
          type="text"
          value={name}
          onChange={(e) => setName(e.target.value)}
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