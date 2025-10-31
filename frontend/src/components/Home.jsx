import React from 'react';
import { Link } from 'react-router-dom';
import { Paper, Typography, Button, Stack } from '@mui/material';

const Home = () => (
  <Paper elevation={2} sx={{ p: 3 }}>
    <Typography variant="h4" gutterBottom>Welcome</Typography>
    <Typography variant="body1" gutterBottom>
      Use the navigation to manage flights, passengers and bookings.
    </Typography>
    <Stack direction="row" spacing={2} sx={{ mt: 2 }}>
      <Button variant="contained" component={Link} to="/search">Search Flights</Button>
      <Button variant="outlined" component={Link} to="/bookings">My Bookings</Button>
      <Button variant="text" component={Link} to="/login/passenger">Passenger Login</Button>
      <Button variant="text" component={Link} to="/login/atc">ATC Login</Button>
    </Stack>
  </Paper>
);

export default Home;
