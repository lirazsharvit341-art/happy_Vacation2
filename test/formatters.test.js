import test from 'node:test';
import assert from 'node:assert/strict';
import { groupActivities, mapTripCard } from '../src/lib/formatters.js';

test('mapTripCard combines trip dates and destination data', () => {
  const card = mapTripCard({
    id: 20,
    start_date: '2026-07-01',
    end_date: '2026-07-05',
    destination: { id: 3, destination: 'ברצלונה' },
  });

  assert.equal(card.id, 3);
  assert.equal(card.tripId, 20);
  assert.equal(card.dates, '2026-07-01 – 2026-07-05');
});

test('groupActivities groups rows by day and shortens database times', () => {
  const grouped = groupActivities([
    { id: 1, day_number: 2, time: '09:30:00', title: 'Museum' },
    { id: 2, day_number: 2, time: '12:00:00', title: 'Lunch' },
  ]);

  assert.equal(grouped['יום 2'].length, 2);
  assert.equal(grouped['יום 2'][0].time, '09:30');
});
