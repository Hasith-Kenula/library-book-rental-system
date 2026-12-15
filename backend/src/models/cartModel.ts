import mongoose, { Document, Schema } from "mongoose";
import { BookFormat } from "../types/bookTypes";

//Cart item structure
export interface ICartItem {
  book: mongoose.Types.ObjectId;
  format: BookFormat;
  quantity: number;
}

//Cart doucment structure
export interface ICart extends Document {
  user: mongoose.Types.ObjectId;
  items: ICartItem[];
}

//Cart item schema
const cartItemSchema = new Schema<ICartItem>(
  {
    book: {
      type: Schema.Types.ObjectId,
      ref: "Book",
      required: [true, "Book reference is required"],
    },
    format: {
      type: String,
      enum: ["Hardcover", "Paperback", "E-Book"],
      required: [true, "Book format is required"],
    },
    quantity: {
      type: Number,
      required: [true, "Quantity is required"],
      min: [1, "Quantity must be at least 1"],
      default: 1,
    },
  },
  {
    _id: false,
  },
);

const cartSchema = new Schema<ICart>({
  user: {
    type: Schema.Types.ObjectId,
    ref: "User",
    required: true,
    unique: true,
  },
  items: {
    type: [cartItemSchema],
    default: [],
  },
});

//Cart model
const Cart = mongoose.model<ICart>("Cart", cartSchema);

export default Cart;
