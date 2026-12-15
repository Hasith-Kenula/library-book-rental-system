import mongoose from "mongoose";

let gridFSBucket: InstanceType<typeof mongoose.mongo.GridFSBucket> | null =
  null;

const initializeGridFS = () => {
  if (mongoose.connection.readyState !== 1) {
    throw new Error("MongoDB connection is not established");
  }

  const database = mongoose.connection.getClient().db();

  gridFSBucket = new mongoose.mongo.GridFSBucket(database, {
    bucketName: "bookCovers",
  });

  console.log("GridFS initialized successfully");

  return gridFSBucket;
};

const getGridFSBucket = () => {
  if (!gridFSBucket) {
    throw new Error("GridFS has not been initialized");
  }

  return gridFSBucket;
};

export { initializeGridFS, getGridFSBucket };
