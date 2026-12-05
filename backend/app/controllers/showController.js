import Movie from '../models/Movie.js';
import Show from '../models/Show.js';
import Booking from '../models/Booking.js';

export async function getAllShows(req, res) {
  try {
    const shows = await Show.find().populate('movie');
    res.json(shows);
  } catch (error) {
    res.status(500).json({
      message: 'Could not retrieve shows.',
    });
  }
}


export async function getShowById(req, res) {
  try {
    const show = await Show.findById(req.params.id).populate('movie');

    if (!show) {
      return res.status(404).json({
        message: 'Show not found.',
      });
    }

    res.status(200).json(show);
  } catch (error) {
    res.status(500).json({
      message: 'Could not retrieve show.',
    });
  }
}


export async function createShow(req, res) {
  try {
    const {
      movie,
      startTime,
      endTime,
      roomNumber,
      availableSeats,
      pricePerSeat,
    } = req.body;

    // Kontrollera att obligatoriska uppgifter finns
    if (
      !movie ||
      !startTime ||
      !endTime ||
      !roomNumber ||
      !Array.isArray(availableSeats) ||
      pricePerSeat === undefined
    ) {
      return res.status(400).json({
        message: 'All show details are required.',
      });
    }

    // Kontrollera att datumen är giltiga
    const validStartTime = new Date(startTime);
    const validEndTime = new Date(endTime);

    if (
      Number.isNaN(validStartTime.getTime()) ||
      Number.isNaN(validEndTime.getTime())
    ) {
      return res.status(400).json({
        message: 'Start time and end time must be valid dates.',
      });
    }

    // Kontrollera att visningen ligger i framtiden
    if (validStartTime <= new Date()) {
      return res.status(400).json({
        message: 'Show start time must be in the future.',
      });
    }

    // Kontrollera att sluttiden ligger efter starttiden
    if (validEndTime <= validStartTime) {
      return res.status(400).json({
        message: 'Show end time must be after start time.',
      });
    }

    // Kontrollera att rumsnummer och pris är giltiga
    if (
      !Number.isInteger(Number(roomNumber)) ||
      Number(roomNumber) <= 0 ||
      !Number.isFinite(Number(pricePerSeat)) ||
      Number(pricePerSeat) <= 0
    ) {
      return res.status(400).json({
        message: 'Room number and ticket price must be valid positive numbers.',
      });
    }

    // Kontrollera att filmen finns
    const existingMovie = await Movie.findById(movie);

    if (!existingMovie) {
      return res.status(404).json({
        message: 'Movie not found.',
      });
    }

    const newShow = await Show.create({
      movie,
      startTime,
      endTime,
      roomNumber,
      availableSeats,
      bookedSeats: [],
      pricePerSeat,
    });

    const populatedShow = await Show.findById(newShow._id).populate('movie');

    res.status(201).json(populatedShow);
  } catch (error) {
    res.status(400).json({
      message: error.message || 'Could not create show.',
    });
  }
}


export async function updateShow(req, res) {
  try {
    const updatedShow = await Show.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true, runValidators: true }
    ).populate('movie');

    if (!updatedShow) {
      return res.status(404).json({
        message: 'Show not found.',
      });
    }

    res.status(200).json(updatedShow);
  } catch (error) {
    res.status(500).json({
      message: 'Could not update show.',
    });
  }
}


export async function deleteShow(req, res) {
  try {
    const show = await Show.findById(req.params.id);

    if (!show) {
      return res.status(404).json({
        message: 'Show not found.',
      });
    }

    const existingBooking = await Booking.findOne({
      show: req.params.id,
    });

    if (existingBooking) {
      return res.status(400).json({
        message: 'Cannot delete show because bookings exist.',
      });
    }

    await Show.findByIdAndDelete(req.params.id);

    res.status(200).json({
      message: 'Show deleted successfully.',
    });
  } catch (error) {
    res.status(500).json({
      message: 'Could not delete show.',
    });
  }
}


export async function getShowsByMovie(req, res) {
  try {
    const shows = await Show.find({
      movie: req.params.movieId,
    }).populate('movie');

    res.status(200).json(shows);
  } catch (error) {
    res.status(500).json({
      message: 'Could not retrieve shows for movie.',
    });
  }
}