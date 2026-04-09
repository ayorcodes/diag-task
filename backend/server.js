const express = require('express');
const cors = require('cors');

const app = express();
const PORT = 3008;

app.use(cors());
app.use(express.json());

// --- In-memory data ---

let profiles = [
  {
    id: '1',
    name: 'Sarah Chen',
    title: 'Senior Product Manager',
    availableSlots: ['2026-04-10 10:00', '2026-04-10 14:00', '2026-04-11 09:00'],
  },
  {
    id: '2',
    name: 'Marcus Rivera',
    title: 'Lead Software Engineer',
    availableSlots: ['2026-04-10 11:00', '2026-04-11 13:00', '2026-04-12 15:00'],
  },
  {
    id: '3',
    name: 'Priya Nair',
    title: 'UX Design Lead',
    availableSlots: ['2026-04-10 09:00', '2026-04-10 16:00', '2026-04-13 10:00'],
  },
  {
    id: '4',
    name: 'James Okafor',
    title: 'Growth Marketing Manager',
    availableSlots: ['2026-04-11 10:00', '2026-04-12 11:00', '2026-04-14 14:00'],
  },
];

let bookings = [];
let nextBookingId = 1;

// --- Routes ---

// GET /profiles
app.get('/profiles', (req, res) => {
  res.json(profiles);
});

// GET /bookings
app.get('/bookings', (req, res) => {
  res.json(bookings);
});

// POST /bookings
app.post('/bookings', (req, res) => {
  const { profileId, userName, slot } = req.body;

  if (!profileId || !userName || !slot) {
    return res.status(400).json({ error: 'profileId, userName, and slot are required.' });
  }

  const profile = profiles.find((p) => p.id === profileId);
  if (!profile) {
    return res.status(404).json({ error: 'Profile not found.' });
  }

  if (!profile.availableSlots.includes(slot)) {
    return res.status(400).json({ error: 'Slot is not available for this profile.' });
  }

  // Check if slot is already booked
  const alreadyBooked = bookings.some(
    (b) => b.profileId === profileId && b.slot === slot && b.status !== 'cancelled'
  );
  if (alreadyBooked) {
    return res.status(409).json({ error: 'This slot has already been booked.' });
  }

  const booking = {
    id: String(nextBookingId++),
    profileId,
    userName: userName.trim(),
    slot,
    status: 'confirmed',
  };

  bookings.push(booking);
  res.status(201).json(booking);
});

app.listen(PORT, () => {
  console.log(`Backend running at http://localhost:${PORT}`);
});
