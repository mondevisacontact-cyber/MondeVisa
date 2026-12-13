import mongoose from 'mongoose';
export default async function connectDB(options={}){if(!process.env.MONGODB_URI)throw new Error('MONGODB_URI is not configured');const conn=await mongoose.connect(process.env.MONGODB_URI,options);console.log(`MongoDB connected: ${conn.connection.host}`);return conn}
