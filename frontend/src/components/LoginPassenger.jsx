import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

const LoginPassenger = () => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    const res = await fetch('/auth/login', {
      method: 'POST',
      headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
      credentials: 'include',
      body: new URLSearchParams({ role: 'passenger', name, email, phone })
    });
    const json = await res.json();
    if (json.success) {
      localStorage.setItem('role', 'passenger');
      localStorage.setItem('passengerId', String(json.passengerId));
      navigate('/search');
    } else {
      alert('Login failed: ' + (json.error || 'unknown'));
    }
  };

  return (
    <div>
      <h2>Passenger Login</h2>
      <form onSubmit={handleSubmit}>
        <label>
          Name
          <input value={name} onChange={e => setName(e.target.value)} />
        </label>
        <br />
        <label>
          Email
          <input type="email" value={email} onChange={e => setEmail(e.target.value)} required />
        </label>
        <br />
        <label>
          Phone
          <input value={phone} onChange={e => setPhone(e.target.value)} />
        </label>
        <br />
        <button type="submit">Login</button>
      </form>
    </div>
  );
};

export default LoginPassenger;
