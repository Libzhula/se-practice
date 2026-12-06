import { parseTime, validateRequest } from './validation.js';
export const FIXED_BOOKINGS = Object.freeze([
  Object.freeze({ id: 'B1', start: '10:00', end: '11:00' }),
  Object.freeze({ id: 'B2', start: '14:00', end: '15:00' }),
]);
export function checkAvailability({ start, durationMinutes, roomBlocked = false, now = '09:00', bookings = FIXED_BOOKINGS }) {
  const valid = validateRequest({ start, durationMinutes, now });
  if (valid.reasonCode) return { isAvailable: false, ...valid };
  if (roomBlocked) return { isAvailable: false, reasonCode: 'room_blocked', message: 'Room A-101 is blocked.' };
  const conflict = bookings.find((booking) => {
    const bookingStart = parseTime(booking.start), bookingEnd = parseTime(booking.end);
    return bookingStart !== null && bookingEnd !== null && valid.startMinutes < bookingEnd && valid.endMinutes > bookingStart;
  });
  if (conflict) return { isAvailable: false, reasonCode: 'overlap', message: `Overlaps booking ${conflict.start}-${conflict.end}.` };
  const format = (minutes) => `${String(Math.floor(minutes / 60)).padStart(2, '0')}:${String(minutes % 60).padStart(2, '0')}`;
  return { isAvailable: true, reasonCode: 'available', message: `Room A-101 is available ${format(valid.startMinutes)}-${format(valid.endMinutes)}.` };
}
