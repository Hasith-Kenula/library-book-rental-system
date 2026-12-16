
import { useEffect, useState, type FormEvent } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
    ArrowRight,
    BookOpen,
    Search,
    Sparkles,
    Library,
    BookMarked,
    GraduationCap,
    BookCopy,
} from "lucide-react";

import type { Book } from "../types/book.types";
import { getBooks, getBookCoverUrl } from "../services/bookService";
import AxiosErrorString from "../utils/AxiosError";

const categories = [
    {
        name: "Fiction",
        description: "Explore stories and imagination",
        icon: BookOpen,
    },
    {
        name: "Non-Fiction",
        description: "Discover real-world knowledge",
        icon: Library,
    },
    {
        name: "Academic",
        description: "Learn and grow your knowledge",
        icon: GraduationCap,
    },
    {
        name: "Comics",
        description: "Enjoy illustrated adventures",
        icon: BookCopy,
    },
];

const coverStyles: Record<string, string> = {
    Fiction: "from-[#D8EBDD] to-[#A8D5B5]",
    "Non-Fiction": "from-[#DCE7E8] to-[#AFC9C9]",
    Academic: "from-[#E5E7D5] to-[#C6D1A8]",
    Comics: "from-[#E9DFD2] to-[#D8BCA5]",
};

