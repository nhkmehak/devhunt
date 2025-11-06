
import mongoose from 'mongoose';

const MONGODB_URL = process.env.MONGODB_URL;
if (!MONGODB_URL) {
  throw new Error('Please define the MONGODB_URL...');
}

export async function connectToDatabase() {
  try {
    await mongoose.connect(MONGODB_URL);
    console.log('Successfully connected to MongoDB');
  } catch (error) {
    console.error(' Error connecting to MongoDB:', error);
  }

}