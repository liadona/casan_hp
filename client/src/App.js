import React, { useState } from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import Login from './pages/Login';
import Dashboard from './pages/Dashboard';
import Upload from './pages/Upload';
import EditDocument from './pages/EditDocument';


function App() {
  const [user, setUser] = useState(localStorage.getItem('token') ? true : false);

  const handleLogin = (token, userInfo) => {
    setUser(true);
  };

  return (
    <BrowserRouter>
      <Routes>
        {!user ? (
          <Route path="*" element={<Login onLogin={handleLogin} />} />
        ) : (
          <>
            <Route path="/" element={<Dashboard />} />
            <Route path="/upload" element={<Upload />} />
            <Route path="*" element={<Navigate to="/" />} />
            <Route path="/edit/:id" element={<EditDocument />} />

          </>
        )}
      </Routes>
    </BrowserRouter>
  );
}

export default App;
