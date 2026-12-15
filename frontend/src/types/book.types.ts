export type BookCategory = "Fiction" | "Non-Fiction" | "Academic" | "Comics";

export type BookFormat = "Hardcover" | "Paperback" | "E-Book";

export interface BookFormatStock {
  format: BookFormat;
  availableCopies: number;
}

export interface Book {
  _id: string;
  title: string;
  author: string;
  description: string;
  coverImageId: string | null;
  category: BookCategory;
  formats: BookFormatStock[];
}

export type BookDetails = Omit<Book, "coverImageId">;

export interface BookPagination {
  currentPage: number;
  totalPages: number;
  totalBooks: number;
  limit: number;
}

export interface BookResult {
  books: Book[];
  pagination: BookPagination;
}
