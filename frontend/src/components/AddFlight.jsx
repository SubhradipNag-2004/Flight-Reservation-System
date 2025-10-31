import React, { useState } from "react";
import { Paper, TextField, Grid, Button, Typography, Stack } from '@mui/material';

const AddFlight = ({ onFlightAdded }) => {
    const [flightNumber, setFlightNumber] = useState("");
    const [origin, setOrigin] = useState("");
    const [destination, setDestination] = useState("");
    const [departureTime, setDepartureTime] = useState("");
    const [arrivalTime, setArrivalTime] = useState("");
    const [status, setStatus] = useState("");

    const handleSubmit = async (e) => {
        e.preventDefault();
        const response = await fetch("/flights", {
            method: "POST",
            headers: { "Content-Type": "application/x-www-form-urlencoded" },
            credentials: 'include',
            body: new URLSearchParams({
                flightNumber,
                origin,
                destination,
                departureTime,
                arrivalTime,
                status
            })
        });
        const result = await response.json();
        if (result.success) {
            setFlightNumber("");
            setOrigin("");
            setDestination("");
            setDepartureTime("");
            setArrivalTime("");
            setStatus("");
            if (onFlightAdded) onFlightAdded();
        } else {
            alert("Failed to add flight.");
        }
    };

        return (
                <Paper elevation={2} sx={{ p: 3 }}>
                        <Typography variant="h5" gutterBottom>Add Flight</Typography>
                        <form onSubmit={handleSubmit}>
                            <Grid container spacing={2}>
                                <Grid item xs={12} md={6}>
                                    <TextField label="Flight Number" value={flightNumber} onChange={e => setFlightNumber(e.target.value)} fullWidth required />
                                </Grid>
                                <Grid item xs={12} md={6}>
                                    <TextField label="Origin" value={origin} onChange={e => setOrigin(e.target.value)} fullWidth required />
                                </Grid>
                                <Grid item xs={12} md={6}>
                                    <TextField label="Destination" value={destination} onChange={e => setDestination(e.target.value)} fullWidth required />
                                </Grid>
                                <Grid item xs={12} md={6}>
                                    <TextField label="Departure Time" placeholder="YYYY-MM-DD HH:mm:ss" value={departureTime} onChange={e => setDepartureTime(e.target.value)} fullWidth required />
                                </Grid>
                                <Grid item xs={12} md={6}>
                                    <TextField label="Arrival Time" placeholder="YYYY-MM-DD HH:mm:ss" value={arrivalTime} onChange={e => setArrivalTime(e.target.value)} fullWidth required />
                                </Grid>
                                <Grid item xs={12} md={6}>
                                    <TextField label="Status" value={status} onChange={e => setStatus(e.target.value)} fullWidth />
                                </Grid>
                                <Grid item xs={12}>
                                    <Stack direction="row" spacing={2}>
                                        <Button type="submit" variant="contained">Add Flight</Button>
                                    </Stack>
                                </Grid>
                            </Grid>
                        </form>
                </Paper>
        );
};

export default AddFlight;