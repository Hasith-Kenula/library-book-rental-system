import "dotenv/config";
import mongoose from "mongoose";
import path from "node:path";

import connectionDatabase from "../config/database";
import { initializeGridFS } from "../config/gridfs";
import Book from "../models/bookModel";
import bookSeedData from "./bookSeed";
import uploadSeedImage from "./uploadSeedImage";

const getImageFileName = (title: string): string => {
  const imageMap: Record<string, string> = {
    "The Hobbit": "the-hobbit.jpg",
    "Atomic Habits": "atomic-habits.png",
    "Clean Code": "clean-code.png",
    "Harry Potter and the Philosopher's Stone": "harry-potter.png",
    "Spider-Man: Blue": "spiderman-blue.png",
    "1984": "the-hobbit.jpg",
    "Pride and Prejudice": "harry-potter.png",
    "The Alchemist": "the-hobbit.jpg",
    Sapiens: "atomic-habits.png",
    "Think and Grow Rich": "atomic-habits.png",
    "The Psychology of Money": "atomic-habits.png",
    "Introduction to Algorithms": "clean-code.png",
    "The Pragmatic Programmer": "clean-code.png",
    "Database System Concepts": "clean-code.png",
    "Physics for Scientists and Engineers": "clean-code.png",
    "Naruto Vol. 1": "spiderman-blue.png",
    "Batman: Year One": "spiderman-blue.png",
    "Calvin and Hobbes": "spiderman-blue.png",
    "The Art of War": "atomic-habits.png",
    Dune: "the-hobbit.jpg",
  };

  const fileName = imageMap[title];

  if (!fileName) {
    throw new Error(`No seed image mapped for book: ${title}`);
  }

  return fileName;
};

const validateSeedData = (): void => {
  const titles = bookSeedData.map((book) => book.title);
  const uniqueTitles = new Set(titles);

  if (titles.length !== uniqueTitles.size) {
    throw new Error("Duplicate book titles found in seed data");
  }
};

const runBookSeed = async (): Promise<void> => {
  let seededCount = 0;
  let updatedCount = 0;

  try {
    validateSeedData();

    await connectionDatabase();

    const bucket = initializeGridFS();

    console.log("Starting book seeding...");

    for (const bookData of bookSeedData) {
      let newCoverImageId: mongoose.Types.ObjectId | null = null;
      let bookSaved = false;

      try {
        const existingBook = await Book.findOne({
          title: bookData.title,
        });

        const oldCoverImageId = existingBook?.coverImageId;

        const imageFileName = getImageFileName(bookData.title);

        const imagePath = path.join(
          process.cwd(),
          "src",
          "seed",
          "images",
          imageFileName,
        );

        // Upload the new cover image to GridFS.
        newCoverImageId = await uploadSeedImage(imagePath);

        // Update an existing seed book or create a new one.
        await Book.findOneAndUpdate(
          { title: bookData.title },
          {
            $set: {
              ...bookData,
              coverImageId: newCoverImageId,
            },
          },
          {
            returnDocument: "after",
            upsert: true,
            runValidators: true,
            setDefaultsOnInsert: true,
          },
        );

        bookSaved = true;

        if (existingBook) {
          updatedCount++;
          console.log(`Updated book: ${bookData.title}`);
        } else {
          seededCount++;
          console.log(`Seeded book: ${bookData.title}`);
        }

        // Delete the old image only after the book is successfully saved.
        if (
          oldCoverImageId &&
          oldCoverImageId.toString() !== newCoverImageId.toString()
        ) {
          try {
            await bucket.delete(oldCoverImageId);
          } catch (error) {
            console.warn(
              `Could not delete old cover image for ${bookData.title}:`,
              error,
            );
          }
        }
      } catch (error) {
        // Remove the newly uploaded image if saving the book failed.
        if (newCoverImageId && !bookSaved) {
          try {
            await bucket.delete(newCoverImageId);
          } catch (cleanupError) {
            console.error(
              `Failed to clean up uploaded image for ${bookData.title}:`,
              cleanupError,
            );
          }
        }

        throw new Error(
          `Failed to seed book "${bookData.title}": ${
            error instanceof Error ? error.message : String(error)
          }`,
        );
      }
    }

    // Remove GridFS images that are not referenced by any book.
    const referencedCoverIds = await Book.distinct("coverImageId");

    const orphanedFiles = await bucket
      .find({
        _id: { $nin: referencedCoverIds },
      })
      .toArray();

    for (const file of orphanedFiles) {
      try {
        await bucket.delete(file._id);
        console.log(`Deleted unused cover image: ${file.filename}`);
      } catch (error) {
        console.warn(
          `Could not delete unused cover image ${file.filename}:`,
          error,
        );
      }
    }

    console.log(`Orphaned images cleaned: ${orphanedFiles.length}`);

    console.log("\nBook seeding completed successfully.");
    console.log(`New books created: ${seededCount}`);
    console.log(`Existing books updated: ${updatedCount}`);
    console.log(`Total seed books processed: ${bookSeedData.length}`);
  } catch (error) {
    console.error("\nBook seeding failed:", error);
    process.exitCode = 1;
  } finally {
    if (mongoose.connection.readyState !== 0) {
      await mongoose.disconnect();
      console.log("MongoDB connection closed.");
    }
  }
};

runBookSeed();
