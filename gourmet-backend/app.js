import express from 'express';
import cors from 'cors';

const app = express();
app.use(cors());
app.use(express.json());

let rentals = [];
let nextId = 1;

function getDaysInclusive(startDate, endDate) {
  const start = new Date(startDate);
  const end = new Date(endDate);
  const diffMs = end - start;
  const diffDays = diffMs / (1000 * 60 * 60 * 24);
  return diffDays + 1;
}

function mapRentalWithTotal(rental) {
  const days = getDaysInclusive(rental.startDate, rental.endDate);
  const totalPrice = days * rental.dailyRate + rental.baseFee;
  return { ...rental, totalPrice };
}

function isOverlapping(aStart, aEnd, bStart, bEnd) {
  const aS = new Date(aStart);
  const aE = new Date(aEnd);
  const bS = new Date(bStart);
  const bE = new Date(bEnd);
  return aS <= bE && bS <= aE;
}

app.get('/api/berlesek', (req, res) => {
  res.json(rentals.map(mapRentalWithTotal));
});

app.get('/api/berlesek/:id', (req, res) => {
  const id = parseInt(req.params.id);
  const rental = rentals.find(r => r.id === id);
  if (!rental) return res.status(404).json({ message: 'Bérlés nem található' });
  res.json(mapRentalWithTotal(rental));
});

app.post('/api/berlesek', (req, res) => {
  const { uid, chefId, startDate, endDate, dailyRate, baseFee } = req.body;

  if (!uid || !chefId || !startDate || !endDate || dailyRate == null || baseFee == null) {
    return res.status(400).json({ message: 'Hiányzó mezők' });
  }

  const start = new Date(startDate);
  const end = new Date(endDate);
  const today = new Date();
  const tomorrow = new Date(today.getFullYear(), today.getMonth(), today.getDate() + 1);

  if (start < tomorrow) {
    return res.status(400).json({ message: 'A bérlés kezdőnapja nem lehet korábbi, mint a holnapi nap.' });
  }

  const days = getDaysInclusive(start, end);
  if (days < 3) {
    return res.status(400).json({ message: 'A bérlés időtartama legalább 3 nap legyen.' });
  }
  if (days > 14) {
    return res.status(400).json({ message: 'A bérlés időtartama legfeljebb 14 nap lehet.' });
  }

  const overlap = rentals.some(r =>
    r.chefId === chefId &&
    isOverlapping(r.startDate, r.endDate, startDate, endDate)
  );

  if (overlap) {
    return res.status(400).json({ message: 'Ugyanazt a séfet az adott időszakban nem lehet többször lefoglalni.' });
  }

  const newRental = {
    id: nextId++,
    uid,
    chefId,
    startDate,
    endDate,
    dailyRate,
    baseFee
  };

  rentals.push(newRental);

  res.status(201).json(mapRentalWithTotal(newRental));
});

app.delete('/api/berlesek/:id', (req, res) => {
  const id = parseInt(req.params.id);
  const index = rentals.findIndex(r => r.id === id);
  if (index === -1) return res.status(404).json({ message: 'Bérlés nem található' });

  rentals.splice(index, 1);
  res.status(204).send();
});

export default app;
