import React, { useState, useEffect } from 'react';
import { Paper, Typography, Grid, Button, Select, MenuItem, FormControl, InputLabel, List, ListItem, ListItemText } from '@mui/material';

const BookingsPage = () => {
  const [passengers, setPassengers] = useState([]);
  const [selectedPassenger, setSelectedPassenger] = useState('');
  const [bookings, setBookings] = useState([]);
  const [role, setRole] = useState('');

  useEffect(() => {
    // Get auth info and preload passengers list for ATC
    (async () => {
      try {
        const meRes = await fetch('/auth/me', { credentials: 'include' });
        const me = await meRes.json();
        if (me.authenticated) {
          setRole(me.role);
          if (me.role === 'passenger') {
            setSelectedPassenger(String(me.passengerId));
          }
        }
      } catch {}

      try {
        const res = await fetch('/passengers', { credentials: 'include' });
        const data = await res.json();
        setPassengers(data);
      } catch {
        setPassengers([]);
      }
    })();
  }, []);

  const loadBookings = async () => {
    if (!selectedPassenger) {
      setBookings([]);
      return;
    }
    const res = await fetch(`/bookings?passengerId=${selectedPassenger}`, { credentials: 'include' });
    const data = await res.json();
    setBookings(data);
  };

  useEffect(() => {
    if (role === 'passenger' && selectedPassenger) {
      loadBookings();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [role, selectedPassenger]);

  return (
    <Paper elevation={2} sx={{ p: 3 }}>
      <Typography variant="h5" gutterBottom>Bookings</Typography>

      {role !== 'passenger' && (
        <Grid container spacing={2} alignItems="center" sx={{ mb: 2 }}>
          <Grid item xs={12} md={6}>
            <FormControl fullWidth>
              <InputLabel id="passenger-select-label">Passenger</InputLabel>
              <Select
                labelId="passenger-select-label"
                value={selectedPassenger}
                label="Passenger"
                onChange={e => setSelectedPassenger(e.target.value)}
              >
                <MenuItem value=""><em>None</em></MenuItem>
                {passengers.map(p => (
                  <MenuItem key={p.id} value={String(p.id)}>{p.name}</MenuItem>
                ))}
              </Select>
            </FormControl>
          </Grid>
          <Grid item xs={12} md={2}>
            <Button fullWidth variant="contained" onClick={loadBookings}>Load</Button>
          </Grid>
        </Grid>
      )}

      {role === 'passenger' && (
        <Button variant="contained" onClick={loadBookings} sx={{ mb: 2 }}>Load My Bookings</Button>
      )}

      <List>
        {bookings.length === 0 && (
          <ListItem><ListItemText primary="No bookings found." /></ListItem>
        )}
        {bookings.map(b => (
          <ListItem key={b.id} divider>
            <ListItemText
              primary={`Flight ${b.flightId} — Seat ${b.seatNumber || 'N/A'} — ${b.seatClass || ''}`}
              secondary={`Status: ${b.status}`}
            />
          </ListItem>
        ))}
      </List>
    </Paper>
  );
};

export default BookingsPage;
