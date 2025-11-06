import React, { useState } from 'react';
import Navbar from './components/Navbar';
import SignupForm from './components/SignupForm';
import LoginForm from './components/LoginForm';
import AppointmentBooking from './components/AppointmentBooking';
import LogoutButton from './components/LogoutButton';
import Notification from './components/Notification';
import Reviews from './components/Reviews';
import FindDoctorSearch from './components/FindDoctorSearch';

function App() {
  const [isLoggedIn, setIsLoggedIn] = useState(false); // tracks login status

  const handleLogin = () => setIsLoggedIn(true);
  const handleLogout = () => setIsLoggedIn(false);

  return (
    <div>
      <Navbar />

      {!isLoggedIn ? (
        <div>
          <h2>Please Log In or Sign Up</h2>
          <SignupForm />
          <LoginForm onLogin={handleLogin} />
        </div>
      ) : (
        <div>
          <h2>Welcome to StayHealthy!</h2>
          <FindDoctorSearch /> {/* Doctor search component */}
          <AppointmentBooking />
          <Notification />
          <Reviews />
          <LogoutButton onLogout={handleLogout} />
        </div>
      )}
    </div>
  );
}

export default App;
