const mongoose = require('mongoose');

// Disable query buffering so disconnected DB fails fast with a clear error instead of timing out after 10000ms
mongoose.set('bufferCommands', false);

const connectDB = async () => {
  if (!process.env.MONGODB_URI) {
    console.error('[Database Error] MONGODB_URI is missing from environment variables!');
    return;
  }

  try {
    const conn = await mongoose.connect(process.env.MONGODB_URI, {
      serverSelectionTimeoutMS: 5000 // 5 second timeout
    });
    console.log(`[Database] MongoDB Connected: ${conn.connection.host}`);
  } catch (error) {
    console.error(`[Database Error] MongoDB connection failed: ${error.message}`);
  }
};

module.exports = connectDB;

