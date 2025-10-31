import React, { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';

const ConfirmationPage = () => {
  const { flightId } = useParams();
  const [info, setInfo] = useState({});

  useEffect(() => {
    const bookingId = sessionStorage.getItem('booking_id');
    const passengerName = sessionStorage.getItem('booking_passengerName');
    const seatClass = sessionStorage.getItem('booking_seatClass');
    const seatNumber = sessionStorage.getItem('booking_seatNumber');
    setInfo({ bookingId, passengerName, seatClass, seatNumber, flightId });
  }, [flightId]);

  if (!info.bookingId) return <div>Booking not found.</div>;

  return (
    <div>
      <h2>Booking Confirmed</h2>
      <p>Booking ID: {info.bookingId}</p>
      <p>Passenger: {info.passengerName}</p>
      <p>Flight ID: {info.flightId}</p>
      <p>Class: {info.seatClass} — Seat: {info.seatNumber}</p>
      <p>Thank you for booking.</p>
    </div>
  );
};

export default ConfirmationPage;
