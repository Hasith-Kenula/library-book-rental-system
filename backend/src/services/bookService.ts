import { getGridFSBucket } from "../config/gridfs";
import Book from "../models/bookModel";
import { CreateBookInput } from "../types/bookTypes";
import uploadToGridFS from "./uploadToGridFS";

export const createBookService = async (
  bookData: CreateBookInput,
  coverImage: Express.Multer.File,
) => {
  // Upload cover image to GridFS
  const uploadedImage = await uploadToGridFS(coverImage);

  // Create book in MongoDB
  const book = await Book.create({
    ...bookData,
    coverImageId: uploadedImage.fileId,
  });

  return book;
};

// Get all books
export const getAllBooksService = async (
  search?: string,
  category?: string,
  format?: string,
  available?: string,
  page = 1,
  limit = 10,
) => {
  const filter: Record<string, unknown> = {};

  if (search?.trim()) {
    const searchRegex = new RegExp(
      search.trim().replace(/[.*+?^${}()|[\]\\]/g, "\\$&"),
      "i",
    );

    filter.$or = [
      { title: searchRegex },
      { author: searchRegex },
      { description: searchRegex },
    ];
  }

  if (category) {
    filter.category = category;
  }

  if (format) {
    filter["formats.format"] = format;
  }

  if (available === "true") {
    filter.formats = {
      $elemMatch: {
        availableCopies: { $gt: 0 },
        ...(format && { format }),
      },
    };
  }

  // if (available === "false") {
  //   filter.$and = [
  //     ...(format ? [{ "formats.format": format }] : []),
  //     {
  //       $nor: [
  //         {
  //           formats: {
  //             $elemMatch: {
  //               availableCopies: { $gt: 0 },
  //               ...(format && { format }),
  //             },
  //           },
  //         },
  //       ],
  //     },
  //   ];
  // }

  const totalBooks = await Book.countDocuments(filter);

  const totalPages = Math.ceil(totalBooks / limit);

  const books = await Book.find(filter)
    .sort({ createdAt: -1 })
    .skip((page - 1) * limit)
    .limit(limit);

  return {
    books,
    pagination: {
      currentPage: page,
      totalPages,
      totalBooks,
      limit,
    },
  };
};

export const getBookCoverService = async (bookId: string) => {
  // Find the book
  const book = await Book.findById(bookId).select("coverImageId");

  if (!book) {
    return null;
  }

  // Find the uploaded image in GridFS
  const bucket = getGridFSBucket();

  const files = await bucket.find({ _id: book.coverImageId }).toArray();

  if (files.length === 0) {
    return null;
  }

  const file = files[0];

  // Create a download stream
  const stream = bucket.openDownloadStream(book.coverImageId);

  return {
    stream,
    contentType: file.metadata?.contentType || "application/octet-stream",
  };
};

export const getBookIdService = async (bookId: string) => {
  const book = await Book.findById(bookId).select("-coverImageId");

  return book;
};
