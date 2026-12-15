
import { useState } from "react";
import { Link, NavLink, Outlet, useNavigate } from "react-router-dom";
import {
    BookOpen,
    Menu,
    ShoppingCart,
    X,
    UserRound,
    LogOut,
    ClipboardList,
} from "lucide-react";
import useAuth from "../context/AuthContext/useAuth";
import useCart from "../context/CartContext/useCart";



const MainLayout = () => {
    const [isMenuOpen, setIsMenuOpen] = useState(false);

    const { user, isAuthenticated, logout } = useAuth();

    const { cartCount } = useCart()

    const navigate = useNavigate();

    const navLinkClass = ({ isActive }: { isActive: boolean }) =>
        `text-sm font-semibold transition-colors ${isActive
            ? "text-primary"
            : "text-text-secondary hover:text-primary"
        }`;

    const closeMenu = () => setIsMenuOpen(false);

    const handleLogout = () => {
        logout();
        closeMenu();
        navigate("/");
    };

    return (
        <div className="flex min-h-screen flex-col">
            {/* Header */}
            <header className="sticky top-0 z-50 border-b border-border bg-white/95 backdrop-blur">
                <div className="mx-auto flex h-18 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">

                    {/* Logo */}
                    <Link
                        to="/"
                        onClick={closeMenu}
                        className="flex items-center gap-2.5"
                    >
                        <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary text-white">
                            <BookOpen size={22} strokeWidth={2.2} />
                        </div>

                        <div>
                            <span className="block text-xl font-bold tracking-tight text-text-primary">
                                Book<span className="text-primary">Nest</span>
                            </span>

                            <span className="hidden text-[10px] font-medium tracking-[0.18em] text-text-secondary sm:block">
                                YOUR READING SPACE
                            </span>
                        </div>
                    </Link>

                    {/* Desktop Navigation */}
                    <nav className="hidden items-center gap-8 md:flex">
                        <NavLink to="/" end className={navLinkClass}>
                            Home
                        </NavLink>

                        <NavLink to="/books" className={navLinkClass}>
                            Browse Books
                        </NavLink>
                        {isAuthenticated && (
                            <NavLink to="/my-rentals" className={navLinkClass}>
                                My Rentals
                            </NavLink>
                        )}
                    </nav>

                    {/* Desktop Actions */}
                    <div className="hidden items-center gap-3 md:flex">
                        <Link
                            to="/cart"
                            className="relative flex h-10 w-10 items-center justify-center rounded-lg text-text-secondary transition hover:bg-primary-light/30 hover:text-primary"
                            aria-label={`Shopping cart with ${cartCount} items`}
                        >
                            <ShoppingCart size={21} />

                            {cartCount > 0 && (
                                <span className="absolute -right-1 -top-1 flex h-5 min-w-5 items-center justify-center rounded-full bg-primary px-1 text-[10px] font-bold text-white">
                                    {cartCount > 99 ? "99+" : cartCount}
                                </span>
                            )}
                        </Link>

                        {isAuthenticated ? (
                            <>
                                <span className="flex items-center gap-2 text-sm font-semibold text-text-primary">
                                    <UserRound size={18} className="text-primary" />
                                    {user?.name}
                                </span>

                                <button
                                    type="button"
                                    onClick={handleLogout}
                                    className="btn-secondary flex items-center gap-2 px-4! py-2.5!"
                                >
                                    <LogOut size={17} />
                                    Logout
                                </button>
                            </>
                        ) : (
                            <>
                                <Link
                                    to="/login"
                                    className="btn-secondary flex items-center gap-2 px-4! py-2.5!"
                                >
                                    <UserRound size={17} />
                                    Login
                                </Link>

                                <Link
                                    to="/register"
                                    className="btn-primary px-4! py-2.5!"
                                >
                                    Register
                                </Link>
                            </>
                        )}
                    </div>

                    {/* Mobile Menu Button */}
                    <button
                        type="button"
                        onClick={() => setIsMenuOpen((previous) => !previous)}
                        className="flex h-10 w-10 items-center justify-center rounded-lg text-text-primary transition hover:bg-primary-light/30 md:hidden"
                        aria-label={isMenuOpen ? "Close menu" : "Open menu"}
                        aria-expanded={isMenuOpen}
                    >
                        {isMenuOpen ? <X size={23} /> : <Menu size={23} />}
                    </button>
                </div>

                {/* Mobile Navigation */}
                {isMenuOpen && (
                    <div className="border-t border-border bg-white px-4 py-5 md:hidden">
                        <nav className="flex flex-col gap-5">
                            <NavLink
                                to="/"
                                end
                                onClick={closeMenu}
                                className={navLinkClass}
                            >
                                Home
                            </NavLink>

                            <NavLink
                                to="/books"
                                onClick={closeMenu}
                                className={navLinkClass}
                            >
                                Browse Books
                            </NavLink>

                            {isAuthenticated && (
                                <NavLink
                                    to="/my-rentals"
                                    onClick={closeMenu}
                                    className={navLinkClass}
                                >
                                    <span className="flex items-center gap-2">
                                        <ClipboardList size={18} />
                                        My Rentals
                                    </span>
                                </NavLink>
                            )}

                            <NavLink
                                to="/cart"
                                onClick={closeMenu}
                                className={navLinkClass}
                            >
                                <span className="flex items-center gap-2">
                                    <ShoppingCart size={18} />
                                    My Cart

                                    {cartCount > 0 && (
                                        <span className="flex h-5 min-w-5 items-center justify-center rounded-full bg-primary px-1 text-[10px] font-bold text-white">
                                            {cartCount > 99 ? "99+" : cartCount}
                                        </span>
                                    )}
                                </span>
                            </NavLink>

                            <div className="flex flex-col gap-3 border-t border-border pt-4">
                                {isAuthenticated ? (
                                    <>
                                        <div className="flex items-center gap-2 text-sm font-semibold text-text-primary">
                                            <UserRound size={18} className="text-primary" />
                                            {user?.name}
                                        </div>

                                        <button
                                            type="button"
                                            onClick={handleLogout}
                                            className="btn-secondary flex items-center justify-center gap-2"
                                        >
                                            <LogOut size={17} />
                                            Logout
                                        </button>
                                    </>
                                ) : (
                                    <>
                                        <Link
                                            to="/login"
                                            onClick={closeMenu}
                                            className="btn-secondary text-center"
                                        >
                                            Login
                                        </Link>

                                        <Link
                                            to="/register"
                                            onClick={closeMenu}
                                            className="btn-primary text-center"
                                        >
                                            Register
                                        </Link>
                                    </>
                                )}
                            </div>
                        </nav>
                    </div>
                )}
            </header>

            {/* Page Content */}
            <main className="flex-1">
                <Outlet />
            </main>

            {/* Footer */}
            <footer className="mt-auto bg-text-primary text-white">
                <div className="mx-auto grid max-w-7xl gap-10 px-4 py-12 sm:px-6 md:grid-cols-2 lg:grid-cols-3 lg:px-8">
                    <div>
                        <Link to="/" className="inline-flex items-center gap-2.5">
                            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary-light text-primary-dark">
                                <BookOpen size={22} />
                            </div>

                            <span className="text-xl font-bold">
                                Book<span className="text-primary-light">Nest</span>
                            </span>
                        </Link>

                        <p className="mt-4 max-w-sm text-sm leading-7 text-gray-400">
                            Discover your next favourite book. Browse, rent, and enjoy
                            reading with BookNest.
                        </p>
                    </div>

                    <div>
                        <h3 className="mb-4 font-semibold">Quick Links</h3>

                        <div className="flex flex-col items-start gap-3 text-sm text-gray-400">
                            <Link to="/" className="transition hover:text-primary-light">
                                Home
                            </Link>

                            <Link
                                to="/books"
                                className="transition hover:text-primary-light"
                            >
                                Browse Books
                            </Link>
                            {isAuthenticated && (
                                <Link
                                    to="/my-rentals"
                                    className="transition hover:text-primary-light"
                                >
                                    My Rentals
                                </Link>
                            )}

                            <Link
                                to="/cart"
                                className="transition hover:text-primary-light"
                            >
                                My Cart
                            </Link>
                        </div>
                    </div>

                    <div>
                        <h3 className="mb-4 font-semibold">Your Reading Journey</h3>

                        <p className="text-sm leading-7 text-gray-400">
                            Find books that inspire you, learn something new, and make
                            every reading moment count.
                        </p>
                    </div>
                </div>

                <div className="border-t border-white/10">
                    <div className="mx-auto max-w-7xl px-4 py-5 text-center text-xs text-gray-500 sm:px-6 lg:px-8">
                        © {new Date().getFullYear()} BookNest. All rights reserved.
                    </div>
                </div>
            </footer>
        </div>
    );
};

export default MainLayout;
