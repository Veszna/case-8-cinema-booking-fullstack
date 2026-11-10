import mongoose from 'mongoose';

export function dbStatus(req, res) {
  res.json({
    status: 'ok',
    mongoConnected: mongoose.connection.readyState === 1,
  });
}