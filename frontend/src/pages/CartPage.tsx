
import { useState } from "react";
import { Link } from "react-router-dom";
import {
    ArrowLeft,
    BookOpen,
    Minus,
    Plus,
    ShoppingBag,
    Trash2,
} from "lucide-react";

import useCart from "../context/CartContext/useCart";
import useAuth from "../context/AuthContext/useAuth";
import { getBookCoverUrl } from "../services/bookService";

const CartPage = () => {
    const {
        cartItems,
        cartCount,
        updateCartItem,
        removeCartItem,
    } = useCart();

    const { isAuthenticated } = useAuth();

    const [updatingItem, setUpdatingItem] = useState<string | null>(null);
    const [error, setError] = useState("");

    const handleQuantityChange = async (
        bookId: string,
        format: (typeof cartItems)[number]["format"],
        quantity: number,
    ) => {
        if (quantity < 1) return;

        const itemKey = `${bookId}-${format}`;

        try {
            setError("");
            setUpdatingItem(itemKey);
            await updateCartItem(bookId, format, quantity);
        } catch (err) {
            setError(
                err instanceof Error
                    ? err.message
                    : "Unable to update cart quantity.",
            );
        } finally {
            setUpdatingItem(null);
        }
    };

    const handleRemoveItem = async (
        bookId: string,
        format: (typeof cartItems)[number]["format"],
    ) => {
        const itemKey = `${bookId}-${format}`;

        try {
            setError("");
            setUpdatingItem(itemKey);
            await removeCartItem(bookId, format);
        } catch (err) {
            setError(
                err instanceof Error
                    ? err.message
                    : "Unable to remove item from cart.",
            );
        } finally {
            setUpdatingItem(null);
        }
    };

    if (cartItems.length === 0) {
        return (
            <div className="min-h-[70vh] bg-background px-4 py-16">
                <div className="mx-auto flex max-w-xl flex-col items-center text-center">
                    <div className="mb-6 flex h-20 w-20 items-center justify-center rounded-full bg-primary-light/40">
                        <ShoppingBag size={36} className="text-primary-dark" />
                    </div>

                    <h1 className="text-3xl font-bold text-text">
                        Your Cart is Empty
                    </h1>

                    <p className="mt-3 max-w-md text-secondary">
                        You haven't added any books to your cart yet. Explore our
                        collection and find your next favourite book.
                    </p>

                    <Link
                        to="/books"
                        className="btn-primary mt-8 inline-flex items-center gap-2 px-6 py-3"
                    >
                        <BookOpen size={18} />
                        Browse Books
                    </Link>
                </div>
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-background px-4 py-10 sm:px-6 lg:px-8">
            <div className="mx-auto max-w-6xl">

                {/* Page Header */}
                <div className="mb-8">
                    <Link
                        to="/books"
                        className="mb-5 inline-flex items-center gap-2 text-sm font-medium text-secondary transition hover:text-primary"
                    >
                        <ArrowLeft size={17} />
                        Continue Browsing
                    </Link>

                    <h1 className="text-3xl font-bold text-text sm:text-4xl">
                        Shopping Cart
                    </h1>

                    <p className="mt-2 text-secondary">
                        Review and manage the books you want to rent.
                    </p>
                </div>

                {error && (
                    <div className="mb-6 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
                        {error}
                    </div>
                )}

                <div className="grid grid-cols-1 gap-8 lg:grid-cols-3">

                    {/* Cart Items */}
                    <div className="space-y-4 lg:col-span-2">
                        {cartItems.map((item) => {
                            const itemKey = `${item.book._id}-${item.format}`;

                            const selectedFormat = item.book.formats.find(
                                (formatItem) => formatItem.format === item.format,
                            );

                            const availableCopies =
                                selectedFormat?.availableCopies ?? 0;

                            const isUpdating = updatingItem === itemKey;

                            return (
                                <div
                                    key={itemKey}
                                    className="flex flex-col gap-5 rounded-2xl border border-border bg-white p-4 shadow-sm sm:flex-row sm:p-5"
                                >
                                    {/* Book Cover */}
                                    <Link
                                        to={`/books/${item.book._id}`}
                                        className="mx-auto h-40 w-28 shrink-0 overflow-hidden rounded-lg bg-background sm:mx-0"
                                    >
                                        <img
                                            src={getBookCoverUrl(item.book._id)}
                                            alt={item.book.title}
                                            className="h-full w-full object-cover"
                                        />
                                    </Link>

                                    {/* Book Details */}
                                    <div className="flex min-w-0 flex-1 flex-col">
                                        <div>
                                            <Link
                                                to={`/books/${item.book._id}`}
                                                className="text-lg font-bold text-text transition hover:text-primary"
                                            >
                                                {item.book.title}
                                            </Link>

                                            <p className="mt-1 text-sm text-secondary">
                                                by {item.book.author}
                                            </p>

                                            <span className="mt-3 inline-block rounded-full bg-primary-light/40 px-3 py-1 text-xs font-medium text-primary-dark">
                                                {item.book.category}
                                            </span>

                                            <p className="mt-3 text-sm text-secondary">
                                                Format:{" "}
                                                <span className="font-semibold text-text">
                                                    {item.format}
                                                </span>
                                            </p>
                                        </div>

                                        {/* Quantity and Remove */}
                                        <div className="mt-auto flex flex-wrap items-center justify-between gap-4 pt-5">
                                            <div>
                                                <p className="mb-2 text-xs font-medium text-secondary">
                                                    Quantity
                                                </p>

                                                <div className="flex items-center rounded-lg border border-border">
                                                    <button
                                                        type="button"
                                                        disabled={item.quantity <= 1 || isUpdating}
                                                        onClick={() =>
                                                            void handleQuantityChange(
                                                                item.book._id,
                                                                item.format,
                                                                item.quantity - 1,
                                                            )
                                                        }
                                                        className="p-2 text-secondary transition hover:text-primary disabled:cursor-not-allowed disabled:opacity-40"
                                                        aria-label="Decrease quantity"
                                                    >
                                                        <Minus size={16} />
                                                    </button>

                                                    <span className="min-w-9 text-center text-sm font-semibold text-text">
                                                        {item.quantity}
                                                    </span>

                                                    <button
                                                        type="button"
                                                        disabled={
                                                            item.quantity >= availableCopies ||
                                                            isUpdating
                                                        }
                                                        onClick={() =>
                                                            void handleQuantityChange(
                                                                item.book._id,
                                                                item.format,
                                                                item.quantity + 1,
                                                            )
                                                        }
                                                        className="p-2 text-secondary transition hover:text-primary disabled:cursor-not-allowed disabled:opacity-40"
                                                        aria-label="Increase quantity"
                                                    >
                                                        <Plus size={16} />
                                                    </button>
                                                </div>

                                                <p className="mt-1 text-xs text-secondary">
                                                    {availableCopies} available
                                                </p>
                                            </div>

                                            <button
                                                type="button"
                                                disabled={isUpdating}
                                                onClick={() =>
                                                    void handleRemoveItem(
                                                        item.book._id,
                                                        item.format,
                                                    )
                                                }
                                                className="inline-flex items-center gap-2 text-sm font-medium text-red-500 transition hover:text-red-700 disabled:opacity-50"
                                            >
                                                <Trash2 size={16} />
                                                Remove
                                            </button>
                                        </div>
                                    </div>
                                </div>
                            );
                        })}
                    </div>

                    {/* Cart Summary */}
                    <div className="h-fit rounded-2xl border border-border bg-white p-6 shadow-sm">
                        <h2 className="text-xl font-bold text-text">
                            Cart Summary
                        </h2>

                        <div className="my-5 border-t border-border" />

                        <div className="flex items-center justify-between text-sm">
                            <span className="text-secondary">Total Books</span>
                            <span className="font-semibold text-text">
                                {cartCount}
                            </span>
                        </div>

                        <div className="my-4 border-t border-border" />

                        {isAuthenticated ? cartCount > 0 && (
                            <div className="rounded-xl ">
                                <Link to="/checkout" className="btn-primary w-full py-2.5 text-center text-md block">
                                    Proceed to Checkout
                                </Link>
                            </div>
                        ) : (
                            <div className="rounded-xl bg-primary-light/30 p-4">
                                <p className="text-sm font-medium text-primary-dark">
                                    Ready to rent?
                                </p>
                                <p className="mt-1 text-xs text-secondary">
                                    Please log in before proceeding with checkout.
                                </p>

                                <Link
                                    to="/login"
                                    className="btn-primary mt-4 block w-full py-2.5 text-center text-sm"
                                >
                                    Login to Continue
                                </Link>
                            </div>
                        )}

                        <Link
                            to="/books"
                            className="btn-secondary mt-4 flex w-full items-center justify-center gap-2 py-2.5 text-sm"
                        >
                            <ArrowLeft size={16} />
                            Continue Browsing
                        </Link>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default CartPage;
