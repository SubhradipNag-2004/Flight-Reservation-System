import React from 'react';
import { useParams, useNavigate } from 'react-router-dom';

const PaymentPage = () => {
  const { flightId } = useParams();
  const navigate = useNavigate();

  const handlePay = async () => {
    // In a real app you'd integrate with a payment gateway.
    // Here we mock payment and create booking using sessionStorage data.
    const passengerId = sessionStorage.getItem('booking_passengerId');
    const seatClass = sessionStorage.getItem('booking_seatClass') || 'Economy';
    const seatNumber = sessionStorage.getItem('booking_seatNumber') || '';

    const res = await fetch('/bookings', {
      method: 'POST',
      headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
      credentials: 'include',
      body: new URLSearchParams({
        flightId,
        passengerId,
        seatClass,
        seatNumber,
        status: 'CONFIRMED'
      })
    });
    const bj = await res.json();
    if (!bj.success) {
      alert('Failed to create booking');
      return;
    }
    // Save booking id for confirmation
    sessionStorage.setItem('booking_id', bj.id);
    navigate(`/book/${flightId}/confirmation`);
  };

  return (
    <div>
      <h2>Payment</h2>
      <p>This is a mocked payment page. Click Pay to complete booking.</p>
      <button onClick={handlePay}>Pay & Confirm Booking</button>
    </div>
  );
};

export default PaymentPage;
