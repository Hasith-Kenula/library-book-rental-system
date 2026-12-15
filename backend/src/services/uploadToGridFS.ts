import { Types } from "mongoose";
import { getGridFSBucket } from "../config/gridfs";
import { Readable } from "node:stream";

interface uploadResult {
  fileId: Types.ObjectId;
  fileName: string;
}

const uploadToGridFS = (file: Express.Multer.File): Promise<uploadResult> => {
  return new Promise((resolve, reject) => {
    const bucket = getGridFSBucket();

    const fileId = new Types.ObjectId();

    const uploadStream = bucket.openUploadStreamWithId(
      fileId,
      file.originalname,
      {
        metadata: {
          contentType: file.mimetype,
          originalName: file.originalname,
        },
      },
    );
    uploadStream.on("error", (error) => {
      reject(error);
    });

    uploadStream.on("finish", () => {
      resolve({
        fileId,
        fileName: file.originalname,
      });
    });

    Readable.from(file.buffer).pipe(uploadStream);
  });
};

export default uploadToGridFS;
