import React, { useState } from 'react';

const AppointmentBooking = () => {
  const [doctor, setDoctor] = useState('');
  const [date, setDate] = useState('');
  const [time, setTime] = useState('');

  const handleBooking = (e) => {
    e.preventDefault();
    alert(`Appointment booked with Dr. ${doctor} on ${date} at ${time}`);
    // Here you can later connect to a backend API
  };

  return (
    <div>
      <h2>Book an Appointment</h2>
      <form onSubmit={handleBooking}>
        <input
          type="text"
          placeholder="Doctor's Name"
          value={doctor}
          onChange={(e) => setDoctor(e.target.value)}
        />
        <input
          type="date"
          value={date}
          onChange={(e) => setDate(e.target.value)}
        />
        <input
          type="time"
          value={time}
          onChange={(e) => setTime(e.target.value)}
        />
        <button type="submit">Book Appointment</button>
      </form>
    </div>
  );
};

export default AppointmentBooking;
