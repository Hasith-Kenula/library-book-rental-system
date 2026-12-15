import { Types } from "mongoose";
import { readFile } from "fs/promises";
import { basename, extname } from "path";
import { getGridFSBucket } from "../config/gridfs";
import { Readable } from "stream";

const uploadSeedImage = async (imagePath: string): Promise<Types.ObjectId> => {
  const buffer = await readFile(imagePath);
  const fileName = basename(imagePath);
  const extension = extname(fileName).toLowerCase();

  const contentType =
    extension === ".png"
      ? "image/png"
      : extension === ".webp"
        ? "image/webp"
        : "image/jpeg";

  const bucket = getGridFSBucket();
  const fileId = new Types.ObjectId();

  return new Promise((resolve, reject) => {
    const uploadStream = bucket.openUploadStreamWithId(fileId, fileName, {
      metadata: {
        contentType,
        originalName: fileName,
      },
    });

    uploadStream.on("error", reject);

    uploadStream.on("finish", () => {
      resolve(fileId);
    });

    Readable.from(buffer).pipe(uploadStream);
  });
};

export default uploadSeedImage;
