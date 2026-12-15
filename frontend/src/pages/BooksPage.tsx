
import { useCallback, useEffect, useState, type FormEvent } from "react";
import { Link, useSearchParams } from "react-router-dom";
import {
  Search,
  SlidersHorizontal,
  BookOpen,
  ChevronLeft,
  ChevronRight,
  RefreshCw,
} from "lucide-react";

import { getBooks, getBookCoverUrl } from "../services/bookService";
import type {
  Book,
  BookCategory,
  BookFormat,
  BookPagination,
} from "../types/book.types";
import useCart from "../context/CartContext/useCart";

const categories: BookCategory[] = [
  "Fiction",
  "Non-Fiction",
  "Academic",
  "Comics",
];

const formats: BookFormat[] = [
  "Hardcover",
  "Paperback",
  "E-Book",
];

type PaginationItem = number | "...";

const getPaginationPages = (
  currentPage: number,
  totalPages: number,
): PaginationItem[] => {
  const pages: PaginationItem[] = [];

  for (let i = 1; i <= totalPages; i++) {
    if (
      i === 1 ||
      i === totalPages ||
      (i >= currentPage - 1 && i <= currentPage + 1)
    ) {
      pages.push(i);
    } else if (pages[pages.length - 1] !== "...") {
      pages.push("...");
    }
  }

  return pages;
};

