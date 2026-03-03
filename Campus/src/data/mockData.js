export const services = [
  {
    id: 1,
    name: 'Electrician',
    description: 'Electrical repairs and installations',
    icon: '⚡',
    color: 'from-yellow-400 to-orange-500',
    available: true
  },
  {
    id: 2,
    name: 'Plumber',
    description: 'Plumbing services and repairs',
    icon: '🔧',
    color: 'from-blue-400 to-cyan-500',
    available: true
  },
  {
    id: 3,
    name: 'IT Support',
    description: 'Technical support and troubleshooting',
    icon: '💻',
    color: 'from-purple-400 to-pink-500',
    available: true
  },
  {
    id: 4,
    name: 'Cleaning',
    description: 'Cleaning and maintenance services',
    icon: '🧹',
    color: 'from-green-400 to-teal-500',
    available: true
  },
  {
    id: 5,
    name: 'Event Support',
    description: 'Event planning and support services',
    icon: '🎉',
    color: 'from-red-400 to-pink-500',
    available: true
  }
];

export const mockBookings = [
  {
    id: 1,
    studentId: 1,
    serviceId: 1,
    serviceName: 'Electrician',
    location: 'Hostel Block A, Room 205',
    description: 'Fan not working',
    date: '2024-01-15',
    time: '10:00 AM',
    status: 'pending',
    staffAssigned: null,
    bookedBy: 'student'
  },
  {
    id: 2,
    studentId: 1,
    serviceId: 3,
    serviceName: 'IT Support',
    location: 'Library, Computer Lab 2',
    description: 'Computer not booting',
    date: '2024-01-14',
    time: '2:00 PM',
    status: 'in-progress',
    staffAssigned: 'John Doe',
    bookedBy: 'student'
  },
  {
    id: 3,
    studentId: 1,
    serviceId: 2,
    serviceName: 'Plumber',
    location: 'Hostel Block B, Room 101',
    description: 'Leaking tap',
    date: '2024-01-10',
    time: '11:00 AM',
    status: 'completed',
    staffAssigned: 'Mike Smith',
    bookedBy: 'student'
  }
];

export const mockUsers = [
  {
    id: 1,
    name: 'Student User',
    email: 'student@campus.edu',
    password: 'student123',
    role: 'student',
    rollNumber: 'CS2024001'
  },
  {
    id: 2,
    name: 'Staff User',
    email: 'staff@campus.edu',
    password: 'staff123',
    role: 'staff',
    department: 'Maintenance'
  },
  {
    id: 3,
    name: 'Admin User',
    email: 'admin@campus.edu',
    password: 'admin123',
    role: 'admin'
  }
];

export const mockFeedback = [
  {
    id: 1,
    bookingId: 3,
    studentId: 1,
    rating: 5,
    comment: 'Excellent service! Very prompt and professional.',
    date: '2024-01-11'
  }
];
