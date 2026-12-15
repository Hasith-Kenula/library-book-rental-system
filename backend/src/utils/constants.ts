import { BookFormat } from "../types/bookTypes";

//Rental fee per book copy (LKR)
export const RENTAL_FEE: Record<BookFormat, number> = {
  "E-Book": 200,
  Hardcover: 500,
  Paperback: 300,
};

//Rental duration in days
export const RENTAL_DURATION_DAYS = 14;
