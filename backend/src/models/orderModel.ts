import mongoose, { Document, Schema } from "mongoose";
import { BookFormat } from "../types/bookTypes";

//Order item structure
export interface IOrderItem {
  book: mongoose.Types.ObjectId;
  format: BookFormat;
  quantity: number;
}

//Order doucment structure
export interface IOrder extends Document {
  user: mongoose.Types.ObjectId;
  items: IOrderItem[];
  totalFee: number;
  orderDate: Date;
  dueDate: Date;
}

//Order item schema
const orderItemSchema = new Schema<IOrderItem>(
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
    },
  },
  {
    _id: false,
  },
);

//Order schema
const OrderSchema = new Schema<IOrder>(
  {
    user: {
      type: Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
    items: {
      type: [orderItemSchema],
      required: true,
      validate: {
        validator: (items: IOrderItem[]) => items.length > 0,
        message: "Order must contain at least one item",
      },
    },
    totalFee: {
      type: Number,
      required: true,
      min: [0, "Total fee cannot be negative"],
    },
    orderDate: {
      type: Date,
      default: Date.now,
    },
    dueDate: {
      type: Date,
      required: [true, "Due date is required"],
    },
  },
  {
    timestamps: true,
  },
);

//Order model
const Order = mongoose.model<IOrder>("Order", OrderSchema);

export default Order;
