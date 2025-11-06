import React, { useState } from 'react';

function FindDoctorSearch() {
  const [query, setQuery] = useState('');
  const [results, setResults] = useState([]);

  const doctors = [
    { name: 'Dr. Smith', specialty: 'Cardiologist' },
    { name: 'Dr. Johnson', specialty: 'Dermatologist' },
    { name: 'Dr. Lee', specialty: 'Pediatrician' },
    { name: 'Dr. Patel', specialty: 'General Physician' },
  ];

  const handleSearch = (e) => {
    e.preventDefault();
    const filtered = doctors.filter(
      (doctor) =>
        doctor.name.toLowerCase().includes(query.toLowerCase()) ||
        doctor.specialty.toLowerCase().includes(query.toLowerCase())
    );
    setResults(filtered);
  };

  return (
    <div>
      <h3>Find a Doctor</h3>
      <form onSubmit={handleSearch}>
        <input
          type="text"
          placeholder="Search by name or specialty"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
        />
        <button type="submit">Search</button>
      </form>

      <ul>
        {results.map((doctor, index) => (
          <li key={index}>
            {doctor.name} - {doctor.specialty}
          </li>
        ))}
      </ul>
    </div>
  );
}

export default FindDoctorSearch;
