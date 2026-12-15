import mongoose, { Schema, Document } from "mongoose";
import { BookCategory, BookFormatStock } from "../types/bookTypes";

export interface IBook extends Document {
  title: string;
  author: string;
  description: string;
  coverImageId: mongoose.Types.ObjectId;
  category: BookCategory;
  formats: BookFormatStock[];
}

const bookFormatSchema = new Schema(
  {
    format: {
      type: String,
      enum: ["Hardcover", "Paperback", "E-Book"],
      required: [true, "Book format is required"],
    },
    availableCopies: {
      type: Number,
      required: true,
      min: [0, "Available copies cannot be negative"],
      default: 0,
    },
  },
  { _id: false },
);

const bookSchema = new Schema<IBook>(
  {
    title: {
      type: String,
      required: [true, "Book title is required"],
      trim: true,
    },
    author: {
      type: String,
      required: [true, "Author name is required"],
      trim: true,
    },
    description: {
      type: String,
      required: [true, "Book description is required"],
    },
    coverImageId: {
      type: Schema.Types.ObjectId,
      required: [true, "Book cover image is required"],
    },
    category: {
      type: String,
      enum: ["Fiction", "Non-Fiction", "Academic", "Comics"],
      required: [true, "Book category is required"],
    },
    formats: {
      type: [bookFormatSchema],
      required: [true, "At least one book format is required"],
      validate: {
        validator: (formats: BookFormatStock[]) => {
          return (
            formats.length > 0 &&
            new Set(formats.map((item) => item.format)).size === formats.length
          );
        },
        message: "Duplicate book formats are not allowed",
      },
    },
  },
  { timestamps: true },
);

const Book = mongoose.model<IBook>("Book", bookSchema);

export default Book;
