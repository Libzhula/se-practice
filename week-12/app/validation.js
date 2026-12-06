export function parseTime(value) {
  if (typeof value !== 'string' || !/^([01]\d|2[0-3]):[0-5]\d$/.test(value)) return null;
  const [hours, minutes] = value.split(':').map(Number);
  return hours * 60 + minutes;
}
export function validateRequest({ start, durationMinutes, now }) {
  const startMinutes = parseTime(start);
  const nowMinutes = parseTime(now);
  if (startMinutes === null || nowMinutes === null || !Number.isInteger(durationMinutes) || durationMinutes <= 0 || startMinutes + durationMinutes > 1440) return { reasonCode: 'invalid_time', message: 'Enter a valid time and a whole duration from 1 minute.' };
  if (startMinutes <= nowMinutes) return { reasonCode: 'past_time', message: 'Choose a start time later than now.' };
  if (durationMinutes > 120) return { reasonCode: 'too_long', message: 'A booking can last at most 120 minutes.' };
  return { startMinutes, endMinutes: startMinutes + durationMinutes };
}
