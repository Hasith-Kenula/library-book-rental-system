
import { useEffect, useState } from "react";
import { BookOpen, CalendarDays, Package, RefreshCw } from "lucide-react";

import type { Order } from "../types/order.type";
import { getMyOrders } from "../services/orderService";
import AxiosErrorString from "../utils/AxiosError";


const MyRentalsPage = () => {
    const [orders, setOrders] = useState<Order[]>([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    useEffect(() => {
        const fetchOrders = async () => {
            try {
                setLoading(true);
                setError("");

                const data = await getMyOrders();
                setOrders(data);
            } catch (err: unknown) {
                setError(
                    AxiosErrorString(err, "Unable to load your rental history. Please try again.")
                );
            } finally {
                setLoading(false);
            }
        };

        fetchOrders();
    }, []);

    if (loading) {
        return (
            <div className="flex min-h-[50vh] items-center justify-center">
                <RefreshCw className="animate-spin text-primary" size={32} />
            </div>
        );
    }

    if (error) {
        return (
            <div className="mx-auto max-w-4xl px-4 py-16 text-center">
                <p className="mb-5 text-red-600">{error}</p>
                <button
                    onClick={() => window.location.reload()}
                    className="btn-primary"
                >
                    Try Again
                </button>
            </div>
        );
    }

    return (
        <div className="mx-auto max-w-5xl px-4 py-10">
            <div className="mb-8">
                <h1 className="text-3xl font-bold text-text">
                    My Rentals
                </h1>
                <p className="mt-2 text-secondary">
                    View your rental history and book return dates.
                </p>
            </div>

            {orders.length === 0 ? (
                <div className="card py-16 text-center">
                    <BookOpen className="mx-auto mb-4 text-secondary" size={48} />
                    <h2 className="mb-2 text-xl font-semibold text-text">
                        No rentals yet
                    </h2>
                    <p className="mb-6 text-secondary">
                        Your rental orders will appear here.
                    </p>
                    <a href="/books" className="btn-primary inline-block">
                        Browse Books
                    </a>
                </div>
            ) : (
                <div className="space-y-6">
                    {orders.map((order) => (
                        <div key={order._id} className="card p-6">
                            <div className="mb-5 flex flex-wrap items-center justify-between gap-4 border-b border-border pb-4">
                                <div>
                                    <p className="text-sm text-secondary">Order ID</p>
                                    <p className="font-semibold text-text">
                                        {order._id}
                                    </p>
                                </div>

                                <div className="text-right">
                                    <p className="text-sm text-secondary">Total Rental Fee</p>
                                    <p className="text-lg font-bold text-primary">
                                        LKR {order.totalFee.toLocaleString()}
                                    </p>
                                </div>
                            </div>

                            <div className="mb-5 grid gap-4 sm:grid-cols-2">
                                <div className="flex items-center gap-3">
                                    <CalendarDays className="text-primary" size={20} />
                                    <div>
                                        <p className="text-xs text-secondary">Order Date</p>
                                        <p className="font-medium text-text">
                                            {new Date(order.orderDate).toLocaleDateString()}
                                        </p>
                                    </div>
                                </div>

                                <div className="flex items-center gap-3">
                                    <Package className="text-primary" size={20} />
                                    <div>
                                        <p className="text-xs text-secondary">Due Date</p>
                                        <p className="font-medium text-text">
                                            {new Date(order.dueDate).toLocaleDateString()}
                                        </p>
                                    </div>
                                </div>
                            </div>

                            <h3 className="mb-3 font-semibold text-text">
                                Rented Books
                            </h3>

                            <div className="space-y-3">
                                {order.items.map((item, index) => (
                                    <div
                                        key={`${item.book._id}-${index}`}
                                        className="flex flex-wrap items-center justify-between gap-3 rounded-lg bg-background p-4"
                                    >
                                        <div>
                                            <p className="font-medium text-text">
                                                {item.book.title}
                                            </p>
                                            <p className="text-sm text-secondary">
                                                {item.book.author}
                                            </p>
                                        </div>

                                        <div className="text-right text-sm">
                                            <p className="text-text">{item.format}</p>
                                            <p className="text-secondary">
                                                Quantity: {item.quantity}
                                            </p>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
};

export default MyRentalsPage;
