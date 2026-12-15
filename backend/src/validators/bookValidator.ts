import { NextFunction, Request, Response } from "express";
import { sendError } from "../utils/apiResponse";
import { BookCategory, BookFormat } from "../types/bookTypes";

const validateBook = (
  req: Request,
  res: Response,
  next: NextFunction,
): void => {
  const { title, author, description, category } = req.body;
  let { formats } = req.body;

  // Check required fields
  if (
    typeof title !== "string" ||
    !title.trim() ||
    typeof author !== "string" ||
    !author.trim() ||
    typeof description !== "string" ||
    !description.trim() ||
    !category ||
    !formats
  ) {
    sendError(res, 400, "Please provide all required book details");
    return;
  }

  // Validate category
  const validCategories: BookCategory[] = [
    "Fiction",
    "Non-Fiction",
    "Academic",
    "Comics",
  ];

  if (!validCategories.includes(category)) {
    sendError(res, 400, "Invalid book category");
    return;
  }

  // Parse formats when sent as JSON string through FormData
  if (typeof formats === "string") {
    try {
      formats = JSON.parse(formats);
    } catch {
      sendError(res, 400, "Invalid formats data");
      return;
    }
  }

  // Validate formats array
  if (!Array.isArray(formats) || formats.length === 0) {
    sendError(res, 400, "At least one book format is required");
    return;
  }

  const validFormats: BookFormat[] = ["Hardcover", "Paperback", "E-Book"];

  const selectedFormats: BookFormat[] = [];

  for (const item of formats) {
    if (
      !item ||
      typeof item !== "object" ||
      !validFormats.includes(item.format)
    ) {
      sendError(res, 400, "Invalid book format");
      return;
    }

    if (selectedFormats.includes(item.format)) {
      sendError(res, 400, "Duplicate book formats are not allowed");
      return;
    }

    const copies = Number(item.availableCopies);

    if (
      item.availableCopies === "" ||
      !Number.isInteger(copies) ||
      copies < 0
    ) {
      sendError(res, 400, "Available copies must be a non-negative integer");
      return;
    }

    item.availableCopies = copies;
    selectedFormats.push(item.format);
  }

  // Store validated formats
  req.body.formats = formats;

  next();
};

export default validateBook;
