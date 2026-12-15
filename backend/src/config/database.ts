import mongoose from "mongoose";

const connectionDatabase = async (): Promise<void> => {
  const mongoUri = process.env.MONGODB_URI;

  if (!mongoUri) {
    throw new Error("MongoDB_URI is not defined in environment variables");
  }

  await mongoose.connect(mongoUri);
  console.log("MongoDB connected successfully");
};

export default connectionDatabase;
