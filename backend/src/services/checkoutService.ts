import mongoose from "mongoose";
import Cart from "../models/cartModel";
import Book from "../models/bookModel";
import { RENTAL_DURATION_DAYS, RENTAL_FEE } from "../utils/constants";
import Order from "../models/orderModel";
import User from "../models/userModel";
import { sendOrderConfirmationEmail } from "./emailService";
import AppError from "../utils/AppError";

//Checkout service
const checkoutService = async (userId: string) => {
  const session = await mongoose.startSession();

  let createdOrderId: mongoose.Types.ObjectId | null = null;

  let emailItems: {
    title: string;
    format: string;
    quantity: number;
    unitFee: number;
  }[] = [];

  try {
    await session.withTransaction(async () => {
      emailItems = [];
      //1.Get user's cart
      const cart = await Cart.findOne({ user: userId }).session(session);

      if (!cart || cart.items.length === 0) {
        throw new AppError("Your cart is empty", 400);
      }

      let totalFee = 0;

      const orderItems = [];

      //2.Process each cart item
      for (const item of cart.items) {
        const book = await Book.findById(item.book).session(session);

        if (!book) {
          throw new AppError("A book in your cart no longer exists", 404);
        }

        const selectedFormat = book.formats.find(
          (format) => format.format === item.format,
        );

        if (!selectedFormat) {
          throw new AppError(
            `${book.title} is not available in ${item.format} format`,
            409,
          );
        }

        //3.Check and decrease available stock atomatically
        const stockUpdate = await Book.updateOne(
          {
            _id: item.book,
            formats: {
              $elemMatch: {
                format: item.format,
                availableCopies: { $gte: item.quantity },
              },
            },
          },
          {
            $inc: {
              "formats.$.availableCopies": -item.quantity,
            },
          },
          {
            session,
          },
        );

        if (stockUpdate.modifiedCount !== 1) {
          throw new AppError(
            `Not enough stock available for ${book.title}`,
            409,
          );
        }

        //4.Calculate rental fee

        totalFee += RENTAL_FEE[item.format] * item.quantity;

        emailItems.push({
          title: book.title,
          format: item.format,
          quantity: item.quantity,
          unitFee: RENTAL_FEE[item.format],
        });

        orderItems.push({
          book: item.book,
          format: item.format,
          quantity: item.quantity,
        });
      }

      //5.calculate rental due date
      const orderDate = new Date();

      const dueDate = new Date(orderDate);
      dueDate.setDate(dueDate.getDate() + RENTAL_DURATION_DAYS);

      //6.Create order
      const order = new Order({
        user: userId,
        items: orderItems,
        totalFee,
        orderDate,
        dueDate,
      });

      await order.save({ session });

      createdOrderId = order._id;

      //7.Clear user's cart
      cart.items = [];
      await cart.save({ session });
    });

    // Transaction has committed successfully.
    // Populate order details outside the transaction.
    if (!createdOrderId) {
      throw new AppError("Failed to create order", 500);
    }

    const populatedOrder = await Order.findById(createdOrderId).populate(
      "items.book",
      "title author category",
    );

    //Send order confirmation email
    try {
      const user = await User.findById(userId).select("name email");

      if (user && populatedOrder) {
        await sendOrderConfirmationEmail({
          orderId: populatedOrder._id.toString(),
          customerName: user.name,
          customerEmail: user.email,
          items: emailItems,
          totalFee: populatedOrder.totalFee,
          orderDate: populatedOrder.orderDate,
          dueDate: populatedOrder.dueDate,
        });
      }
    } catch (emailError) {
      console.log("Order confirmation email failed:", emailError);
    }

    return populatedOrder;
  } finally {
    await session.endSession();
  }
};

export default checkoutService;
