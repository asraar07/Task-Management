import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export default function Header() {
  const { currentUser, logout } = useAuth();
  const navigate = useNavigate();

  const doLogout = async () => {
    try {
      await logout();
      navigate('/login', { replace: true });
    } catch (e) {
      console.error('Logout failed', e);
    }
  };

  return (
    <header className="bg-white dark:bg-gray-800 shadow">
      <div className="max-w-6xl mx-auto p-4 flex items-center justify-between">
        <Link to="/" className="font-bold text-lg">Task Dashboard</Link>
        <div className="flex items-center gap-3">
          <input placeholder="Search..." className="px-3 py-2 border rounded" />
          {currentUser ? (
            <>
              <span className="text-sm">{currentUser.email}</span>
              <button onClick={doLogout} className="px-3 py-2 bg-red-500 text-white rounded">Logout</button>
            </>
          ) : (
            <>
              <Link to="/login" className="px-3 py-2 bg-blue-600 text-white rounded">Login</Link>
              <Link to="/signup" className="px-3 py-2 bg-gray-200 rounded">Sign up</Link>
            </>
          )}
        </div>
      </div>
    </header>
  );
}
