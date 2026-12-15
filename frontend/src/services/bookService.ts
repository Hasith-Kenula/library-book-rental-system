import type {
  BookCategory,
  BookDetails,
  BookFormat,
  BookResult,
} from "../types/book.types";
import api from "./api";

interface GetBooksParams {
  search?: string;
  category?: BookCategory | "";
  format?: BookFormat | "";
  available?: boolean;
  page?: number;
  limit?: number;
}

interface BookApiResponse {
  success: boolean;
  message: string;
  data: {
    books: BookResult;
  };
}

interface BookDetailApiResponse {
  success: boolean;
  message: string;
  data: {
    book: BookDetails;
  };
}

export const getBooks = async (
  params: GetBooksParams = {},
): Promise<BookResult> => {
  const response = await api.get<BookApiResponse>("/books", {
    params: {
      search: params.search || undefined,
      category: params.category || undefined,
      format: params.format || undefined,
      available: params.available === true ? "true" : undefined,
      page: params.page ?? 1,
      limit: params.limit ?? 10,
    },
  });

  return response.data.data.books;
};

export const getBookById = async (bookId: string): Promise<BookDetails> => {
  const response = await api.get<BookDetailApiResponse>(`/books/${bookId}`);

  return response.data.data.book;
};

export const getBookCoverUrl = (bookId: string): string => {
  return `${api.defaults.baseURL}/books/${bookId}/cover`;
};
