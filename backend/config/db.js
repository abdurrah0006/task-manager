const mongoose = require("mongoose");

const connectDB = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI, { maxPoolSize: 5, minPoolSize: 0, maxIdleTimeMS: 60000 });
    console.log("MongoDB connected");
  } catch (error) {
    console.error("MongoDB connection failed", error.name);
    process.exit(1);
  }
};

module.exports = connectDB;
