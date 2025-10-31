import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';

const BookingForm = () => {
  const { flightId } = useParams();
  const [flight, setFlight] = useState(null);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const navigate = useNavigate();

  useEffect(() => {
    fetch('/flights', { credentials: 'include' })
      .then(res => res.json())
      .then(data => {
        const f = data.find(x => String(x.id) === String(flightId));
        setFlight(f);
      })
      .catch(() => setFlight(null));
  }, [flightId]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    // Create passenger first
    const res = await fetch('/passengers', {
      method: 'POST',
      headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
      credentials: 'include',
      body: new URLSearchParams({ name, email, phone })
    });
    const pj = await res.json();
    if (!pj.success) {
      alert('Failed to create passenger');
      return;
    }
    const passengerId = pj.id;
    // Save booking progress in sessionStorage and go to seat selection
    sessionStorage.setItem('booking_flightId', flightId);
    sessionStorage.setItem('booking_passengerId', passengerId);
    sessionStorage.setItem('booking_passengerName', name);
    navigate(`/book/${flightId}/seat`);
  };

  if (!flight) return <div>Loading flight...</div>;

  return (
    <div>
      <h2>Booking for {flight.flightNumber}</h2>
      <p>{flight.origin} → {flight.destination}</p>
      <form onSubmit={handleSubmit}>
        <label>
          Full name:
          <input value={name} onChange={e => setName(e.target.value)} required />
        </label>
        <br />
        <label>
          Email:
          <input type="email" value={email} onChange={e => setEmail(e.target.value)} required />
        </label>
        <br />
        <label>
          Phone:
          <input value={phone} onChange={e => setPhone(e.target.value)} />
        </label>
        <br />
        <button type="submit">Continue to seat selection</button>
      </form>
    </div>
  );
};

export default BookingForm;
