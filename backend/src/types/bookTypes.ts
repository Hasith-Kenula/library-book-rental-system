export type BookCategory = "Fiction" | "Non-Fiction" | "Academic" | "Comics";

export type BookFormat = "Hardcover" | "Paperback" | "E-Book";

export interface BookFormatStock {
  format: BookFormat;
  availableCopies: number;
}

export interface CreateBookInput {
  title: string;
  author: string;
  description: string;
  category: BookCategory;
  formats: BookFormatStock[];
}
