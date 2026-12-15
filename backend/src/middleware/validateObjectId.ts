import { NextFunction, Request, Response } from "express";
import mongoose from "mongoose";
import { sendError } from "../utils/apiResponse";

const validateObjectId = (req: Request, res: Response, next: NextFunction) => {
  const id = req.params.id || req.params.bookId;

  if (!mongoose.isValidObjectId(id)) {
    sendError(res, 400, "Invalid ID format");
    return;
  }

  next();
};

export default validateObjectId;
