import test from 'node:test';
import assert from 'node:assert/strict';
import { parseAppointmentTime, minutesToAppointmentTime, getAppointmentRange, findDayConflictingAppointmentIds, suggestNextFreeAppointmentSlot } from '../src/appointmentConflict.ts';

test('valid times at boundaries', () => {
  assert.equal(parseAppointmentTime('00:00'), 0);
  assert.equal(parseAppointmentTime('23:59'), 1439);
  assert.equal(parseAppointmentTime('08:30'), 510);
});
test('rejects malformed or out-of-range times', () => {
  for (const value of ['24:00', '12:60', 'aa:bb', '09:15:00', '9:5', '', null, undefined]) {
    assert.equal(parseAppointmentTime(value), null);
  }
});
test('open-ended appointment uses the provided duration', () => {
  assert.deepEqual(getAppointmentRange('10:00', null, 45), { start: 600, end: 645, isOpenEnd: true });
});
test('back-to-back appointments do not overlap', () => {
  const events = [{ id: 'TEST-A', start_time: '10:00', end_time: '11:00' }, { id: 'TEST-B', start_time: '11:00', end_time: '12:00' }];
  assert.equal(findDayConflictingAppointmentIds(events).size, 0);
});
test('overlapping appointments identify both fictional records', () => {
  const events = [{ id: 'TEST-A', start_time: '10:00', end_time: '11:00' }, { id: 'TEST-B', start_time: '10:30', end_time: '12:00' }];
  assert.deepEqual(findDayConflictingAppointmentIds(events), new Set(['TEST-A', 'TEST-B']));
});
test('next slot avoids occupied ranges', () => {
  const events = [{ id: 'TEST-A', start_time: '10:00', end_time: '11:00' }, { id: 'TEST-B', start_time: '11:15', end_time: '12:00' }];
  assert.deepEqual(suggestNextFreeAppointmentSlot(events, 30, true), { start: '12:00', end: '12:30' });
});
test('rendering clamps to valid minute bounds', () => {
  assert.equal(minutesToAppointmentTime(-5), '00:00');
  assert.equal(minutesToAppointmentTime(1440), '23:59');
});
