// ─── Colors ─────────────────────────────────────────────────────────────────
export const COLORS = {
  primary: '#043C5C',       // Dark Navy
  accent: '#E1D4B7',        // Cream/Gold
  secondary: '#0EA5E9',     // Sky Blue
  background: '#FFFFD0',    // Light Mode Background
  darkBackground: '#021019',// Dark Mode Background
  text: '#1E293B',
  darkText: '#F1F5F9',
  success: '#10B981',
  warning: '#F59E0B',
  danger: '#EF4444',
  muted: '#64748B',
};

export const ROLE_COLORS = {
  STUDENT: '#2DD4BF',   // Turquoise
  CLASS_REP: '#FB923C', // Orange
  LECTURER: '#4ADE80',  // Green
  ADMIN: '#A78BFA',     // Violet
};

// ─── Roles & Statuses (replaces TypeScript enums) ───────────────────────────
export const UserRole = {
  LECTURER: 'LECTURER',
  CLASS_REP: 'CLASS_REP',
  STUDENT: 'STUDENT',
  ADMIN: 'ADMIN',
};

export const BookingStatus = {
  PENDING: 'PENDING',
  CONFIRMED: 'CONFIRMED',
  CANCELLED: 'CANCELLED',
};

// ─── Institutions ────────────────────────────────────────────────────────────
export const INSTITUTIONS = [
  { id: 'jkuat', name: 'JKUAT', fullName: 'Jomo Kenyatta University of Agriculture and Technology' },
  { id: 'moi',   name: 'MOI',   fullName: 'Moi University' },
  { id: 'uon',   name: 'UON',   fullName: 'University of Nairobi' },
  { id: 'uoe',   name: 'UOE',   fullName: 'University of Eldoret' },
];

// ─── Subscription Tiers ───────────────────────────────────────────────────────
export const SUBSCRIPTION_TIERS = [
  {
    id: 'starter',
    name: 'Department Pilot',
    price: 80000,
    durationMonths: 3,
    features: ['1 Department', 'Up to 5 Venues', 'Standard Support', 'Core Analytics'],
  },
  {
    id: 'core',
    name: 'Faculty Core',
    price: 250000,
    durationMonths: 4,
    features: ['1 Full Faculty', 'Up to 20 Venues', 'Priority Support', 'Advanced Conflict Checking'],
    isPopular: true,
  },
  {
    id: 'blueprint',
    name: 'Institutional Blueprint',
    price: 400000,
    durationMonths: 6,
    features: ['Whole Campus', 'Unlimited Venues', '24/7 Dedicated Support', 'Exam Allocation AI', 'Custom Branding'],
  },
];

// ─── Initial Venues ──────────────────────────────────────────────────────────
export const INITIAL_VENUES = [
  { id: 'v1', institution: 'jkuat', name: 'Juja Hall A1',             capacity: 120, location: 'Science Block',    floor: 1, amenities: ['Projector', 'AC'] },
  { id: 'v2', institution: 'jkuat', name: 'CLB Room 3',               capacity: 80,  location: 'Central Complex',  floor: 2, amenities: ['Smart Board'] },
  { id: 'v3', institution: 'moi',   name: 'Margaret Thatcher Library', capacity: 200, location: 'Main Campus',     floor: 1, amenities: ['Wi-Fi', 'PA System'] },
  { id: 'v4', institution: 'moi',   name: 'Outreach Room 10',         capacity: 40,  location: 'Annex',            floor: 1, amenities: ['Whiteboard'] },
  { id: 'v5', institution: 'uon',   name: 'Taifa Hall',               capacity: 500, location: 'Main Campus',     floor: 1, amenities: ['Stage', 'Sound System'] },
  { id: 'v6', institution: 'uon',   name: 'ADD Lab 2',                capacity: 30,  location: 'State House Rd',  floor: 3, amenities: ['Computers'] },
  { id: 'v7', institution: 'uoe',   name: 'Main Auditorium',          capacity: 300, location: 'Main Hall',       floor: 1, amenities: ['AC', 'PA System'] },
  { id: 'v8', institution: 'uoe',   name: 'Lab Complex 4',            capacity: 50,  location: 'Science Wing',   floor: 2, amenities: ['Lab Gear'] },
];

// ─── Mock Users ───────────────────────────────────────────────────────────────
export const MOCK_USERS = [
  { id: 'u1', name: 'Dr. James Mwangi', email: 'james@campus.edu',  role: UserRole.LECTURER,  avatar: 'https://picsum.photos/seed/dr/200' },
  { id: 'u2', name: 'Sarah Chen',       email: 'sarah@student.edu', role: UserRole.CLASS_REP, avatar: 'https://picsum.photos/seed/sarah/200' },
  { id: 'u3', name: 'Admin Root',       email: 'admin@campus.edu',  role: UserRole.ADMIN,     avatar: 'https://picsum.photos/seed/admin/200' },
  { id: 'u4', name: 'Mark Otieno',      email: 'mark@student.edu',  role: UserRole.STUDENT,   avatar: 'https://picsum.photos/seed/mark/200' },
];
