import mongoose from "mongoose";

// const client = new MongoClient(process.env.ATLAS_URI);

async function connectDB() {
  try {
    await mongoose.connect(process.env.ATLAS_URI);
    console.log("Connected to MongoDB");
  } catch (e) {
    console.error(e);
  }
}

export default connectDB;