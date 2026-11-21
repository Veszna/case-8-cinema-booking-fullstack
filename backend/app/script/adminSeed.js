import '../config/env.js';
import mongoose from 'mongoose';
import bcrypt from 'bcrypt';
import connectDB from '../config/db.js';
import User from '../models/User.js';

const createAdmin = async () => {
    try {
        await connectDB();

        const existingAdmin = await User.findOne({ role: 'admin' });

        if (existingAdmin) {
            console.log('Admin already exists.');
            return;
        }

        const hashedPassword = await bcrypt.hash(process.env.ADMIN_PASSWORD, 10);

        await User.create({
            username: process.env.ADMIN_USERNAME,
            password: hashedPassword,
            role: 'admin',
        });

        console.log('Admin created successfully.');
    } catch (error) {
        console.error('Could not create admin:', error.message);
    } finally {
        await mongoose.connection.close();
    }
};

createAdmin();