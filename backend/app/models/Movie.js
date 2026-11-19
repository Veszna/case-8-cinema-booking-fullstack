
import mongoose from 'mongoose';

const movieSchema = new mongoose.Schema({
  id: {
    type: Number,
    required: true,
    unique: true,
  },
  title: {
    type: String,
    required: true,
  },
  originalTitle: {
    type: String,
  },
  year: {
    type: Number,
    required: true,
  },
  director: {
    type: String,
  },
  durationMinutes: {
    type: Number,
    required: true,
  },
  genres: {
    type: [String],
    default: [],
  },
  country: {
    type: String,
  },
  ageLimit: {
    type: Number,
  },
  description: {
    type: String,
  },
  posterUrl: {
    type: String,
  },
  featured: {
    type: Boolean,
    default: false,
  }
 }, {
  timestamps: true,
});

const Movie = mongoose.model('Movie', movieSchema);

export default Movie;
