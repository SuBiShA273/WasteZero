// Sample data for waste collection volunteer attendance management

export const sampleVolunteers = [
  {
    id: 'v1',
    name: 'Sarah Johnson',
    email: 'sarah.johnson@email.com',
    phone: '+1-555-0123',
    role: 'Volunteer',
    joinDate: '2024-01-15',
    status: 'Active'
  },
  {
    id: 'v2',
    name: 'Mike Chen',
    email: 'mike.chen@email.com',
    phone: '+1-555-0124',
    role: 'Volunteer',
    joinDate: '2024-02-10',
    status: 'Active'
  },
  {
    id: 'v3',
    name: 'Emma Davis',
    email: 'emma.davis@email.com',
    phone: '+1-555-0125',
    role: 'Volunteer',
    joinDate: '2024-01-20',
    status: 'Active'
  },
  {
    id: 'v4',
    name: 'Alex Rodriguez',
    email: 'alex.rodriguez@email.com',
    phone: '+1-555-0126',
    role: 'Volunteer',
    joinDate: '2024-03-01',
    status: 'Active'
  },
  {
    id: 'v5',
    name: 'Lisa Wong',
    email: 'lisa.wong@email.com',
    phone: '+1-555-0127',
    role: 'Volunteer',
    joinDate: '2024-02-15',
    status: 'Active'
  },
  {
    id: 'v6',
    name: 'David Park',
    email: 'david.park@email.com',
    phone: '+1-555-0128',
    role: 'Volunteer',
    joinDate: '2024-01-30',
    status: 'Active'
  }
];

export const sampleEvents = [
  {
    id: 'event1',
    title: 'Beach Cleanup Drive',
    date: '2025-03-25',
    time: '08:00',
    location: 'Sunset Beach Park',
    description: 'Community beach cleanup focusing on plastic waste collection and sorting.',
    status: 'Active'
  },
  {
    id: 'event2',
    title: 'Community Recycling Day',
    date: '2025-03-28',
    time: '09:00',
    location: 'Community Center',
    description: 'Educational event with hands-on recycling activities and waste segregation workshops.',
    status: 'Scheduled'
  },
  {
    id: 'event3',
    title: 'Park Waste Collection',
    date: '2025-04-02',
    time: '07:30',
    location: 'Central Park',
    description: 'Regular maintenance and waste collection in the city\'s main park area.',
    status: 'Scheduled'
  }
];

export const sampleAttendance = {
  'event1': {
    'v1': { status: 'present', arrivalTime: '08:15', notes: '' },
    'v2': { status: 'present', arrivalTime: '08:05', notes: '' },
    'v3': { status: 'late', arrivalTime: '08:45', notes: 'Transportation delay' },
    'v4': { status: 'present', arrivalTime: '08:10', notes: '' },
    'v5': { status: 'absent', arrivalTime: null, notes: 'Sick leave' },
    'v6': { status: 'present', arrivalTime: '08:00', notes: '' }
  },
  'event2': {
    'v1': { status: 'pending', arrivalTime: null, notes: '' },
    'v2': { status: 'pending', arrivalTime: null, notes: '' },
    'v3': { status: 'pending', arrivalTime: null, notes: '' },
    'v4': { status: 'pending', arrivalTime: null, notes: '' },
    'v5': { status: 'pending', arrivalTime: null, notes: '' },
    'v6': { status: 'pending', arrivalTime: null, notes: '' }
  },
  'event3': {
    'v1': { status: 'pending', arrivalTime: null, notes: '' },
    'v2': { status: 'pending', arrivalTime: null, notes: '' },
    'v3': { status: 'pending', arrivalTime: null, notes: '' },
    'v4': { status: 'pending', arrivalTime: null, notes: '' },
    'v5': { status: 'pending', arrivalTime: null, notes: '' },
    'v6': { status: 'pending', arrivalTime: null, notes: '' }
  }
};

export const roles = [
  'Volunteer'
];

export const attendanceStatuses = [
  'present',
  'absent', 
  'late',
  'pending'
];
