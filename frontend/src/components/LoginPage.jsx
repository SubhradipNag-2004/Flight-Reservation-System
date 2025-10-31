import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

const LoginPage = () => {
  const [role, setRole] = useState('passenger');
  const [identifier, setIdentifier] = useState('');
  const navigate = useNavigate();

  const handleLogin = (e) => {
    e.preventDefault();
    // Simple client-side role 'login'. In a real app you'd authenticate.
    localStorage.setItem('role', role);
    if (role === 'atc') {
      navigate('/atc');
    } else {
      // For passenger we can optionally remember an email/identifier
      localStorage.setItem('passengerIdentifier', identifier);
      navigate('/search');
    }
  };

  return (
    <div>
      <h2>Login</h2>
      <form onSubmit={handleLogin}>
        <label>
          Role:
          <select value={role} onChange={e => setRole(e.target.value)}>
            <option value="passenger">Passenger</option>
            <option value="atc">ATC</option>
          </select>
        </label>
        {role === 'passenger' && (
          <label style={{ display: 'block', marginTop: 8 }}>
            Email (optional):
            <input value={identifier} onChange={e => setIdentifier(e.target.value)} placeholder="you@domain.com" />
          </label>
        )}
        <div style={{ marginTop: 8 }}>
          <button type="submit">Continue</button>
        </div>
      </form>
    </div>
  );
};

export default LoginPage;
