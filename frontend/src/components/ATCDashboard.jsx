import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import AddFlight from './AddFlight';
import { Paper, Typography, Grid, Button, FormControl, InputLabel, Select, MenuItem, List, ListItem, ListItemText } from '@mui/material';

const ATCDashboard = () => {
  const [flights, setFlights] = useState([]);
  const [selectedFlight, setSelectedFlight] = useState('');
  const [passengers, setPassengers] = useState([]);

  const navigate = useNavigate();

  useEffect(() => {
    (async () => {
      try {
        const meRes = await fetch('/auth/me', { credentials: 'include' });
        const me = await meRes.json();
        if (!me.authenticated || me.role !== 'atc') {
          navigate('/auth');
          return;
        }
      } catch {
        navigate('/auth');
        return;
      }
      try {
        const res = await fetch('/flights', { credentials: 'include' });
        const data = await res.json();
        setFlights(Array.isArray(data) ? data : []);
      } catch {
        setFlights([]);
      }
    })();
  }, [navigate]);

  const loadPassengersForFlight = async () => {
    if (!selectedFlight) return;
    const res = await fetch(`/passengers?flightId=${selectedFlight}`, { credentials: 'include' });
    const data = await res.json();
    setPassengers(Array.isArray(data) ? data : []);
  };

  return (
    <Paper elevation={2} sx={{ p: 3 }}>
      <Typography variant="h5" gutterBottom>ATC Dashboard</Typography>
      <section style={{ marginBottom: 16 }}>
        <Typography variant="h6" gutterBottom>Add Flight</Typography>
        <AddFlight />
      </section>

      <section>
        <Typography variant="h6" gutterBottom>View Passengers by Flight</Typography>
        <Grid container spacing={2} alignItems="center" sx={{ mb: 2 }}>
          <Grid item xs={12} md={6}>
            <FormControl fullWidth>
              <InputLabel id="flight-select-label">Flight</InputLabel>
              <Select
                labelId="flight-select-label"
                value={selectedFlight}
                label="Flight"
                onChange={e => setSelectedFlight(e.target.value)}
              >
                <MenuItem value=""><em>None</em></MenuItem>
                {flights.map(f => (
                  <MenuItem key={f.id} value={String(f.id)}>{f.flightNumber} — {f.origin} → {f.destination}</MenuItem>
                ))}
              </Select>
            </FormControl>
          </Grid>
          <Grid item xs={12} md={2}>
            <Button variant="contained" fullWidth onClick={loadPassengersForFlight}>Load</Button>
          </Grid>
        </Grid>

        <List>
          {passengers.length === 0 && (
            <ListItem><ListItemText primary="No passengers found for this flight." /></ListItem>
          )}
          {passengers.map(p => (
            <ListItem key={p.id} divider>
              <ListItemText primary={p.name || '(passenger)'} secondary={`${p.email || ''} ${p.phone ? '— ' + p.phone : ''}`} />
            </ListItem>
          ))}
        </List>
      </section>
    </Paper>
  );
};

export default ATCDashboard;
