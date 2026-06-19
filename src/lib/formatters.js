export const mapTripCard = (trip) => ({
  ...trip.destination,
  id: trip.destination.id,
  tripId: trip.id,
  dates: [trip.start_date, trip.end_date].filter(Boolean).join(' – ') || null,
});

export const groupActivities = (rows) => rows.reduce((grouped, activity) => {
  const day = `יום ${activity.day_number}`;
  grouped[day] = [...(grouped[day] || []), { ...activity, time: activity.time.slice(0, 5) }];
  return grouped;
}, {});
