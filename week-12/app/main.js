import { FIXED_BOOKINGS, checkAvailability } from './availability.js';
const form = document.querySelector('#availability-form'), result = document.querySelector('#result'), bookings = document.querySelector('#bookings');
bookings.replaceChildren(...FIXED_BOOKINGS.map((booking) => { const item = document.createElement('li'); item.textContent = `${booking.id}: ${booking.start}–${booking.end}`; return item; }));
form.addEventListener('submit', (event) => {
  event.preventDefault();
  const data = new FormData(form), raw = data.get('durationMinutes');
  const outcome = checkAvailability({ start: String(data.get('start') ?? ''), durationMinutes: raw === '' ? NaN : Number(raw), roomBlocked: data.get('roomBlocked') === 'yes', now: String(data.get('now') ?? '') });
  result.replaceChildren(); result.dataset.available = String(outcome.isAvailable);
  for (const [label, value] of [['Decision', outcome.isAvailable ? 'Available' : 'Unavailable'], ['Reason code', outcome.reasonCode], ['Message', outcome.message]]) {
    const row = document.createElement('p'), strong = document.createElement('strong'); strong.textContent = `${label}: `; row.append(strong, document.createTextNode(value)); result.append(row);
  }
});
