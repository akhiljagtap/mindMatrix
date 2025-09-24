import mongoose from 'mongoose';
import dotenv from 'dotenv';
dotenv.config({ quiet: true });

const MONGO_URI = process.env.MONGO_URI;

export const connectDB = async () => {
    if (!MONGO_URI) {
        console.error('❌ MONGO_URI is not defined in .env');
        process.exit(1);
    }

    try {
        await mongoose.connect(MONGO_URI); // connects to Atlas
        console.log('✅ MongoDB connected successfully');
    } catch (err) {
        console.error('❌ MongoDB connection error:', err);
        process.exit(1);
    }
};

export default connectDB
