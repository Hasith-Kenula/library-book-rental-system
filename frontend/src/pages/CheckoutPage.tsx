
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { ArrowLeft, CheckCircle, Loader2 } from "lucide-react";

import useCart from "../context/CartContext/useCart";
import { checkout } from "../services/checkoutService";
import type { BookFormat } from "../types/book.types";
import type { Order } from "../types/order.type";
import axios from "axios";

const RENTAL_FEE: Record<BookFormat, number> = {
    "E-Book": 200,
    Hardcover: 500,
    Paperback: 300,
};

const CheckoutPage = () => {
    const { cartItems, clearGuestCart } = useCart();
    const navigate = useNavigate();

    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");
    const [completedOrder, setCompletedOrder] = useState<Order | null>(null);

    const totalFee = cartItems.reduce(
        (total, item) =>
            total + RENTAL_FEE[item.format] * item.quantity,
        0
    );

    const handleCheckout = async () => {
        try {
            setLoading(true);
            setError("");

            const order = await checkout();

            clearGuestCart();
            setCompletedOrder(order);
        } catch (err: unknown) {
            if (axios.isAxiosError(err)) {
                setError(
                    err.response?.data?.message ||
                    "Unable to complete your rental. Please try again."
                );
            } else {
                setError("Something went wrong. Please try again.");
            }
        } finally {
            setLoading(false);
        }
    };

    if (completedOrder) {
        return (
            <div className="mx-auto max-w-2xl px-4 py-16 text-center">
                <CheckCircle
                    size={64}
                    className="mx-auto mb-5 text-primary"
                />

                <h1 className="mb-3 text-3xl font-bold text-text">
                    Rental Successful!
                </h1>

                <p className="mb-8 text-secondary">
                    Your book rental has been completed successfully.
                </p>

                <div className="card space-y-4 text-left p-6">
                    <div className="flex justify-between">
                        <span className="text-secondary">Order ID</span>
                        <span className="font-medium text-text">
                            {completedOrder._id}
                        </span>
                    </div>

                    <div className="flex justify-between">
                        <span className="text-secondary">Total Fee</span>
                        <span className="font-semibold text-text">
                            LKR {completedOrder.totalFee.toLocaleString()}
                        </span>
                    </div>

                    <div className="flex justify-between">
                        <span className="text-secondary">Due Date</span>
                        <span className="font-semibold text-text">
                            {new Date(completedOrder.dueDate).toLocaleDateString()}
                        </span>
                    </div>
                </div>

                <button
                    onClick={() => navigate("/books")}
                    className="btn-primary mt-8"
                >
                    Continue Browsing
                </button>
            </div>
        );
    }

    if (cartItems.length === 0) {
        return (
            <div className="mx-auto max-w-2xl px-4 py-16 text-center">
                <h1 className="mb-3 text-2xl font-bold text-text">
                    Your cart is empty
                </h1>

                <p className="mb-6 text-secondary">
                    Add some books before proceeding to checkout.
                </p>

                <button
                    onClick={() => navigate("/books")}
                    className="btn-primary"
                >
                    Browse Books
                </button>
            </div>
        );
    }

    return (
        <div className="mx-auto max-w-4xl px-4 py-10">
            <button
                onClick={() => navigate("/cart")}
                className="mb-6 flex items-center gap-2 text-secondary hover:text-primary"
            >
                <ArrowLeft size={18} />
                Back to Cart
            </button>

            <h1 className="mb-2 text-3xl font-bold text-text">
                Checkout
            </h1>

            <p className="mb-8 text-secondary">
                Review your rental details before confirming.
            </p>

            <div className="grid gap-8 md:grid-cols-[1fr_320px]">
                <section className="card p-6  ">
                    <h2 className="pb-5 text-xl font-semibold text-text border-b border-border">
                        Rental Summary
                    </h2>

                    <div className="space-y-5 max-h-[60vh] overflow-y-auto scrollbar-thumb-primary-dark scrollbar-track-transparent">
                        {cartItems.map((item) => {
                            const fee = RENTAL_FEE[item.format];

                            return (
                                <div
                                    key={`${item.book._id}-${item.format}`}
                                    className="flex justify-between gap-4 border-b border-border pb-5 last:border-0"
                                >
                                    <div>
                                        <h3 className="font-semibold text-text">
                                            {item.book.title}
                                        </h3>

                                        <p className="text-sm text-secondary">
                                            {item.book.author}
                                        </p>

                                        <p className="mt-1 text-sm text-secondary">
                                            {item.format} × {item.quantity}
                                        </p>
                                    </div>

                                    <p className="whitespace-nowrap font-semibold text-text">
                                        LKR {(fee * item.quantity).toLocaleString()}
                                    </p>
                                </div>
                            );
                        })}
                    </div>
                </section>

                <aside className="card h-fit p-6">
                    <h2 className="mb-5 text-xl font-semibold text-text">
                        Payment Summary
                    </h2>

                    <div className="mb-4 flex justify-between text-secondary">
                        <span>Total Books</span>
                        <span>
                            {cartItems.reduce(
                                (total, item) => total + item.quantity,
                                0
                            )}
                        </span>
                    </div>

                    <div className="mb-5 flex justify-between border-t border-border pt-4">
                        <span className="font-semibold text-text">
                            Total Rental Fee
                        </span>
                        <span className="text-lg font-bold text-primary">
                            LKR {totalFee.toLocaleString()}
                        </span>
                    </div>

                    <p className="mb-5 text-xs text-secondary">
                        Rental duration: 14 days. The final fee is calculated
                        and validated by the server.
                    </p>

                    {error && (
                        <p className="mb-4 rounded-lg bg-red-50 p-3 text-sm text-red-600">
                            {error}
                        </p>
                    )}

                    <button
                        onClick={handleCheckout}
                        disabled={loading}
                        className="btn-primary w-full"
                    >
                        {loading ? (
                            <>
                                <Loader2 className="mr-2 inline animate-spin" size={18} />
                                Processing...
                            </>
                        ) : (
                            "Confirm Rental"
                        )}
                    </button>
                </aside>
            </div>
        </div>
    );
};

export default CheckoutPage;
