import React, { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';

const SeatSelection = () => {
  const { flightId } = useParams();
  const [seatClass, setSeatClass] = useState('Economy');
  const [seatNumber, setSeatNumber] = useState('');
  const navigate = useNavigate();

  const handleContinue = (e) => {
    e.preventDefault();
    sessionStorage.setItem('booking_seatClass', seatClass);
    sessionStorage.setItem('booking_seatNumber', seatNumber);
    navigate(`/book/${flightId}/payment`);
  };

  return (
    <div>
      <h2>Choose Seat and Class</h2>
      <form onSubmit={handleContinue}>
        <label>
          Class:
          <select value={seatClass} onChange={e => setSeatClass(e.target.value)}>
            <option>Economy</option>
            <option>Premium Economy</option>
            <option>Business</option>
            <option>First</option>
          </select>
        </label>
        <br />
        <label>
          Seat number (optional):
          <input value={seatNumber} onChange={e => setSeatNumber(e.target.value)} placeholder="e.g., 12A" />
        </label>
        <br />
        <button type="submit">Proceed to payment</button>
      </form>
    </div>
  );
};

export default SeatSelection;
