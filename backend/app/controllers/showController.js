
import Show from '../models/Show.js';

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
    const show = await Show.findById(req.params.id);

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
    const newShow = await Show.create(req.body);

    res.status(201).json(newShow);
  } catch (error) {
    res.status(500).json({
      message: 'Could not create show.',
    });
  }
}

