
import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import type { BookDetails, BookFormat } from "../types/book.types";
import { getBookById, getBookCoverUrl } from "../services/bookService";
import { ArrowLeft, BookOpen, Loader2, Minus, Plus, ShoppingCart } from "lucide-react";
import useCart from "../context/CartContext/useCart";
import { AxiosError } from "axios";
import AxiosErrorString from "../utils/AxiosError";

const RENTAL_FEES: Record<BookFormat, number> = {
    "E-Book": 200,
    Paperback: 300,
    Hardcover: 500,
};

const BookDetailsPage = () => {
    const { id } = useParams<{ id: string }>();
    const { cartItems, addCartItem } = useCart();

    const [book, setBook] = useState<BookDetails | null>(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);

    const [selectedFormat, setSelectedFormat] = useState<BookFormat | "">("");
    const [quantity, setQuantity] = useState(1);
    const [cartMessage, setCartMessage] = useState("");
    const [cartError, setCartError] = useState("");
    const [addingToCart, setAddingToCart] = useState(false);

    useEffect(() => {
        const fetchBook = async () => {
            if (!id) {
                setError("Invalid book ID.");
                setLoading(false);
                return;
            }

            try {
                setLoading(true);
                setError(null);

                const fetchedBook = await getBookById(id);
                setBook(fetchedBook);

                const firstAvailableFormat = fetchedBook.formats.find(
                    (item) => item.availableCopies > 0
                );

                setSelectedFormat(firstAvailableFormat?.format ?? "");
                setQuantity(1);
            } catch (error) {
                setError(
                    AxiosErrorString(error, "Unable to load details. Please try again.")
                );
            } finally {
                setLoading(false);
            }
        };

        void fetchBook();
    }, [id]);

    const selectedFormatStock = book?.formats.find(
        (item) => item.format === selectedFormat
    );
    const selectedRentalFee = selectedFormat
        ? RENTAL_FEES[selectedFormat]
        : 0;

    const totalRentalFee = selectedRentalFee * quantity;

    const existingQuantity = cartItems.find(
        (item) =>
            item.book._id === book?._id &&
            item.format === selectedFormat
    )?.quantity ?? 0;

    const availableToAdd = Math.max(
        0,
        (selectedFormatStock?.availableCopies ?? 0) - existingQuantity
    );

    const handleAddToCart = async () => {
        if (!book || !selectedFormat) {
            setCartError("Please select an available format.");
            return;
        }

        if (quantity > availableToAdd || availableToAdd < 1) {
            setCartError("Requested quantity exceeds available stock.");
            return;
        }

        try {
            setAddingToCart(true);
            setCartError("");
            setCartMessage("");

            await addCartItem({
                ...book,
                coverImageId: null
            }, selectedFormat, quantity);

            setCartMessage("Book added to your cart successfully!");
        } catch (error) {
            setCartError(
                error instanceof Error
                    ? error.message
                    : "Unable to add book to cart. Please try again."
            );
        } finally {
            setAddingToCart(false);
        }
    };

    if (loading) {
        return (
            <div className="flex min-h-[60vh] items-center justify-center gap-2 text-2xl font-semibold text-primary">
                <Loader2 className="h-8 w-8 animate-spin text-primary" />
                Loading book...
            </div>
        );
    }

    if (error || !book) {
        return (
            <div className="mx-auto max-w-7xl px-4 text-center">
                <BookOpen className="mx-auto mb-4 h-12 w-12 text-secondary" />
                <h2 className="text-2xl font-bold">
                    {error || "Book not found"}
                </h2>

                <Link to="/books" className="btn-primary mt-6 inline-flex items-center gap-2">
                    <ArrowLeft size={18} />
                    Back to Books
                </Link>
            </div>
        );
    }

    return (
        <main className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
            <Link
                to="/books"
                className="mb-8 inline-flex items-center gap-2 text-sm font-medium text-secondary transition hover:text-primary"
            >
                <ArrowLeft size={18} />
                Back to Books
            </Link>

            <div className="grid gap-10  md:grid-cols-2 lg:gap-16">

                {/* Book Cover */}
                <div className="size-fit self-start justify-self-center rounded-2xl bg-white p-6 shadow-sm">
                    <img
                        src={getBookCoverUrl(book._id)}
                        alt={book.title}
                        className="max-h-[500px]   w-full max-w-sm rounded-xl object-contain"
                    />
                </div>

                {/* Book Information */}
                <div className="flex flex-col">
                    <span className="mb-3 w-fit rounded-full bg-primary-light/40 px-4 py-1.5 text-sm font-semibold text-primary-dark">
                        {book.category}
                    </span>

                    <h1 className="text-3xl font-bold tracking-tight sm:text-4xl">
                        {book.title}
                    </h1>

                    <p className="mt-3 text-lg text-secondary">
                        By {book.author}
                    </p>

                    <div className="my-8 h-px bg-border" />

                    <h2 className="mb-3 text-xl font-semibold">
                        Book Description
                    </h2>

                    <p className="leading-8 text-secondary">
                        {book.description}
                    </p>

                    <div className="my-8 h-px bg-border" />

                    {/* Available Formats */}
                    <h2 className="mb-4 text-xl font-semibold">
                        Available Formats
                    </h2>

                    <div className="space-y-3">
                        {book.formats.map((item) => (
                            <button
                                type="button"
                                key={item.format}
                                disabled={item.availableCopies === 0}
                                onClick={() => {
                                    setSelectedFormat(item.format);
                                    setQuantity(1);
                                    setCartMessage("");
                                    setCartError("");
                                }}
                                className={`flex w-full items-center justify-between rounded-xl border bg-white p-4 text-left transition ${selectedFormat === item.format
                                    ? "border-primary ring-2 ring-primary/20"
                                    : "border-border"
                                    } disabled:cursor-not-allowed disabled:opacity-50`}
                            >
                                <div>
                                    <p className="font-semibold">
                                        {item.format}
                                    </p>

                                    <p className="mt-1 text-sm font-semibold text-primary">
                                        LKR {RENTAL_FEES[item.format].toLocaleString("en-LK")}
                                    </p>

                                    <p className="mt-1 text-sm text-secondary">
                                        {item.availableCopies > 0
                                            ? `${item.availableCopies} copies available`
                                            : "Currently unavailable"}
                                    </p>
                                </div>

                                <span
                                    className={`rounded-full px-3 py-1 text-xs font-semibold ${item.availableCopies > 0
                                        ? "bg-primary-light/40 text-primary-dark"
                                        : "bg-red-100 text-red-700"
                                        }`}
                                >
                                    {item.availableCopies > 0
                                        ? "Available"
                                        : "Out of Stock"}
                                </span>
                            </button>
                        ))}
                    </div>

                    {/* Quantity Selector */}
                    <div className="mt-7">
                        <label className="mb-3 block text-sm font-semibold">
                            Select Quantity
                        </label>

                        <div className="flex w-fit items-center rounded-lg border border-border bg-white">
                            <button
                                type="button"
                                disabled={!selectedFormat || quantity <= 1}
                                onClick={() => setQuantity((prev) => prev - 1)}
                                className="p-3 text-secondary transition hover:text-primary disabled:opacity-40"
                                aria-label="Decrease quantity"
                            >
                                <Minus size={18} />
                            </button>

                            <span className="min-w-12 text-center font-semibold">
                                {quantity}
                            </span>

                            <button
                                type="button"
                                disabled={quantity >= availableToAdd}
                                onClick={() => setQuantity((prev) => prev + 1)}
                                className="p-3 text-secondary transition hover:text-primary disabled:opacity-40"
                                aria-label="Increase quantity"
                            >
                                <Plus size={18} />
                            </button>
                        </div>

                        {selectedFormat && (
                            <p className="mt-2 text-xs text-secondary">
                                {availableToAdd} additional copies available to add.
                            </p>
                        )}
                    </div>

                    {/* Rental Fee Summary */}
                    {selectedFormat && (
                        <div className="mt-6 rounded-xl border border-primary/20 bg-primary-light/20 p-4">
                            <div className="flex items-center justify-between">
                                <span className="text-sm text-secondary">
                                    Rental Fee per Copy
                                </span>

                                <span className="font-semibold">
                                    LKR {selectedRentalFee.toLocaleString("en-LK")}
                                </span>
                            </div>

                            <div className="mt-2 flex items-center justify-between">
                                <span className="text-sm text-secondary">
                                    Quantity
                                </span>

                                <span className="font-semibold">
                                    {quantity}
                                </span>
                            </div>

                            <div className="my-3 h-px bg-primary/20" />

                            <div className="flex items-center justify-between">
                                <span className="font-semibold text-primary-dark">
                                    Total Rental Fee
                                </span>

                                <span className="text-xl font-bold text-primary-dark">
                                    LKR {totalRentalFee.toLocaleString("en-LK")}
                                </span>
                            </div>
                        </div>
                    )}

                    {/* Cart Feedback */}
                    {cartMessage && (
                        <p className="mt-4 rounded-lg bg-primary-light/30 p-3 text-sm font-medium text-primary-dark">
                            {cartMessage}
                        </p>
                    )}

                    {cartError && (
                        <p className="mt-4 rounded-lg bg-red-50 p-3 text-sm font-medium text-red-700">
                            {cartError}
                        </p>
                    )}

                    {/* Add to Cart */}
                    <button
                        type="button"
                        onClick={() => void handleAddToCart()}
                        disabled={
                            addingToCart ||
                            !selectedFormat ||
                            availableToAdd < 1
                        }
                        className="btn-primary mt-6 flex w-full items-center justify-center gap-2 py-3 disabled:cursor-not-allowed disabled:opacity-50"
                    >
                        {addingToCart ? (
                            <>
                                <Loader2 size={19} className="animate-spin" />
                                Adding to Cart...
                            </>
                        ) : (
                            <>
                                <ShoppingCart size={19} />
                                Add to Cart
                            </>
                        )}
                    </button>
                </div>
            </div>
        </main>
    );
};

export default BookDetailsPage;
