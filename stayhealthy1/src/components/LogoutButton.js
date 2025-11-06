import React from 'react';

function LogoutButton({ onLogout }) {
  return (
    <button
      onClick={onLogout}
      style={{
        padding: '8px 16px',
        backgroundColor: '#f44336',
        color: 'white',
        border: 'none',
        borderRadius: '4px',
        cursor: 'pointer',
      }}
    >
      Logout
    </button>
  );
}

export default LogoutButton;
