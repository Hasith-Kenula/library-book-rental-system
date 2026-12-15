import type {
  Book,
  BookCategory,
  BookFormat,
  BookFormatStock,
} from "./book.types";

//Book details inside cart
export interface CartBook {
  _id: string;
  title: string;
  author: string;
  category: BookCategory;
  formats: BookFormatStock[];
  coverImageId: string | null;
}

//Individual cart item
export interface CartItem {
  book: CartBook;
  format: BookFormat;
  quantity: number;
}

//User's database cart
export interface Cart {
  _id: string;
  user: string;
  items: CartItem[];
}

//Guest cart items
export type GuestCartItem = CartItem;

//Date sent to backend when merging guest cart
export interface MergeGuestCartInput {
  items: {
    bookId: string;
    format: BookFormat;
    quantity: number;
  }[];
}

export interface CartContextType {
  cartItems: GuestCartItem[];
  cartCount: number;

  addCartItem: (
    book: Book,
    format: BookFormat,
    quantity: number,
  ) => Promise<void>;

  updateCartItem: (
    bookId: string,
    format: BookFormat,
    quantity: number,
  ) => Promise<void>;

  removeCartItem: (bookId: string, format: BookFormat) => Promise<void>;

  clearGuestCart: () => void;
}
