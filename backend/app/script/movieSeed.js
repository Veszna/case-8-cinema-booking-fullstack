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

    // Jämför filmerna med innehållet i databasen
    for (const movie of movies) {
      const existingMovie = await Movie.findOne(
        { id: movie.id }
      ).lean();

      // Om filmen inte finns, lägg till den
      if (!existingMovie) {
        await Movie.create(movie);
        added++;
        continue;
      }

      // Kontrollera om något filmfält har ändrats
      const hasChanges = Object.keys(movie).some(
        key => JSON.stringify(existingMovie[key]) !== JSON.stringify(movie[key])
      );

      // Uppdatera bara om det finns ändringar
      if (hasChanges) {
        await Movie.updateOne(
          { id: movie.id },
          { $set: movie }
        );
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