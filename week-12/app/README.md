# Smart Campus availability checker

Fictional Room A-101, fixed B1 10:00–11:00 and B2 14:00–15:00. Both builds use the official SC1–SC6 contract unchanged. Checks never create bookings.

From week-12/:

```sh
python3 -m http.server 8000 --bind 127.0.0.1 --directory app
node --test app/availability.test.js
```

Open http://127.0.0.1:8000/ in a local browser. No application package installation is needed; Node is test tooling.

- validation.js: strict HH:MM, integer positive duration, end-of-day check, past-time and length priority.
- availability.js: deterministic room/overlap decision; adjacency uses strict intersection, not inclusive overlap. No DOM or network access.
- main.js: input controls and plain-text display. Bookings are rendered from the fixed fixture.

Rejection order: invalid_time, past_time, too_long, room_blocked, overlap; otherwise available. Now is an explicit input (09:00 for official tests), not the machine clock.

Limitations: one fictional room and same-day times only; no persistence, account, authorization, live campus integration or deployment. The optional bookings argument assumes valid trusted booking rows; it is not an external-data validation API. Native browser input validation may show its own feedback. No cross-browser, production-security or platform audit is claimed. The original implementation was imported before the later prescribed-prompt follow-up; no original development timing is reconstructed.
