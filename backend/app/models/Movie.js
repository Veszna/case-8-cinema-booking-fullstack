
import mongoose from 'mongoose';

const movieSchema = new mongoose.Schema({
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
  },
});

const Movie = mongoose.model('Movie', movieSchema);

export default Movie;
