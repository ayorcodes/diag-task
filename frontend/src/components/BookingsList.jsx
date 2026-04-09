import './BookingsList.css';

export default function BookingsList({ bookings, profiles }) {
  const profileMap = Object.fromEntries(profiles.map((p) => [p.id, p]));

  if (bookings.length === 0) {
    return <p className="no-bookings">No bookings yet. Select a professional above to get started.</p>;
  }

  return (
    <div className="bookings-table-wrapper">
      <table className="bookings-table">
        <thead>
          <tr>
            <th>#</th>
            <th>Your Name</th>
            <th>Professional</th>
            <th>Slot</th>
            <th>Status</th>
          </tr>
        </thead>
        <tbody>
          {bookings.map((booking, idx) => {
            const profile = profileMap[booking.profileId];
            return (
              <tr key={booking.id}>
                <td className="booking-id">{idx + 1}</td>
                <td>{booking.userName}</td>
                <td>
                  <span className="booking-profile-name">{profile?.name ?? 'Unknown'}</span>
                  {profile && <span className="booking-profile-title">{profile.title}</span>}
                </td>
                <td className="booking-slot">{formatSlot(booking.slot)}</td>
                <td>
                  <span className={`status-badge status-badge--${booking.status}`}>
                    {booking.status}
                  </span>
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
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
