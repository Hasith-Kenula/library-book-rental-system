import { BookFormat } from "../types/bookTypes";

//Validate book format
export const isValidFormat = (format: unknown): format is BookFormat => {
  const validFormats: BookFormat[] = ["E-Book", "Paperback", "Hardcover"];

  return (
    typeof format === "string" && validFormats.includes(format as BookFormat)
  );
};

//Validate positive integer quantity
export const isValidQuantity = (quantity: unknown): boolean => {
  return (
    typeof quantity === "number" && Number.isInteger(quantity) && quantity >= 1
  );
};
