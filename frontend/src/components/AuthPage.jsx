import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Paper, Typography, ToggleButton, ToggleButtonGroup, TextField, Stack, Button } from '@mui/material';

const AuthPage = () => {
  const [mode, setMode] = useState('login'); // 'login' | 'signup'
  const [role, setRole] = useState('passenger'); // 'passenger' | 'atc'
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const onSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    try {
      const url = mode === 'signup' ? '/auth/signup' : '/auth/login';
      const params = new URLSearchParams();
      params.set('role', role);
      if (role === 'passenger') {
        if (mode === 'signup') {
          params.set('name', name);
        } else if (name) {
          params.set('name', name);
        }
        params.set('email', email);
        if (phone) params.set('phone', phone);
      } else {
        params.set('username', username);
        params.set('password', password);
      }
      const res = await fetch(url, { method: 'POST', headers: { 'Content-Type': 'application/x-www-form-urlencoded' }, credentials: 'include', body: params });
      const json = await res.json();
      if (!res.ok || !json.success) {
        throw new Error(json.error || 'AUTH_FAILED');
      }
      if (json.role === 'passenger' && typeof json.passengerId !== 'undefined') {
        localStorage.setItem('role', 'passenger');
        localStorage.setItem('passengerId', String(json.passengerId));
        navigate('/search');
      } else if (json.role === 'atc') {
        localStorage.setItem('role', 'atc');
        navigate('/atc');
      } else {
        navigate('/');
      }
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <Paper elevation={2} sx={{ p: 3, maxWidth: 540, mx: 'auto' }}>
      <Typography variant="h5" gutterBottom>{mode === 'signup' ? 'Create Account' : 'Sign In'}</Typography>
      <Stack direction="row" spacing={2} sx={{ mb: 2 }}>
        <ToggleButtonGroup
          value={mode}
          exclusive
          onChange={(e, v) => v && setMode(v)}
          size="small"
        >
          <ToggleButton value="login">Login</ToggleButton>
          <ToggleButton value="signup">Sign Up</ToggleButton>
        </ToggleButtonGroup>
        <ToggleButtonGroup
          value={role}
          exclusive
          onChange={(e, v) => v && setRole(v)}
          size="small"
        >
          <ToggleButton value="passenger">Passenger</ToggleButton>
          <ToggleButton value="atc">ATC</ToggleButton>
        </ToggleButtonGroup>
      </Stack>

      <form onSubmit={onSubmit}>
        <Stack spacing={2}>
          {role === 'passenger' ? (
            <>
              <TextField label="Email" type="email" value={email} onChange={e => setEmail(e.target.value)} required fullWidth />
              {(mode === 'signup') && (
                <TextField label="Full Name" value={name} onChange={e => setName(e.target.value)} required fullWidth />
              )}
              <TextField label="Phone" value={phone} onChange={e => setPhone(e.target.value)} fullWidth />
            </>
          ) : (
            <>
              <TextField label="Username" value={username} onChange={e => setUsername(e.target.value)} required fullWidth />
              <TextField label="Password" type="password" value={password} onChange={e => setPassword(e.target.value)} required fullWidth />
            </>
          )}

          {error && <Typography color="error" variant="body2">{error}</Typography>}
          <Button type="submit" variant="contained" disabled={loading}>{loading ? 'Please wait…' : (mode === 'signup' ? 'Sign Up' : 'Login')}</Button>
        </Stack>
      </form>
    </Paper>
  );
};

export default AuthPage;
