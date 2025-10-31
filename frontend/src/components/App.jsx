import React, { useEffect, useState } from 'react';
import { Link, Routes, Route, useNavigate, Navigate } from 'react-router-dom';
import { AppBar, Toolbar, Button, Container, Box, Typography, Stack } from '@mui/material';
import Home from './Home';
import AddFlightPage from './AddFlightPage';
import SearchFlightsPage from './SearchFlightsPage';
import PassengersPage from './PassengersPage';
import BookingsPage from './BookingsPage';
import AuthPage from './AuthPage';
import ATCDashboard from './ATCDashboard';
import FlightDetails from './FlightDetails';
import BookingForm from './BookingForm';
import SeatSelection from './SeatSelection';
import PaymentPage from './PaymentPage';
import ConfirmationPage from './ConfirmationPage';

const App = () => {
    const [auth, setAuth] = useState({ authenticated: false, role: null, passengerId: null });
    const navigate = useNavigate();

    useEffect(() => {
        (async () => {
            try {
                const res = await fetch('/auth/me', { credentials: 'include' });
                const me = await res.json();
                setAuth(me);
            } catch {
                setAuth({ authenticated: false });
            }
        })();
    }, []);

    const handleLogout = async () => {
        try {
            await fetch('/auth/logout', { method: 'POST', credentials: 'include' });
        } catch {}
        localStorage.removeItem('role');
        localStorage.removeItem('passengerId');
        setAuth({ authenticated: false, role: null, passengerId: null });
        navigate('/');
    };

    return (
        <Box>
            <AppBar position="static" color="primary" enableColorOnDark>
                <Toolbar>
                    <Typography variant="h6" sx={{ flexGrow: 1 }}>Airline Reservation</Typography>
                    <Button color="inherit" component={Link} to="/">Home</Button>
                    <Button color="inherit" component={Link} to="/search">Search Flights</Button>
                    <Button color="inherit" component={Link} to="/bookings">My Bookings</Button>
                    {auth.role === 'atc' && (
                        <Button color="inherit" component={Link} to="/atc">ATC Dashboard</Button>
                    )}
                    {!auth.authenticated ? (
                        <Stack direction="row" spacing={1} sx={{ ml: 2 }}>
                            <Button color="inherit" component={Link} to="/auth">Login / Sign Up</Button>
                        </Stack>
                    ) : (
                        <Stack direction="row" spacing={1} sx={{ ml: 2 }}>
                            <Typography variant="body2" sx={{ alignSelf: 'center' }}>
                                {auth.role === 'atc' ? 'Logged in: ATC' : 'Logged in: Passenger'}
                            </Typography>
                            <Button color="inherit" onClick={handleLogout}>Logout</Button>
                        </Stack>
                    )}
                </Toolbar>
            </AppBar>
            <Container sx={{ py: 3 }}>
            <Routes>
                <Route path="/" element={<Home />} />
                <Route path="/auth" element={<AuthPage />} />
                <Route path="/login/passenger" element={<Navigate to="/auth" replace />} />
                <Route path="/login/atc" element={<Navigate to="/auth" replace />} />
                <Route path="/atc" element={<ATCDashboard />} />
                <Route path="/add-flight" element={<AddFlightPage />} />
                <Route path="/search" element={<SearchFlightsPage />} />
                <Route path="/flight/:id" element={<FlightDetails />} />
                <Route path="/book/:flightId" element={<BookingForm />} />
                <Route path="/book/:flightId/seat" element={<SeatSelection />} />
                <Route path="/book/:flightId/payment" element={<PaymentPage />} />
                <Route path="/book/:flightId/confirmation" element={<ConfirmationPage />} />
                <Route path="/passengers" element={<PassengersPage />} />
                <Route path="/bookings" element={<BookingsPage />} />
            </Routes>
            </Container>
        </Box>
    );
};

export default App;