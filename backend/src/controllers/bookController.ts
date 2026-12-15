import { NextFunction, Request, Response } from "express";
import { sendError, sendSuccess } from "../utils/apiResponse";

import {
  createBookService,
  getAllBooksService,
  getBookCoverService,
  getBookIdService,
} from "../services/bookService";

export const createBook = async (
  req: Request,
  res: Response,
  next: NextFunction,
): Promise<void> => {
  try {
    const book = await createBookService(req.body, req.file!);

    sendSuccess(res, 201, "Book created successfully", {
      book,
    });
  } catch (error) {
    next(error);
  }
};

export const getAllBooks = async (
  req: Request,
  res: Response,
  next: NextFunction,
): Promise<void> => {
  try {
    const search = req.query.search as string | undefined;
    const category = req.query.category as string | undefined;
    const format = req.query.format as string | undefined;
    const available = req.query.available as string | undefined;

    const page = Math.max(
      1,
      Number.parseInt(req.query.page as string, 10) || 1,
    );

    const limit = Math.min(
      100,
      Math.max(1, Number.parseInt(req.query.limit as string) || 10),
    );

    const books = await getAllBooksService(
      search,
      category,
      format,
      available,
      page,
      limit,
    );

    sendSuccess(res, 200, "Books retrieved successfully", {
      books,
    });
  } catch (error) {
    next(error);
  }
};

export const getBookCover = async (
  req: Request,
  res: Response,
  next: NextFunction,
): Promise<void> => {
  try {
    const { id } = req.params;

    const result = await getBookCoverService(String(id));

    if (!result) {
      sendError(res, 404, "Book cover image not found");
      return;
    }
    res.setHeader("Content-Type", result.contentType);
    res.setHeader("Cache-Control", "public, max-age=86400");

    result.stream.on("error", (error) => {
      next(error);
    });

    result.stream.pipe(res);
  } catch (error) {
    next(error);
  }
};

export const getBookById = async (
  req: Request,
  res: Response,
  next: NextFunction,
): Promise<void> => {
  try {
    const book = await getBookIdService(String(req.params.id));

    if (!book) {
      sendError(res, 404, "Book not found");
      return;
    }

    sendSuccess(res, 200, "Book retrieved successfully", { book });
  } catch (error) {
    next(error);
  }
};
