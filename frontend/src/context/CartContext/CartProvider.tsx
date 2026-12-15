
import {
    useEffect,
    useRef,
    useState,
    type ReactNode,
} from "react";

import type { Book, BookFormat } from "../../types/book.types";
import type {
    CartBook,
    GuestCartItem,
} from "../../types/cart.types";

import {
    addToCart as addToCartApi,
    getCart,
    mergeGuestCart,
    updateCartItem as updateCartItemApi,
    removeCartItem as removeCartItemApi,
} from "../../services/cartService";

import useAuth from "../AuthContext/useAuth";
import CartContext from "./CartContext";

interface CartProviderProps {
    children: ReactNode;
}

const STORAGE_KEY = "guestCart";

const getInitialCart = (): GuestCartItem[] => {
    try {
        const storedCart = localStorage.getItem(STORAGE_KEY);
        return storedCart ? JSON.parse(storedCart) : [];
    } catch {
        return [];
    }
};

const CartProvider = ({ children }: CartProviderProps) => {
    const { isAuthenticated, isLoading, user } = useAuth();

    const [cartItems, setCartItems] =
        useState<GuestCartItem[]>(getInitialCart);

    const syncingRef = useRef(false);
    const syncedUserRef = useRef<string | null>(null);

    // Save guest cart in localStorage
    useEffect(() => {
        if (!isLoading && !isAuthenticated) {
            localStorage.setItem(STORAGE_KEY, JSON.stringify(cartItems));
        }
    }, [cartItems, isAuthenticated, isLoading]);

    // Synchronize cart when authentication changes
    useEffect(() => {
        if (isLoading) return;

        if (!isAuthenticated) {
            syncingRef.current = false;
            syncedUserRef.current = null;
            setCartItems(getInitialCart());
            return;
        }

        if (!user || syncingRef.current || syncedUserRef.current === user.id) {
            return;
        }

        const synchronizeCart = async () => {
            syncingRef.current = true;

            try {
                const guestItems = getInitialCart();

                if (guestItems.length > 0) {
                    const mergedCart = await mergeGuestCart({
                        items: guestItems.map((item) => ({
                            bookId: item.book._id,
                            format: item.format,
                            quantity: item.quantity,
                        })),
                    });

                    setCartItems(mergedCart?.items ?? []);
                    localStorage.removeItem(STORAGE_KEY);
                } else {
                    const userCart = await getCart();
                    setCartItems(userCart?.items ?? []);
                }

                syncedUserRef.current = user.id;
            } catch (error) {
                console.error("Cart synchronization failed:", error);
            } finally {
                syncingRef.current = false;
            }
        };

        synchronizeCart();
    }, [isAuthenticated, isLoading, user]);

    // Add cart item
    const addCartItem = async (
        book: Book,
        format: BookFormat,
        quantity: number,
    ): Promise<void> => {
        if (isAuthenticated) {
            const updatedCart = await addToCartApi(book._id, format, quantity);
            setCartItems(updatedCart?.items ?? []);
            return;
        }

        const cartBook: CartBook = {
            _id: book._id,
            title: book.title,
            author: book.author,
            category: book.category,
            formats: book.formats,
            coverImageId: book.coverImageId,
        };

        setCartItems((currentItems) => {
            const existingItem = currentItems.find(
                (item) =>
                    item.book._id === book._id && item.format === format,
            );

            if (existingItem) {
                return currentItems.map((item) =>
                    item.book._id === book._id && item.format === format
                        ? { ...item, quantity: item.quantity + quantity }
                        : item,
                );
            }

            return [...currentItems, { book: cartBook, format, quantity }];
        });
    };

    // Update cart item quantity
    const updateCartItem = async (
        bookId: string,
        format: BookFormat,
        quantity: number,
    ): Promise<void> => {
        if (isAuthenticated) {
            const updatedCart = await updateCartItemApi(
                bookId,
                format,
                quantity,
            );

            setCartItems(updatedCart?.items ?? []);
            return;
        }

        setCartItems((currentItems) =>
            currentItems.map((item) =>
                item.book._id === bookId && item.format === format
                    ? { ...item, quantity }
                    : item,
            ),
        );
    };

    // Remove cart item
    const removeCartItem = async (
        bookId: string,
        format: BookFormat,
    ): Promise<void> => {
        if (isAuthenticated) {
            const updatedCart = await removeCartItemApi(bookId, format);
            setCartItems(updatedCart?.items ?? []);
            return;
        }

        setCartItems((currentItems) =>
            currentItems.filter(
                (item) =>
                    !(item.book._id === bookId && item.format === format),
            ),
        );
    };

    // Clear guest cart
    const clearGuestCart = () => {
        setCartItems([]);
        localStorage.removeItem(STORAGE_KEY);
    };

    const cartCount = cartItems.reduce(
        (total, item) => total + item.quantity,
        0,
    );

    const value = {
        cartItems,
        cartCount,
        addCartItem,
        updateCartItem,
        removeCartItem,
        clearGuestCart,
    };

    return (
        <CartContext.Provider value={value}>
            {children}
        </CartContext.Provider>
    );
};

export default CartProvider;
