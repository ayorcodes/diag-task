import { useState, useEffect, useCallback } from 'react';
import ProfileList from './components/ProfileList';
import BookingForm from './components/BookingForm';
import BookingsList from './components/BookingsList';
import './App.css';

export default function App() {
  const [profiles, setProfiles] = useState([]);
  const [bookings, setBookings] = useState([]);
  const [selectedProfile, setSelectedProfile] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const fetchProfiles = useCallback(async () => {
    const res = await fetch('/profiles');
    if (!res.ok) throw new Error('Failed to load profiles');
    return res.json();
  }, []);

  const fetchBookings = useCallback(async () => {
    const res = await fetch('/bookings');
    if (!res.ok) throw new Error('Failed to load bookings');
    return res.json();
  }, []);

  useEffect(() => {
    Promise.all([fetchProfiles(), fetchBookings()])
      .then(([p, b]) => {
        setProfiles(p);
        setBookings(b);
      })
      .catch((e) => setError(e.message))
      .finally(() => setLoading(false));
  }, [fetchProfiles, fetchBookings]);

  const handleBookingCreated = (newBooking) => {
    setBookings((prev) => [...prev, newBooking]);
    setSelectedProfile(null);
  };

  if (loading) return <div className="app-status">Loading...</div>;
  if (error) return <div className="app-status app-status--error">Error: {error}</div>;

  return (
    <div className="app">
      <header className="app-header">
        <h1>BookConnect</h1>
        <p>Browse professionals and book a meeting slot</p>
      </header>

      <main className="app-main">
        <section className="section">
          <h2 className="section-title">Professionals</h2>
          <ProfileList
            profiles={profiles}
            selectedProfileId={selectedProfile?.id}
            onSelect={setSelectedProfile}
            bookedSlots={bookings}
          />
        </section>

        {selectedProfile && (
          <section className="section">
            <h2 className="section-title">Book a slot with {selectedProfile.name}</h2>
            <BookingForm
              profile={selectedProfile}
              bookedSlots={bookings.filter(
                (b) => b.profileId === selectedProfile.id && b.status !== 'cancelled'
              )}
              onBooked={handleBookingCreated}
              onCancel={() => setSelectedProfile(null)}
            />
          </section>
        )}

        <section className="section">
          <h2 className="section-title">All Bookings</h2>
          <BookingsList bookings={bookings} profiles={profiles} />
        </section>
      </main>
    </div>
  );
}
