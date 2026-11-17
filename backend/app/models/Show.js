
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

const Show = mongoose.model('Show', showSchema);

export default Show;