import '../config/env.js';
import fs from 'node:fs';
import mongoose from 'mongoose';
import connectDB from '../config/db.js';
import Movie from '../models/Movie.js';
import Show from '../models/Show.js';

// Läs in visningarna från JSON-filen
const shows = JSON.parse(
  fs.readFileSync(new URL('../data/shows.json', import.meta.url), 'utf8')
);

// Skapa 18 platser
const seats = [
  ...Array.from({ length: 9 }, (_, i) => `A${i + 1}`),
  ...Array.from({ length: 9 }, (_, i) => `B${i + 1}`),
];

async function run() {
  try {
    await connectDB();

    let addedCount = 0;
    let skippedCount = 0;

    for (const showData of shows) {

      // Hitta filmen med hjälp av titeln
      const movie = await Movie.findOne({
        title: showData.movieTitle,
      });

      if (!movie) {
        throw new Error(`Movie not found: ${showData.movieTitle}`);
      }

      // Omvandla starttiden till ett datum
      const startTime = new Date(showData.startTime);

      // Räkna ut sluttiden med filmens längd
      const endTime = new Date(
        startTime.getTime() + movie.durationMinutes * 60 * 1000
      );

      // Kontrollera om visningen redan finns
      const existingShow = await Show.findOne({
        movie: movie._id,
        startTime,
        roomNumber: showData.roomNumber,
      });

      if (existingShow) {
        console.log(
          `Skipping existing show: ${showData.movieTitle}`
        );
        skippedCount++;
        continue;
      }

      // Skapa den nya visningen
      await Show.create({
        movie: movie._id,
        startTime,
        endTime,
        roomNumber: showData.roomNumber,
        availableSeats: seats,
        bookedSeats: [],
        pricePerSeat: showData.pricePerSeat,
      });

      addedCount++;
    }

    console.log(`${addedCount} shows added successfully.`);
    console.log(`${skippedCount} existing shows skipped.`);

  } catch (error) {
    console.error('Could not seed shows:', error);
    process.exitCode = 1;

  } finally {
    await mongoose.disconnect();
  }
}

run();