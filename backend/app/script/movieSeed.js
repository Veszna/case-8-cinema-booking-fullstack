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

    let added = 0;
    let updated = 0;
    let unchanged = 0;

     // Lägg till nya filmer och uppdatera befintliga
    for (const movie of movies) {
      const result = await Movie.updateOne(
        { id: movie.id },
        { $set: movie },
        { upsert: true }
      );

      if (result.upsertedCount > 0) {
        added++;
      } else if (result.modifiedCount > 0) {
        updated++;
      } else {
        unchanged++;
      }
    }

    console.log(`${added} movies added.`);
    console.log(`${updated} movies updated.`);
    console.log(`${unchanged} movies unchanged.`);

  } catch (error) {
    console.error('Could not seed movies:', error);
    process.exitCode = 1;

  } finally {
    await mongoose.disconnect();
  }
}

run();