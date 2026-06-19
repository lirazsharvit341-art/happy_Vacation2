import { requireSupabase } from './supabase';

const throwIfError = ({ data, error }) => {
  if (error) throw error;
  return data;
};

export const ensureUser = async () => {
  const client = requireSupabase();
  const { data: sessionData } = await client.auth.getSession();

  if (sessionData.session?.user) return sessionData.session.user;

  const { data, error } = await client.auth.signInAnonymously();
  if (error) throw error;
  return data.user;
};

export const signUp = async (email, password, fullName) => {
  const client = requireSupabase();
  return throwIfError(await client.auth.signUp({
    email,
    password,
    options: { data: { full_name: fullName } },
  }));
};

export const signIn = async (email, password) => {
  const client = requireSupabase();
  return throwIfError(await client.auth.signInWithPassword({ email, password }));
};

export const signOut = async () => {
  const client = requireSupabase();
  return throwIfError(await client.auth.signOut());
};

export const getProfile = async () => {
  const client = requireSupabase();
  const user = await ensureUser();
  return throwIfError(await client.from('profiles').select('*').eq('id', user.id).maybeSingle());
};

export const updateProfile = async (fullName) => {
  const client = requireSupabase();
  const user = await ensureUser();
  return throwIfError(
    await client.from('profiles').upsert({ id: user.id, full_name: fullName }).select().single(),
  );
};

export const getDestinations = async () => {
  const client = requireSupabase();
  return throwIfError(await client.from('destinations').select('*').order('id'));
};

export const getRecommendedDestinations = async () => {
  const client = requireSupabase();
  return throwIfError(
    await client.from('destinations').select('*').eq('is_recommended', true).order('rating', { ascending: false }),
  );
};

export const getDestination = async (id) => {
  const client = requireSupabase();
  return throwIfError(await client.from('destinations').select('*').eq('id', id).single());
};

export const getTrips = async () => {
  const client = requireSupabase();
  await ensureUser();
  return throwIfError(
    await client
      .from('trips')
      .select('*, destination:destinations(*)')
      .order('created_at', { ascending: false }),
  );
};

export const createTrip = async ({ destinationId, startDate, endDate, travelers }) => {
  const client = requireSupabase();
  const user = await ensureUser();

  return throwIfError(
    await client
      .from('trips')
      .insert({
        user_id: user.id,
        destination_id: destinationId,
        start_date: startDate || null,
        end_date: endDate || null,
        travelers,
      })
      .select('*, destination:destinations(*)')
      .single(),
  );
};

export const getLatestTripWithActivities = async () => {
  const trips = await getTrips();
  const trip = trips[0];
  if (!trip) return null;

  const client = requireSupabase();
  const activities = throwIfError(
    await client
      .from('activities')
      .select('*')
      .eq('trip_id', trip.id)
      .order('day_number')
      .order('time'),
  );

  return { ...trip, activities };
};

export const createActivity = async (tripId, dayNumber, activity) => {
  const client = requireSupabase();
  const user = await ensureUser();

  return throwIfError(
    await client
      .from('activities')
      .insert({
        trip_id: tripId,
        user_id: user.id,
        day_number: dayNumber,
        time: activity.time,
        title: activity.title,
        location: activity.location,
        duration: activity.duration,
        cost: activity.cost,
        type: activity.type,
      })
      .select()
      .single(),
  );
};

export const deleteActivity = async (id) => {
  const client = requireSupabase();
  return throwIfError(await client.from('activities').delete().eq('id', id));
};
