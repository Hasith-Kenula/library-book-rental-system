import { Router } from "express";
import upload from "../middleware/uploadMiddleware";
import validateBook from "../validators/bookValidator";
import {
  createBook,
  getAllBooks,
  getBookById,
  getBookCover,
} from "../controllers/bookController";
import validateObjectId from "../middleware/validateObjectId";

const router = Router();

router.get("/", getAllBooks);

router.get("/:id/cover", validateObjectId, getBookCover);

router.get("/:id", validateObjectId, getBookById);

router.post("/", upload.single("coverImage"), validateBook, createBook);

export default router;
