import React, { useState, useEffect } from 'react';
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
import AdminServices from './pages/AdminServices';
import AdminBookings from './pages/AdminBookings';
import AdminUsers from './pages/AdminUsers';
import AdminFeedback from './pages/AdminFeedback';
import { mockBookings, mockUsers } from './data/mockData';

function App() {
  const [user, setUser] = useState(() => {
    const saved = localStorage.getItem('currentUser');
    return saved ? JSON.parse(saved) : null;
  });
  
  const [bookings, setBookings] = useState(() => {
    const saved = localStorage.getItem('bookings');
    return saved ? JSON.parse(saved) : mockBookings;
  });
  
  const [users, setUsers] = useState(() => {
    const saved = localStorage.getItem('users');
    return saved ? JSON.parse(saved) : mockUsers;
  });
  
  const [feedbacks, setFeedbacks] = useState(() => {
    const saved = localStorage.getItem('feedbacks');
    return saved ? JSON.parse(saved) : [];
  });

  useEffect(() => {
    localStorage.setItem('currentUser', JSON.stringify(user));
  }, [user]);

  useEffect(() => {
    localStorage.setItem('bookings', JSON.stringify(bookings));
  }, [bookings]);

  useEffect(() => {
    localStorage.setItem('users', JSON.stringify(users));
  }, [users]);

  useEffect(() => {
    localStorage.setItem('feedbacks', JSON.stringify(feedbacks));
  }, [feedbacks]);

  const handleLogin = (userData) => {
    setUser(userData);
  };

  const handleLogout = () => {
    setUser(null);
    localStorage.removeItem('currentUser');
  };

  const handleRegister = (newUser) => {
    setUsers([...users, { ...newUser, id: users.length + 1 }]);
  };

  const addBooking = (booking) => {
    setBookings([...bookings, { ...booking, id: bookings.length + 1 }]);
  };

  const updateBookingStatus = (bookingId, status) => {
    setBookings(bookings.map(b => b.id === bookingId ? { ...b, status } : b));
  };

  const addFeedback = (feedback) => {
    setFeedbacks([...feedbacks, { ...feedback, id: feedbacks.length + 1 }]);
  };

  return (
    <Router>
      {user && <Navbar user={user} onLogout={handleLogout} />}
      
      <Routes>
        <Route path="/" element={!user ? <Login onLogin={handleLogin} users={users} /> : <Navigate to={`/${user.role}/dashboard`} />} />
        <Route path="/register" element={<Register onRegister={handleRegister} />} />
        
        {/* Student Routes */}
        <Route path="/student/dashboard" element={user?.role === 'student' ? <StudentDashboard user={user} bookings={bookings} /> : <Navigate to="/" />} />
        <Route path="/student/services" element={user?.role === 'student' ? <Services user={user} /> : <Navigate to="/" />} />
        <Route path="/student/book" element={user?.role === 'student' ? <BookingForm user={user} addBooking={addBooking} /> : <Navigate to="/" />} />
        <Route path="/student/bookings" element={user?.role === 'student' ? <Bookings user={user} bookings={bookings} /> : <Navigate to="/" />} />
        <Route path="/student/feedback" element={user?.role === 'student' ? <Feedback user={user} bookings={bookings} addFeedback={addFeedback} /> : <Navigate to="/" />} />
        
        {/* Staff Routes */}
        <Route path="/staff/dashboard" element={user?.role === 'staff' ? <StaffDashboard user={user} bookings={bookings} /> : <Navigate to="/" />} />
        <Route path="/staff/services" element={user?.role === 'staff' ? <Services user={user} /> : <Navigate to="/" />} />
        <Route path="/staff/book" element={user?.role === 'staff' ? <BookingForm user={user} addBooking={addBooking} /> : <Navigate to="/" />} />
        <Route path="/staff/bookings" element={user?.role === 'staff' ? <Bookings user={user} bookings={bookings} /> : <Navigate to="/" />} />
        <Route path="/staff/feedback" element={user?.role === 'staff' ? <Feedback user={user} bookings={bookings} addFeedback={addFeedback} /> : <Navigate to="/" />} />
        
        {/* Admin Routes */}
        <Route path="/admin/dashboard" element={user?.role === 'admin' ? <AdminDashboard user={user} bookings={bookings} /> : <Navigate to="/" />} />
        <Route path="/admin/services" element={user?.role === 'admin' ? <AdminServices user={user} /> : <Navigate to="/" />} />
        <Route path="/admin/bookings" element={user?.role === 'admin' ? <AdminBookings user={user} bookings={bookings} updateBookingStatus={updateBookingStatus} /> : <Navigate to="/" />} />
        <Route path="/admin/users" element={user?.role === 'admin' ? <AdminUsers user={user} users={users} /> : <Navigate to="/" />} />
        <Route path="/admin/feedback" element={user?.role === 'admin' ? <AdminFeedback feedbacks={feedbacks} /> : <Navigate to="/" />} />
        
        <Route path="*" element={<Navigate to="/" />} />
      </Routes>
    </Router>
  );
}

export default App;
