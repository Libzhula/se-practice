import test from 'node:test';
import assert from 'node:assert/strict';
import { FIXED_BOOKINGS, checkAvailability } from './availability.js';
const check = (start,durationMinutes,other={}) => checkAvailability({start,durationMinutes,now:'09:00',...other});
test('T1 free interval',()=>assert.deepEqual([check('11:30',60).isAvailable,check('11:30',60).reasonCode],[true,'available']));
test('T2 overlap B1',()=>assert.equal(check('10:30',60).reasonCode,'overlap'));
test('T3 blocked room',()=>assert.equal(check('11:30',60,{roomBlocked:true}).reasonCode,'room_blocked'));
test('T4 zero duration',()=>assert.equal(check('11:30',0).reasonCode,'invalid_time'));
test('T5 121 minutes',()=>assert.equal(check('11:30',121).reasonCode,'too_long'));
test('T6 past start',()=>assert.equal(check('08:00',30).reasonCode,'past_time'));
test('T7 touches B2 start',()=>assert.deepEqual([check('13:00',60).isAvailable,check('13:00',60).reasonCode],[true,'available']));
test('T8 bookings unchanged after all T1-T7 checks', () => {
  const bookings = structuredClone(FIXED_BOOKINGS);
  const before = structuredClone(bookings);
  for (const [start, duration, roomBlocked] of [
    ['11:30', 60, false], ['10:30', 60, false], ['11:30', 60, true],
    ['11:30', 0, false], ['11:30', 121, false], ['08:00', 30, false], ['13:00', 60, false],
  ]) {
    check(start, duration, { bookings, roomBlocked });
    assert.deepEqual(bookings, before);
  }
  assert.deepEqual(FIXED_BOOKINGS, before);
});
test('malformed time and fractional duration are invalid',()=>{assert.equal(check('9:30',30).reasonCode,'invalid_time');assert.equal(check('11:30',1.5).reasonCode,'invalid_time')});
test('end past midnight is invalid',()=>assert.equal(check('23:30',60).reasonCode,'invalid_time'));
test('exactly 120 minutes allowed in a free interval',()=>assert.equal(check('11:00',120).reasonCode,'available'));

test('ordered rule precedence when several rejection conditions apply', () => {
  assert.equal(check('08:00', 0, { roomBlocked: true }).reasonCode, 'invalid_time');
  assert.equal(check('08:00', 121, { roomBlocked: true }).reasonCode, 'past_time');
  assert.equal(check('11:30', 121, { roomBlocked: true }).reasonCode, 'too_long');
  assert.equal(check('10:30', 60, { roomBlocked: true }).reasonCode, 'room_blocked');
});
test('end exactly at 24:00 is allowed; start equal to now is past_time', () => {
  assert.equal(check('23:00', 60).reasonCode, 'available');
  assert.equal(check('09:00', 30).reasonCode, 'past_time');
});
