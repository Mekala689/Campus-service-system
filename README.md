# Campus Service Booking System

A colorful and modern frontend-only web application built with React.js for managing campus services.

## Features

### User Roles
- **Student**: Book services, track bookings, provide feedback
- **Staff**: View and manage assigned tasks
- **Admin**: Oversee all bookings, services, and users

### Pages
1. **Login & Registration** - Colorful gradient authentication pages
2. **Student Dashboard** - Statistics and quick actions
3. **Service Listing** - Browse available services with vibrant cards
4. **Booking Form** - Submit service requests
5. **Booking Status** - Track request progress with color-coded badges
6. **Feedback** - Rate and review completed services
7. **Staff Dashboard** - Manage assignments
8. **Admin Dashboard** - Complete system overview

## Design Features
- 🎨 Vibrant gradient backgrounds
- 💳 Modern card-based layouts
- 🎯 Icon-based navigation
- ✨ Animated hover effects
- 📱 Fully responsive design
- 🎭 Color-coded status badges (Pending: Yellow, In Progress: Blue, Completed: Green)

## Tech Stack
- React.js (Functional Components)
- React Router (Navigation)
- Tailwind CSS (Styling)
- Mock JSON Data (No backend)

## Installation

1. Install dependencies:
```bash
npm install
```

2. Start the development server:
```bash
npm start
```

3. Open [http://localhost:3000](http://localhost:3000) in your browser

## Demo Credentials

### Student Account
- Email: student@campus.edu
- Password: student123

### Staff Account
- Email: staff@campus.edu
- Password: staff123

### Admin Account
- Email: admin@campus.edu
- Password: admin123

## Project Structure
```
src/
├── components/
│   ├── Navbar.js
│   ├── Sidebar.js
│   ├── ServiceCard.js
│   ├── BookingCard.js
│   └── StatusBadge.js
├── pages/
│   ├── Login.js
│   ├── Register.js
│   ├── StudentDashboard.js
│   ├── Services.js
│   ├── BookingForm.js
│   ├── Bookings.js
│   ├── Feedback.js
│   ├── StaffDashboard.js
│   └── AdminDashboard.js
├── data/
│   └── mockData.js
├── App.js
├── index.js
└── index.css
```

## Available Services
- ⚡ Electrician
- 🔧 Plumber
- 💻 IT Support
- 🧹 Cleaning
- 🎉 Event Support

## Note
This is a frontend-only application using mock data. No backend or database is implemented.
