import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';

const FlightDetails = () => {
  const { id } = useParams();
  const [flight, setFlight] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    fetch(`/flights`)
      .then(res => res.json())
      .then(data => {
        const f = data.find(x => String(x.id) === String(id));
        setFlight(f);
      })
      .catch(() => setFlight(null));
  }, [id]);

  if (!flight) return <div>Loading flight...</div>;

  return (
    <div>
      <h2>Flight {flight.flightNumber}</h2>
      <p>{flight.origin} → {flight.destination}</p>
      <p>Departure: {flight.departureTime}</p>
      <p>Arrival: {flight.arrivalTime}</p>
      <p>Status: {flight.status}</p>
      <button onClick={() => navigate(`/book/${flight.id}`)}>Book this flight</button>
    </div>
  );
};

export default FlightDetails;