const BooksPage = () => {
  const [searchParams, setSearchParams] = useSearchParams();

  const initialSearch = searchParams.get("search") ?? "";
  const initialCategory = searchParams.get("category") ?? "";
  const initialPage = Math.max(
    1,
    Number(searchParams.get("page")) || 1,
  );

  const validCategory = categories.includes(
    initialCategory as BookCategory,
  )
    ? (initialCategory as BookCategory)
    : "";

  const [books, setBooks] = useState<Book[]>([]);

  const [pagination, setPagination] = useState<BookPagination>({
    currentPage: 1,
    totalPages: 0,
    totalBooks: 0,
    limit: 10,
  });

  const [searchInput, setSearchInput] = useState(initialSearch);
  const [search, setSearch] = useState(initialSearch);
  const [category, setCategory] = useState<BookCategory | "">(validCategory);
  const [format, setFormat] = useState<BookFormat | "">("");
  const [availableOnly, setAvailableOnly] = useState(false);

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [retryCount, setRetryCount] = useState(0);

  const { addCartItem } = useCart();

  const [selectedFormats, setSelectedFormats] = useState<
    Record<string, BookFormat>
  >({});

  const [cartMessages, setCartMessages] = useState<
    Record<string, string>
  >({});

  // Fetch books
  const fetchBooks = useCallback(
    async (isActive: () => boolean) => {
      try {
        setLoading(true);
        setError("");

        const result = await getBooks({
          search,
          category,
          format,
          available: availableOnly,
          page: pagination.currentPage,
          limit: pagination.limit,
        });

        if (!isActive()) return;

        setBooks(result.books);

        setPagination((previous) => ({
          ...previous,
          totalPages: result.pagination.totalPages,
          totalBooks: result.pagination.totalBooks,
        }));
      } catch {
        if (isActive()) {
          setError(
            "Unable to load books. Please check your connection and try again.",
          );
        }
      } finally {
        if (isActive()) {
          setLoading(false);
        }
      }
    },
    [
      search,
      category,
      format,
      availableOnly,
      pagination.currentPage,
      pagination.limit,
      retryCount,
    ],
  );

  // Synchronize URL parameters with state
  useEffect(() => {
    const urlSearch = searchParams.get("search") ?? "";
    const urlCategory = searchParams.get("category") ?? "";
    const urlPage = Math.max(
      1,
      Number(searchParams.get("page")) || 1,
    );

    const validUrlCategory = categories.includes(
      urlCategory as BookCategory,
    )
      ? (urlCategory as BookCategory)
      : "";

    setSearchInput(urlSearch);
    setSearch(urlSearch);
    setCategory(validUrlCategory);

    setPagination((previous) => ({
      ...previous,
      currentPage: urlPage,
    }));
  }, [searchParams]);

  // Load books when filters or page changes
  useEffect(() => {
    let isActive = true;

    void fetchBooks(() => isActive);

    return () => {
      isActive = false;
    };
  }, [fetchBooks]);

  // Generate pagination URL while preserving existing filters
  const getPageUrl = (page: number) => {
    const params = new URLSearchParams(searchParams);

    if (page > 1) {
      params.set("page", String(page));
    } else {
      params.delete("page");
    }

    const queryString = params.toString();

    return queryString ? `/books?${queryString}` : "/books";
  };

  // Search books
  const handleSearch = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    const trimmedSearch = searchInput.trim();

    setSearchParams((previous) => {
      const params = new URLSearchParams(previous);

      if (trimmedSearch) {
        params.set("search", trimmedSearch);
      } else {
        params.delete("search");
      }

      params.delete("page");

      return params;
    });
  };

  // Change category
  const handleCategoryChange = (value: string) => {
    setSearchParams((previous) => {
      const params = new URLSearchParams(previous);

      if (value) {
        params.set("category", value);
      } else {
        params.delete("category");
      }

      params.delete("page");

      return params;
    });
  };

  // Change book format
  const handleFormatChange = (value: string) => {
    setFormat(value as BookFormat | "");

    setPagination((previous) => ({
      ...previous,
      currentPage: 1,
    }));
  };

  // Change availability
  const handleAvailabilityChange = (checked: boolean) => {
    setAvailableOnly(checked);

    setPagination((previous) => ({
      ...previous,
      currentPage: 1,
    }));
  };

  // Clear all filters
  const clearFilters = () => {
    setSearchInput("");
    setSearch("");
    setCategory("");
    setFormat("");
    setAvailableOnly(false);

    setPagination((previous) => ({
      ...previous,
      currentPage: 1,
    }));

    setSearchParams({});
  };

  // Calculate total available copies
  const getAvailableCopies = (book: Book) =>
    book.formats.reduce(
      (total, item) => total + item.availableCopies,
      0,
    );

  // Add book to cart
  const handleAddToCart = async (book: Book) => {
    const selectedFormat =
      selectedFormats[book._id] ??
      book.formats.find((item) => item.availableCopies > 0)?.format;

    if (!selectedFormat) {
      setCartMessages((previous) => ({
        ...previous,
        [book._id]: "Currently unavailable",
      }));
      return;
    }

    const selectedStock = book.formats.find(
      (item) => item.format === selectedFormat,
    );

    if (!selectedStock || selectedStock.availableCopies < 1) {
      setCartMessages((previous) => ({
        ...previous,
        [book._id]: "Selected format is unavailable",
      }));
      return;
    }

    try {
      await addCartItem(book, selectedFormat, 1);

      setCartMessages((previous) => ({
        ...previous,
        [book._id]: "Added to cart successfully",
      }));
    } catch {
      setCartMessages((previous) => ({
        ...previous,
        [book._id]: "Unable to add book to cart",
      }));
    }
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Page Heading */}
      <section className="border-b border-border bg-white">
        <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
          <p className="text-sm font-bold uppercase tracking-[0.18em] text-primary">
            Explore Our Collection
          </p>

          <h1 className="mt-3 text-3xl font-extrabold tracking-tight text-text-primary sm:text-4xl">
            Discover Books
          </h1>

          <p className="mt-3 max-w-2xl text-sm leading-7 text-text-secondary sm:text-base">
            Explore our collection and discover your next favourite read.
            Find books across different categories and formats.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
        {/* Search and Filters */}
        <div className="rounded-2xl border border-border bg-white p-5 shadow-sm">
          <div className="mb-5 flex items-center gap-2">
            <SlidersHorizontal size={19} className="text-primary" />
            <h2 className="font-bold text-text-primary">
              Search and Filter Books
            </h2>
          </div>

          <form
            onSubmit={handleSearch}
            className="flex flex-col gap-3 md:flex-row"
          >
            <div className="flex flex-1 items-center gap-3 rounded-lg border border-border px-4 focus-within:border-primary focus-within:ring-2 focus-within:ring-primary/15">
              <Search size={19} className="shrink-0 text-text-secondary" />

              <input
                type="text"
                value={searchInput}
                onChange={(event) => setSearchInput(event.target.value)}
                placeholder="Search by title, author or description..."
                className="w-full min-w-0 bg-transparent py-3 text-sm text-text-primary outline-none placeholder:text-text-secondary"
              />
            </div>

            <button type="submit" className="btn-primary">
              <Search size={17} />
              Search
            </button>
          </form>

          <div className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {/* Category Filter */}
            <div>
              <label
                htmlFor="category"
                className="mb-2 block text-sm font-semibold text-text-primary"
              >
                Category
              </label>

              <select
                id="category"
                value={category}
                onChange={(event) =>
                  handleCategoryChange(event.target.value)
                }
                className="input-field"
              >
                <option value="">All Categories</option>
                {categories.map((item) => (
                  <option key={item} value={item}>
                    {item}
                  </option>
                ))}
              </select>
            </div>

            {/* Format Filter */}
            <div>
              <label
                htmlFor="format"
                className="mb-2 block text-sm font-semibold text-text-primary"
              >
                Book Format
              </label>

              <select
                id="format"
                value={format}
                onChange={(event) => handleFormatChange(event.target.value)}
                className="input-field"
              >
                <option value="">All Formats</option>
                {formats.map((item) => (
                  <option key={item} value={item}>
                    {item}
                  </option>
                ))}
              </select>
            </div>

            {/* Availability Filter */}
            <div className="flex items-end">
              <label className="flex min-h-12 w-full cursor-pointer items-center gap-3 rounded-lg border border-border px-4 text-sm font-medium text-text-primary transition hover:bg-primary-light/20">
                <input
                  type="checkbox"
                  checked={availableOnly}
                  onChange={(event) =>
                    handleAvailabilityChange(event.target.checked)
                  }
                  className="h-4 w-4 accent-primary"
                />
                Available books only
              </label>
            </div>

            {/* Clear Filters */}
            <div className="flex items-end">
              <button
                type="button"
                onClick={clearFilters}
                className="btn-secondary w-full"
              >
                <RefreshCw size={16} />
                Clear Filters
              </button>
            </div>
          </div>
        </div>

        {/* Results Heading */}
        <div className="mt-10 flex flex-wrap items-center justify-between gap-3">
          <div>
            <h2 className="text-xl font-bold text-text-primary">
              Our Book Collection
            </h2>

            {!loading && !error && (
              <p className="mt-1 text-sm text-text-secondary">
                {pagination.totalBooks} books found
              </p>
            )}
          </div>

          <span className="rounded-full bg-primary-light/30 px-4 py-2 text-xs font-semibold text-primary-dark">
            Page {pagination.currentPage} of {pagination.totalPages || 1}
          </span>
        </div>

        {/* Loading State */}
        {loading && (
          <div className="flex min-h-72 flex-col items-center justify-center gap-4">
            <div className="h-10 w-10 animate-spin rounded-full border-4 border-primary-light border-t-primary" />
            <p className="text-sm text-text-secondary">
              Loading books...
            </p>
          </div>
        )}

        {/* Error State */}
        {!loading && error && (
          <div className="mt-8 rounded-2xl border border-red-200 bg-red-50 p-8 text-center">
            <p className="font-semibold text-red-700">{error}</p>

            <button
              type="button"
              onClick={() => setRetryCount((previous) => previous + 1)}
              className="mt-5 rounded-lg bg-red-600 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-red-700"
            >
              Try Again
            </button>
          </div>
        )}

        {/* Empty State */}
        {!loading && !error && books.length === 0 && (
          <div className="mt-8 flex min-h-72 flex-col items-center justify-center rounded-2xl border border-dashed border-border bg-white p-8 text-center">
            <div className="flex h-16 w-16 items-center justify-center rounded-full bg-primary-light/30 text-primary">
              <BookOpen size={30} />
            </div>

            <h3 className="mt-5 text-lg font-bold text-text-primary">
              No Books Found
            </h3>

            <p className="mt-2 max-w-md text-sm leading-6 text-text-secondary">
              We couldn't find any books matching your search or filters.
              Try changing your search criteria.
            </p>

            <button
              type="button"
              onClick={clearFilters}
              className="btn-primary mt-6"
            >
              Clear Filters
            </button>
          </div>
        )}

        {/* Books Grid */}
        {!loading && !error && books.length > 0 && (
          <div className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {books.map((book) => {
              const availableCopies = getAvailableCopies(book);

              const availableFormats = book.formats.filter(
                (item) => item.availableCopies > 0,
              );

              const selectedFormat =
                selectedFormats[book._id] ??
                availableFormats[0]?.format ??
                "";

              return (
                <div
                  key={book._id}
                  className="group overflow-hidden rounded-2xl border border-border bg-white transition duration-200 hover:-translate-y-1 hover:shadow-lg"
                >
                  {/* Book Cover */}
                  <Link to={`/books/${book._id}`}>
                    <div className="relative flex h-64 items-center justify-center overflow-hidden bg-[#F0F4F0]">
                      <img
                        src={getBookCoverUrl(book._id)}
                        alt={`${book.title} cover`}
                        className="h-full w-full object-contain p-3 transition duration-300 group-hover:scale-105"
                        loading="lazy"
                      />

                      <span className="absolute left-3 top-3 rounded-full bg-white/95 px-3 py-1.5 text-xs font-semibold text-primary-dark shadow-sm">
                        {book.category}
                      </span>
                    </div>
                  </Link>

                  {/* Book Details */}
                  <div className="p-5">
                    <Link to={`/books/${book._id}`}>
                      <h3 className="line-clamp-1 text-base font-bold text-text-primary hover:text-primary">
                        {book.title}
                      </h3>
                    </Link>

                    <p className="mt-1 text-sm text-text-secondary">
                      by {book.author}
                    </p>

                    <p className="mt-3 line-clamp-2 min-h-10 text-sm leading-5 text-text-secondary">
                      {book.description}
                    </p>

                    {/* Available Formats */}
                    <div className="mt-4 flex min-h-7 flex-wrap gap-2">
                      {book.formats.map((item) => (
                        <span
                          key={item.format}
                          className={`rounded-md px-2.5 py-1 text-xs font-medium ${item.availableCopies > 0
                            ? "bg-primary-light/30 text-primary-dark"
                            : "bg-gray-100 text-gray-400"
                            }`}
                        >
                          {item.format}
                        </span>
                      ))}
                    </div>

                    {/* Availability */}
                    <div className="mt-4 flex items-center justify-between border-t border-border pt-4">
                      <span
                        className={`text-xs font-semibold ${availableCopies > 0
                          ? "text-primary"
                          : "text-red-600"
                          }`}
                      >
                        {availableCopies > 0
                          ? `${availableCopies} copies available`
                          : "Currently unavailable"}
                      </span>
                    </div>

                    {/* Format Selection */}
                    <div className="mt-4">
                      <label
                        htmlFor={`format-${book._id}`}
                        className="mb-2 block text-xs font-semibold text-text-primary"
                      >
                        Select Format
                      </label>

                      <select
                        id={`format-${book._id}`}
                        value={selectedFormat}
                        disabled={availableFormats.length === 0}
                        onChange={(event) => {
                          setSelectedFormats((previous) => ({
                            ...previous,
                            [book._id]: event.target.value as BookFormat,
                          }));

                          setCartMessages((previous) => ({
                            ...previous,
                            [book._id]: "",
                          }));
                        }}
                        className="input-field"
                      >
                        {availableFormats.map((item) => (
                          <option key={item.format} value={item.format}>
                            {item.format} ({item.availableCopies} available)
                          </option>
                        ))}
                      </select>
                    </div>

                    {/* Add to Cart */}
                    <button
                      type="button"
                      disabled={availableFormats.length === 0}
                      onClick={() => void handleAddToCart(book)}
                      className="btn-primary mt-3 w-full py-2.5 text-sm disabled:cursor-not-allowed disabled:opacity-50"
                    >
                      Add to Cart
                    </button>

                    {cartMessages[book._id] && (
                      <p className="mt-2 text-center text-xs font-medium text-primary">
                        {cartMessages[book._id]}
                      </p>
                    )}

                    {/* View Details */}
                    <Link
                      to={`/books/${book._id}`}
                      className="btn-secondary mt-3 w-full py-2.5 text-sm"
                    >
                      View Details
                      <ChevronRight size={17} />
                    </Link>
                  </div>
                </div>
              );
            })}
          </div>
        )}

        {/* Pagination */}
        {!loading && !error && pagination.totalPages > 1 && (
          <div className="mt-12 flex flex-wrap items-center justify-center gap-2">
            {/* Previous */}
            {pagination.currentPage > 1 ? (
              <Link
                to={getPageUrl(pagination.currentPage - 1)}
                className="flex h-10 cursor-pointer items-center gap-1 rounded-lg border border-border bg-white px-3 text-sm font-medium text-text-primary transition hover:border-primary"
              >
                <ChevronLeft size={17} />
                Previous
              </Link>
            ) : (
              <button
                type="button"
                disabled
                className="flex h-10 cursor-not-allowed items-center gap-1 rounded-lg border border-border bg-white px-3 text-sm font-medium text-text-primary opacity-40"
              >
                <ChevronLeft size={17} />
                Previous
              </button>
            )}

            {/* Page Numbers */}
            <div className="flex items-center justify-center gap-2">
              {getPaginationPages(
                pagination.currentPage,
                pagination.totalPages,
              ).map((page, index) =>
                typeof page === "number" ? (
                  <Link
                    key={page}
                    to={getPageUrl(page)}
                    aria-current={
                      page === pagination.currentPage ? "page" : undefined
                    }
                    className={`flex h-10 min-w-10 items-center justify-center rounded-lg px-3 font-medium ${page === pagination.currentPage
                      ? "bg-primary text-white"
                      : "bg-white text-text-primary hover:bg-primary-light"
                      }`}
                  >
                    {page}
                  </Link>
                ) : (
                  <span
                    key={`dots-${index}`}
                    className="flex h-10 min-w-10 items-center justify-center bg-white/75 text-lg font-medium"
                  >
                    ...
                  </span>
                ),
              )}
            </div>

            {/* Next */}
            {pagination.currentPage < pagination.totalPages ? (
              <Link
                to={getPageUrl(pagination.currentPage + 1)}
                className="flex h-10 cursor-pointer items-center gap-1 rounded-lg border border-border bg-white px-3 text-sm font-medium text-text-primary transition hover:border-primary"
              >
                Next
                <ChevronRight size={17} />
              </Link>
            ) : (
              <button
                type="button"
                disabled
                className="flex h-10 cursor-not-allowed items-center gap-1 rounded-lg border border-border bg-white px-3 text-sm font-medium text-text-primary opacity-40"
              >
                Next
                <ChevronRight size={17} />
              </button>
            )}
          </div>
        )}
      </section>
    </div>
  );
};

export default BooksPage;
