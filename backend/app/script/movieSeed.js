import '../config/env.js';
import fs from 'node:fs';
import mongoose from 'mongoose';
import connectDB from '../config/db.js';
import Movie from '../models/Movie.js';

// Läs in filmerna från JSON-filen
const movies = JSON.parse(
  fs.readFileSync(new URL('../data/movies.json', import.meta.url), 'utf8')
);

async function run() {
  try {
    // Anslut till databasen
    await connectDB();

    // Hämta ID för filmer som redan finns i databasen
    const existingMovies = await Movie.find(
      { id: { $in: movies.map(movie => movie.id) } },
      { id: 1 }
    );

    const existingIds = existingMovies.map(movie => movie.id);

    // Filtrera fram filmer som ännu inte finns
    const newMovies = movies.filter(
      movie => !existingIds.includes(movie.id)
    );

    // Lägg bara till de nya filmerna
    if (newMovies.length === 0) {
      console.log('No new movies to add.');
    } else {
      await Movie.insertMany(newMovies);
      console.log(`${newMovies.length} movies added successfully.`);
    }

  } catch (error) {
    console.error('Could not seed movies:', error);
    process.exitCode = 1;

  } finally {
    await mongoose.disconnect();
  }
}

run();