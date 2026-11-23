import '../config/env.js';
import mongoose from 'mongoose';
import bcrypt from 'bcrypt';
import connectDB from '../config/db.js';
import User from '../models/User.js';

const createCashier = async () => {
    try {
        await connectDB();

        const existingCashier = await User.findOne({ role: 'cashier' });

        if (existingCashier) {
            console.log('Cashier already exists.');
            return;
        }

        const hashedPassword = await bcrypt.hash(process.env.CASHIER_PASSWORD, 10);

        await User.create({
            username: process.env.CASHIER_USERNAME,
            password: hashedPassword,
            role: 'cashier',
        });

        console.log('Cashier created successfully.');
    } catch (error) {
        console.error('Could not create cashier:', error.message);
    } finally {
        await mongoose.connection.close();
    }
};

createCashier();