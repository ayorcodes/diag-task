import './ProfileList.css';

export default function ProfileList({ profiles, selectedProfileId, onSelect, bookedSlots }) {
  const getAvailableCount = (profile) => {
    const taken = bookedSlots.filter(
      (b) => b.profileId === profile.id && b.status !== 'cancelled'
    ).length;
    return profile.availableSlots.length - taken;
  };

  return (
    <div className="profile-grid">
      {profiles.map((profile) => {
        const available = getAvailableCount(profile);
        const isSelected = profile.id === selectedProfileId;

        return (
          <div
            key={profile.id}
            className={`profile-card ${isSelected ? 'profile-card--selected' : ''} ${
              available === 0 ? 'profile-card--full' : ''
            }`}
          >
            <div className="profile-avatar">{profile.name.charAt(0)}</div>
            <div className="profile-info">
              <h3 className="profile-name">{profile.name}</h3>
              <p className="profile-title">{profile.title}</p>
              <p className="profile-slots">
                {available > 0 ? (
                  <span className="slots-available">{available} slot{available !== 1 ? 's' : ''} available</span>
                ) : (
                  <span className="slots-full">Fully booked</span>
                )}
              </p>
            </div>
            <button
              className="profile-book-btn"
              onClick={() => onSelect(profile)}
              disabled={available === 0}
            >
              {isSelected ? 'Selected' : 'Book'}
            </button>
          </div>
        );
      })}
    </div>
  );
}
