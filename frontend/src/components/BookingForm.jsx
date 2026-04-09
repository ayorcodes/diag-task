import { useState } from 'react';
import './BookingForm.css';

export default function BookingForm({ profile, bookedSlots, onBooked, onCancel }) {
  const [userName, setUserName] = useState('');
  const [selectedSlot, setSelectedSlot] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState(null);

  const takenSlots = new Set(bookedSlots.map((b) => b.slot));
  const openSlots = profile.availableSlots.filter((s) => !takenSlots.has(s));

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError(null);

    if (!userName.trim()) return setError('Please enter your name.');
    if (!selectedSlot) return setError('Please select a slot.');

    setSubmitting(true);
    try {
      const res = await fetch('/bookings', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ profileId: profile.id, userName: userName.trim(), slot: selectedSlot }),
      });

      const data = await res.json();
      if (!res.ok) throw new Error(data.error || 'Booking failed');

      onBooked(data);
    } catch (err) {
      setError(err.message);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <form className="booking-form" onSubmit={handleSubmit}>
      <div className="form-group">
        <label htmlFor="userName">Your name</label>
        <input
          id="userName"
          type="text"
          placeholder="e.g. Alex Johnson"
          value={userName}
          onChange={(e) => setUserName(e.target.value)}
          disabled={submitting}
        />
      </div>

      <div className="form-group">
        <label>Select a slot</label>
        <div className="slot-grid">
          {openSlots.length === 0 ? (
            <p className="no-slots">No available slots remaining.</p>
          ) : (
            openSlots.map((slot) => (
              <button
                key={slot}
                type="button"
                className={`slot-btn ${selectedSlot === slot ? 'slot-btn--active' : ''}`}
                onClick={() => setSelectedSlot(slot)}
                disabled={submitting}
              >
                {formatSlot(slot)}
              </button>
            ))
          )}
        </div>
      </div>

      {error && <p className="form-error">{error}</p>}

      <div className="form-actions">
        <button type="button" className="btn-secondary" onClick={onCancel} disabled={submitting}>
          Cancel
        </button>
        <button type="submit" className="btn-primary" disabled={submitting || openSlots.length === 0}>
          {submitting ? 'Booking...' : 'Confirm Booking'}
        </button>
      </div>
    </form>
  );
}

function formatSlot(slot) {
  const date = new Date(slot.replace(' ', 'T'));
  return date.toLocaleString('en-US', {
    weekday: 'short',
    month: 'short',
    day: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  });
}
