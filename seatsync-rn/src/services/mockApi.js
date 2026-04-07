import { INITIAL_VENUES, MOCK_USERS, BookingStatus, UserRole } from '../constants';

// ─── Simulated In-Memory DB ──────────────────────────────────────────────────
let dbBookings = [
  {
    id: 'b1',
    userId: 'u1',
    venueId: 'v1',
    purpose: 'Advanced Algorithms',
    date: new Date().toISOString().split('T')[0],
    startTime: '09:00',
    endTime: '11:00',
    status: BookingStatus.CONFIRMED,
    institution: 'jkuat',
  },
  {
    id: 'b2',
    userId: 'u2',
    venueId: 'v2',
    purpose: 'Data Science Project',
    date: new Date().toISOString().split('T')[0],
    startTime: '14:00',
    endTime: '16:00',
    status: BookingStatus.PENDING,
    institution: 'jkuat',
  },
];

export const mockApi = {
  /**
   * Fetches all venues (simulates network delay).
   * @returns {Promise<Array>}
   */
  fetchVenues: async () => {
    return new Promise(resolve => setTimeout(() => resolve(INITIAL_VENUES), 600));
  },

  /**
   * Fetches all bookings (simulates network delay).
   * @returns {Promise<Array>}
   */
  fetchBookings: async () => {
    return new Promise(resolve => setTimeout(() => resolve(dbBookings), 800));
  },

  /**
   * Checks whether a venue is already booked for the given timeslot.
   * @param {string} venueId
   * @param {string} date - ISO format YYYY-MM-DD
   * @param {string} start - HH:mm
   * @param {string} end   - HH:mm
   * @returns {boolean}
   */
  checkConflict: (venueId, date, start, end) => {
    const requestedStart = new Date(`${date}T${start}`);
    const requestedEnd   = new Date(`${date}T${end}`);

    return dbBookings.some(booking => {
      if (
        booking.venueId !== venueId ||
        booking.date !== date ||
        booking.status === BookingStatus.CANCELLED
      ) return false;

      const bStart = new Date(`${date}T${booking.startTime}`);
      const bEnd   = new Date(`${date}T${booking.endTime}`);
      return requestedStart < bEnd && requestedEnd > bStart;
    });
  },

  /**
   * Creates a new booking after validation.
   * @param {{ userId, venueId, date, startTime, endTime, purpose, institution }} booking
   * @param {string} role - UserRole constant
   * @returns {Promise<Object>}
   */
  createBooking: async (booking, role) => {
    await new Promise(resolve => setTimeout(resolve, 1000));

    if (role === UserRole.STUDENT) {
      throw new Error('Students are not authorized to book venues.');
    }

    const conflict = mockApi.checkConflict(
      booking.venueId,
      booking.date,
      booking.startTime,
      booking.endTime,
    );
    if (conflict) {
      throw new Error('Venue is already booked for this time slot.');
    }

    const newBooking = {
      ...booking,
      id: `b${Date.now()}`,
      // Admin bookings are confirmed immediately; others go to PENDING
      status: role === UserRole.ADMIN ? BookingStatus.CONFIRMED : BookingStatus.PENDING,
    };
    dbBookings.push(newBooking);
    return newBooking;
  },

  /**
   * Updates the status of an existing booking.
   * @param {string} id
   * @param {string} status - BookingStatus constant
   * @returns {Promise<void>}
   */
  updateBookingStatus: async (id, status) => {
    await new Promise(resolve => setTimeout(resolve, 500));
    dbBookings = dbBookings.map(b => (b.id === id ? { ...b, status } : b));
  },
};
