import React, { useState, useEffect } from 'react';

const PassengersPage = () => {
  const [passengers, setPassengers] = useState([]);

  useEffect(() => {
    fetch('/passengers', { credentials: 'include' })
      .then(res => res.json())
      .then(data => setPassengers(data))
      .catch(() => setPassengers([]));
  }, []);

  return (
    <div>
      <h2>Passengers</h2>
      <ul>
        {passengers.length === 0 && <li>No passengers found.</li>}
        {passengers.map(p => (
          <li key={p.id}>
            {p.name} — {p.email} — {p.phone}
          </li>
        ))}
      </ul>
    </div>
  );
};

export default PassengersPage;