const HomePage = () => {
    const [searchTerm, setSearchTerm] = useState("");
    const [featuredBooks, setFeaturedBooks] = useState<Book[]>([]);
    const [loadingBooks, setLoadingBooks] = useState(true);
    const [booksError, setBooksError] = useState("");

    const navigate = useNavigate();

    useEffect(() => {
        const fetchFeaturedBooks = async () => {
            try {
                setLoadingBooks(true);
                setBooksError("");

                const result = await getBooks({
                    page: 1,
                    limit: 4,
                    available: true,
                });

                setFeaturedBooks(result.books);
            } catch (error) {
                setBooksError(
                    AxiosErrorString(error, "Unable to load featured books. Please try again.")
                );
            } finally {
                setLoadingBooks(false);
            }
        };

        fetchFeaturedBooks();
    }, []);

    const handleSearch = (event: FormEvent<HTMLFormElement>) => {
        event.preventDefault();

        const query = searchTerm.trim();

        if (!query) {
            navigate("/books");
            return;
        }

        navigate(`/books?search=${encodeURIComponent(query)}`);
    };

    const getAvailableCopies = (book: Book) =>
        book.formats.reduce(
            (total, item) => total + item.availableCopies,
            0,
        );

    return (
        <div>
            {/* Hero Section */}
            <section className="relative overflow-hidden bg-white">
                <div className="pointer-events-none absolute -right-24 -top-24 h-80 w-80 rounded-full bg-primary-light/30 blur-3xl" />
                <div className="pointer-events-none absolute -bottom-32 -left-20 h-80 w-80 rounded-full bg-primary-light/20 blur-3xl" />

                <div className="relative mx-auto grid max-w-7xl items-center gap-12 px-4 py-20 sm:px-6 md:py-28 lg:grid-cols-2 lg:px-8">
                    {/* Hero Content */}
                    <div>
                        <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-primary-light bg-primary-light/20 px-4 py-2 text-sm font-medium text-primary-dark">
                            <Sparkles size={16} />
                            Your next chapter starts here
                        </div>

                        <h1 className="max-w-2xl text-4xl font-extrabold leading-tight tracking-tight text-text-primary sm:text-5xl lg:text-6xl">
                            Discover Your Next
                            <span className="mt-2 block text-primary">
                                Favourite Book.
                            </span>
                        </h1>

                        <p className="mt-6 max-w-xl text-base leading-8 text-text-secondary sm:text-lg">
                            Explore a world of stories, knowledge, and adventures.
                            Find the books you love and make reading part of your
                            everyday life.
                        </p>

                        {/* Search */}
                        <form
                            onSubmit={handleSearch}
                            className="mt-9 flex max-w-xl flex-col gap-3 rounded-2xl border border-border bg-white p-2 shadow-lg shadow-gray-200/50 sm:flex-row"
                        >
                            <div className="flex min-w-0 flex-1 items-center gap-3 px-3">
                                <Search
                                    size={21}
                                    className="shrink-0 text-text-secondary"
                                />

                                <input
                                    type="text"
                                    value={searchTerm}
                                    onChange={(event) => setSearchTerm(event.target.value)}
                                    placeholder="Search books, authors..."
                                    className="w-full min-w-0 border-0 bg-transparent py-3 text-sm text-text-primary outline-none placeholder:text-text-secondary"
                                    aria-label="Search books"
                                />
                            </div>

                            <button type="submit" className="btn-primary">
                                Search Books
                                <ArrowRight size={17} />
                            </button>
                        </form>

                        <div className="mt-7 flex flex-wrap items-center gap-x-6 gap-y-3 text-sm text-text-secondary">
                            <span className="flex items-center gap-2">
                                <span className="h-2 w-2 rounded-full bg-primary" />
                                Explore different categories
                            </span>

                            <span className="flex items-center gap-2">
                                <span className="h-2 w-2 rounded-full bg-primary" />
                                Find your next read
                            </span>
                        </div>
                    </div>

                    {/* Hero Visual */}
                    <div className="relative mx-auto hidden w-full max-w-md lg:block">
                        <div className="absolute -left-5 top-12 h-64 w-64 rounded-full bg-primary-light/40 blur-3xl" />

                        <div className="relative rounded-4xl border border-primary-light/60 bg-background p-8 shadow-xl">
                            <div className="mb-7 flex items-center justify-between">
                                <div>
                                    <p className="text-xs font-semibold uppercase tracking-[0.2em] text-primary">
                                        BookNest Collection
                                    </p>
                                    <h2 className="mt-2 text-xl font-bold text-text-primary">
                                        Find your story
                                    </h2>
                                </div>

                                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-primary text-white">
                                    <BookOpen size={23} />
                                </div>
                            </div>

                            <div className="grid grid-cols-3 items-end gap-3">
                                <div className="flex h-44 items-center justify-center rounded-lg bg-[#2D6A4F] p-3 text-center text-white shadow-lg">
                                    <div>
                                        <BookOpen size={25} className="mx-auto mb-3" />
                                        <p className="text-xs font-bold">STORIES</p>
                                    </div>
                                </div>

                                <div className="flex h-56 items-center justify-center rounded-lg bg-primary-light p-3 text-center text-primary-dark shadow-lg">
                                    <div>
                                        <BookMarked size={28} className="mx-auto mb-3" />
                                        <p className="text-sm font-bold">KNOWLEDGE</p>
                                    </div>
                                </div>

                                <div className="flex h-48 items-center justify-center rounded-lg bg-[#DCE7E8] p-3 text-center text-text-primary shadow-lg">
                                    <div>
                                        <Sparkles size={25} className="mx-auto mb-3" />
                                        <p className="text-xs font-bold">ADVENTURE</p>
                                    </div>
                                </div>
                            </div>

                            <div className="mt-7 rounded-xl bg-white p-4">
                                <p className="text-sm font-semibold text-text-primary">
                                    A good book opens a new world.
                                </p>
                                <p className="mt-1 text-xs text-text-secondary">
                                    Start exploring with BookNest.
                                </p>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Categories Section */}
            <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
                <div className="mb-10 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
                    <div>
                        <p className="text-sm font-bold uppercase tracking-[0.18em] text-primary">
                            Explore Collections
                        </p>

                        <h2 className="mt-3 text-3xl font-bold tracking-tight text-text-primary sm:text-4xl">
                            Browse by Category
                        </h2>

                        <p className="mt-3 max-w-xl text-sm leading-7 text-text-secondary">
                            Find books based on what you enjoy reading.
                        </p>
                    </div>

                    <Link
                        to="/books"
                        className="inline-flex items-center gap-2 text-sm font-semibold text-primary transition hover:text-primary-dark"
                    >
                        View all books
                        <ArrowRight size={17} />
                    </Link>
                </div>

                <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
                    {categories.map((category) => {
                        const Icon = category.icon;

                        return (
                            <Link
                                key={category.name}
                                to={`/books?category=${encodeURIComponent(category.name)}`}
                                className="group rounded-2xl border border-border bg-white p-6 transition duration-200 hover:-translate-y-1 hover:border-primary-light hover:shadow-lg"
                            >
                                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-primary-light/40 text-primary transition group-hover:bg-primary group-hover:text-white">
                                    <Icon size={23} />
                                </div>

                                <h3 className="mt-5 font-bold text-text-primary">
                                    {category.name}
                                </h3>

                                <p className="mt-2 text-sm leading-6 text-text-secondary">
                                    {category.description}
                                </p>

                                <div className="mt-5 flex items-center gap-2 text-sm font-semibold text-primary">
                                    Explore
                                    <ArrowRight
                                        size={16}
                                        className="transition group-hover:translate-x-1"
                                    />
                                </div>
                            </Link>
                        );
                    })}
                </div>
            </section>

            {/* Featured Books Section */}
            <section className="bg-white py-20">
                <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                    <div className="mb-10 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
                        <div>
                            <p className="text-sm font-bold uppercase tracking-[0.18em] text-primary">
                                Handpicked for readers
                            </p>

                            <h2 className="mt-3 text-3xl font-bold tracking-tight text-text-primary sm:text-4xl">
                                Featured Books
                            </h2>

                            <p className="mt-3 text-sm leading-7 text-text-secondary">
                                Take a look at some books from our collection.
                            </p>
                        </div>

                        <Link to="/books" className="btn-secondary py-2.5!">
                            Browse All Books
                            <ArrowRight size={17} />
                        </Link>
                    </div>

                    {loadingBooks ? (
                        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
                            {Array.from({ length: 4 }).map((_, index) => (
                                <div
                                    key={index}
                                    className="overflow-hidden rounded-2xl border border-border"
                                >
                                    <div className="h-56 animate-pulse bg-gray-100" />
                                    <div className="space-y-3 p-5">
                                        <div className="h-4 w-3/4 animate-pulse rounded bg-gray-100" />
                                        <div className="h-3 w-1/2 animate-pulse rounded bg-gray-100" />
                                        <div className="h-3 w-full animate-pulse rounded bg-gray-100" />
                                    </div>
                                </div>
                            ))}
                        </div>
                    ) : booksError ? (
                        <div className="rounded-2xl border border-red-200 bg-red-50 px-6 py-10 text-center">
                            <p className="text-sm font-medium text-red-700">
                                {booksError}
                            </p>
                            <button
                                onClick={() => window.location.reload()}
                                className="mt-4 text-sm font-semibold text-primary hover:text-primary-dark"
                            >
                                Reload Page
                            </button>
                        </div>
                    ) : featuredBooks.length === 0 ? (
                        <div className="rounded-2xl border border-border bg-background px-6 py-12 text-center">
                            <BookOpen size={36} className="mx-auto text-primary" />
                            <h3 className="mt-4 font-bold text-text-primary">
                                No featured books available
                            </h3>
                            <p className="mt-2 text-sm text-text-secondary">
                                Please check our collection again later.
                            </p>
                            <Link to="/books" className="btn-primary mt-5 inline-flex">
                                Browse All Books
                                <ArrowRight size={17} />
                            </Link>
                        </div>
                    ) : (
                        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
                            {featuredBooks.map((book) => {
                                const availableCopies = getAvailableCopies(book);

                                return (
                                    <article
                                        key={book._id}
                                        className="group overflow-hidden rounded-2xl border border-border bg-white transition duration-200 hover:-translate-y-1 hover:shadow-lg"
                                    >
                                        {/* Actual Book Cover */}
                                        <div
                                            className={`relative flex h-56 items-center justify-center overflow-hidden bg-linear-to-br ${coverStyles[book.category]
                                                }`}
                                        >


                                            {book.coverImageId && (
                                                <img
                                                    src={getBookCoverUrl(book._id)}
                                                    alt={`${book.title} cover`}
                                                    className="h-full w-full bg-background object-contain p-3 transition duration-300 group-hover:scale-105"
                                                    loading="lazy"
                                                    onError={(event) => {
                                                        event.currentTarget.style.display = "none";
                                                    }}
                                                />
                                            )}

                                            <span className="absolute left-4 top-4 rounded-full bg-white/90 px-3 py-1 text-[11px] font-semibold text-primary-dark">
                                                {book.category}
                                            </span>
                                        </div>

                                        {/* Book Information */}
                                        <div className="p-5">
                                            <h3 className="line-clamp-1 text-base font-bold text-text-primary">
                                                {book.title}
                                            </h3>

                                            <p className="mt-1 text-sm text-text-secondary">
                                                {book.author}
                                            </p>

                                            <div className="mt-4 flex flex-wrap gap-2">
                                                {book.formats.map((item) => (
                                                    <span
                                                        key={item.format}
                                                        className="rounded-md bg-primary-light/30 px-2.5 py-1 text-xs font-medium text-primary-dark"
                                                    >
                                                        {item.format}
                                                    </span>
                                                ))}
                                            </div>

                                            <div className="mt-5 flex items-center justify-between border-t border-border pt-4">
                                                <span className="text-xs text-text-secondary">
                                                    {availableCopies} copies available
                                                </span>

                                                <Link
                                                    to={`/books/${book._id}`}
                                                    className="inline-flex items-center gap-1 text-sm font-semibold text-primary transition hover:text-primary-dark"
                                                >
                                                    View
                                                    <ArrowRight size={15} />
                                                </Link>
                                            </div>
                                        </div>
                                    </article>
                                );
                            })}
                        </div>
                    )}
                </div>
            </section>

            {/* Bottom CTA */}
            <section className="px-4 py-20 sm:px-6 lg:px-8">
                <div className="mx-auto max-w-7xl overflow-hidden rounded-3xl bg-primary px-6 py-14 text-center sm:px-12">
                    <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-white/15 text-white">
                        <BookOpen size={28} />
                    </div>

                    <h2 className="mx-auto mt-6 max-w-2xl text-3xl font-bold tracking-tight text-white sm:text-4xl">
                        Ready to Find Your Next Favourite Book?
                    </h2>

                    <p className="mx-auto mt-4 max-w-xl text-sm leading-7 text-white/75">
                        Explore our collection and discover something new to read today.
                    </p>

                    <Link
                        to="/books"
                        className="mt-8 inline-flex items-center gap-2 rounded-lg bg-white px-6 py-3 font-semibold text-primary transition hover:bg-primary-light hover:text-primary-dark"
                    >
                        Explore Books
                        <ArrowRight size={17} />
                    </Link>
                </div>
            </section>
        </div>
    );
};

export default HomePage;
