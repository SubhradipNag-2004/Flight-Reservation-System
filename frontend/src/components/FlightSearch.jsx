import React, { useState, useEffect } from "react";
import { Grid, TextField, Button, Card, CardContent, CardActions, Typography, Paper } from '@mui/material';
import { Link } from 'react-router-dom';

const FlightSearch = () => {
    const [source, setSource] = useState("");
    const [destination, setDestination] = useState("");
    const [date, setDate] = useState("");
    const [flights, setFlights] = useState([]);

    // Fetch all flights on initial load
    useEffect(() => {
        // Load all flights on initial load
        fetch("/flights")
            .then(res => res.json())
            .then(data => setFlights(data))
            .catch(() => setFlights([]));
    }, []);

    const handleSearch = async (e) => {
        e.preventDefault();
        // Backend expects origin, destination and departureDate
        const params = new URLSearchParams({ origin: source, destination: destination, departureDate: date });
        const response = await fetch(`/flights?${params.toString()}`);
        const data = await response.json();
        setFlights(data);
    };

    return (
        <Paper elevation={0} sx={{ p: 0 }}>
            <Typography variant="h5" gutterBottom>Search Flights</Typography>
            <form onSubmit={handleSearch}>
                <Grid container spacing={2} alignItems="center">
                    <Grid item xs={12} md={3}>
                        <TextField label="Origin" value={source} onChange={e => setSource(e.target.value)} fullWidth />
                    </Grid>
                    <Grid item xs={12} md={3}>
                        <TextField label="Destination" value={destination} onChange={e => setDestination(e.target.value)} fullWidth />
                    </Grid>
                    <Grid item xs={12} md={3}>
                        <TextField label="Departure Date" type="date" InputLabelProps={{ shrink: true }} value={date} onChange={e => setDate(e.target.value)} fullWidth />
                    </Grid>
                    <Grid item xs={12} md={3}>
                        <Button type="submit" variant="contained" fullWidth sx={{ height: '56px' }}>Search</Button>
                    </Grid>
                </Grid>
            </form>

            <Typography variant="h6" sx={{ mt: 3 }}>Available Flights</Typography>
            {flights.length === 0 && (
                <Typography variant="body2" color="text.secondary">No flights found.</Typography>
            )}
            <Grid container spacing={2} sx={{ mt: 1 }}>
                {flights.map((flight) => (
                    <Grid item xs={12} md={6} lg={4} key={flight.id}>
                        <Card>
                            <CardContent>
                                <Typography variant="h6">{flight.flightNumber}</Typography>
                                <Typography variant="body2" color="text.secondary">{flight.origin} → {flight.destination}</Typography>
                                <Typography variant="body2">Departure: {flight.departureTime}</Typography>
                                <Typography variant="body2">Arrival: {flight.arrivalTime}</Typography>
                                <Typography variant="caption" color="text.secondary">Status: {flight.status}</Typography>
                            </CardContent>
                            <CardActions>
                                <Button size="small" component={Link} to={`/flight/${flight.id}`}>View</Button>
                                <Button size="small" variant="contained" component={Link} to={`/book/${flight.id}`}>Book</Button>
                            </CardActions>
                        </Card>
                    </Grid>
                ))}
            </Grid>
        </Paper>
    );
};

export default FlightSearch;