import React, { useState } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import Navbar from './components/Navbar';
import Login from './pages/Login';
import Register from './pages/Register';
import StudentDashboard from './pages/StudentDashboard';
import Services from './pages/Services';
import BookingForm from './pages/BookingForm';
import Bookings from './pages/Bookings';
import Feedback from './pages/Feedback';
import StaffDashboard from './pages/StaffDashboard';
import AdminDashboard from './pages/AdminDashboard';

function App() {
  const [user, setUser] = useState(null);

  const handleLogin = (userData) => {
    setUser(userData);
  };

  const handleLogout = () => {
    setUser(null);
  };

  return (
    <Router>
      {user && <Navbar user={user} onLogout={handleLogout} />}
      
      <Routes>
        <Route path="/" element={!user ? <Login onLogin={handleLogin} /> : <Navigate to={`/${user.role}/dashboard`} />} />
        <Route path="/register" element={<Register />} />
        
        {/* Student Routes */}
        <Route path="/student/dashboard" element={user?.role === 'student' ? <StudentDashboard user={user} /> : <Navigate to="/" />} />
        <Route path="/student/services" element={user?.role === 'student' ? <Services /> : <Navigate to="/" />} />
        <Route path="/student/book" element={user?.role === 'student' ? <BookingForm /> : <Navigate to="/" />} />
        <Route path="/student/bookings" element={user?.role === 'student' ? <Bookings user={user} /> : <Navigate to="/" />} />
        <Route path="/student/feedback" element={user?.role === 'student' ? <Feedback user={user} /> : <Navigate to="/" />} />
        
        {/* Staff Routes */}
        <Route path="/staff/dashboard" element={user?.role === 'staff' ? <StaffDashboard user={user} /> : <Navigate to="/" />} />
        <Route path="/staff/assignments" element={user?.role === 'staff' ? <StaffDashboard user={user} /> : <Navigate to="/" />} />
        
        {/* Admin Routes */}
        <Route path="/admin/dashboard" element={user?.role === 'admin' ? <AdminDashboard user={user} /> : <Navigate to="/" />} />
        <Route path="/admin/services" element={user?.role === 'admin' ? <AdminDashboard user={user} /> : <Navigate to="/" />} />
        <Route path="/admin/bookings" element={user?.role === 'admin' ? <AdminDashboard user={user} /> : <Navigate to="/" />} />
        <Route path="/admin/users" element={user?.role === 'admin' ? <AdminDashboard user={user} /> : <Navigate to="/" />} />
        
        <Route path="*" element={<Navigate to="/" />} />
      </Routes>
    </Router>
  );
}

export default App;
