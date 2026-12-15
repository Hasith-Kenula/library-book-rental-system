import dotenv from "dotenv";
import app from "./app";
import connectionDatabase from "./config/database";
import { initializeGridFS } from "./config/gridfs";

dotenv.config();

const PORT = process.env.PORT || 5000;

const startServer = async () => {
  try {
    //Connect to MongoDb
    await connectionDatabase();

    //Initialize GridFS
    initializeGridFS();

    //Start Express server
    app.listen(PORT, () => {
      console.log(`Server running on port ${PORT}`);
    });
  } catch (error) {
    console.error("Failed to start server", error);
    process.exit(1);
  }
};

startServer();
