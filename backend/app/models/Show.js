import mongoose from 'mongoose';

const showSchema = new mongoose.Schema({
  movie: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Movie',
    required: true,
  },
  startTime: {
    type: Date,
    required: true,
  },
  endTime: {
    type: Date,
    required: true,
  },
  roomNumber: {
    type: Number,
    required: true,
  },
  availableSeats: {
    type: [String],
    default: [],
  },
  bookedSeats: {
    type: [String],
    default: [],
  },
  pricePerSeat: {
    type: Number,
    required: true,
  },
}, {
  timestamps: true,
});

// Kontrollera att visningen innehåller alla 18 platser
showSchema.pre('validate', function () {
  const expectedSeats = [
    ...Array.from({ length: 9 }, (_, i) => `A${i + 1}`),
    ...Array.from({ length: 9 }, (_, i) => `B${i + 1}`),
  ];

  const allSeats = [
    ...this.availableSeats,
    ...this.bookedSeats,
  ];

  const hasAllSeats =
    allSeats.length === 18 &&
    new Set(allSeats).size === 18 &&
    expectedSeats.every(seat => allSeats.includes(seat));

  if (!hasAllSeats) {
    this.invalidate(
      'availableSeats',
      'A show must contain all 18 valid seats, without duplicates.'
    );
  }
});

// Kontrollera att visningens sluttid är efter starttiden
showSchema.pre('validate', function () {
  if (
    this.startTime &&
    this.endTime &&
    this.endTime <= this.startTime
  ) {
    this.invalidate(
      'endTime',
      'Show end time must be after start time.'
    );
  }
});

const Show = mongoose.model('Show', showSchema);

export default Show;