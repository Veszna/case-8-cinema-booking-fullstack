import './config/env.js';
import express from 'express';
import cors from 'cors';
import swaggerUi from 'swagger-ui-express';
import openapiSpec from '../openapi.json' with { type: 'json' };

import connectDB from './config/db.js';
import dbRouter from './routes/dbRouter.js';
import movieRouter from './routes/movieRouter.js';
import showRouter from './routes/showRouter.js';
import bookingRouter from './routes/bookingRouter.js';
import userRouter from './routes/userRouter.js';

const PORT = process.env.APP_PORT || 3000;
const app = express();
app.use(cors());

app.use(express.json());
app.use('/api/movies', movieRouter);
app.use('/api/shows', showRouter);
app.use('/api/bookings', bookingRouter);
app.use('/api/users', userRouter);

app.use('/api-docs', swaggerUi.serve, swaggerUi.setup(openapiSpec));

app.use(dbRouter);

try {
    await connectDB();
} catch (err) {
    console.error('Kunde inte ansluta till MongoDB:', err.message);
    process.exit(1);
}

app.listen(PORT, () => {
    console.log(`Servern körs på porten ${PORT}`);
});