
import { Link, useNavigate } from "react-router-dom";
import {
    ArrowLeft,
    ArrowRight,
    BookOpen,
    Compass,
    Home,
    Search,
    Sparkles,
} from "lucide-react";

const NotFoundPage = () => {
    const navigate = useNavigate();

    return (
        <main className="relative flex min-h-screen items-center justify-center overflow-hidden bg-background px-4 py-16 sm:px-6">

            {/* Background Decorations */}
            <div className="pointer-events-none absolute -right-24 -top-24 h-80 w-80 rounded-full bg-primary-light/30 blur-3xl" />
            <div className="pointer-events-none absolute -bottom-24 -left-24 h-80 w-80 rounded-full bg-primary-light/20 blur-3xl" />

            <div className="relative mx-auto w-full max-w-2xl text-center">

                {/* Illustration */}
                <div className="relative mx-auto mb-8 flex h-52 w-52 items-center justify-center sm:h-60 sm:w-60">

                    <div className="absolute inset-0 rounded-full bg-primary-light/30 blur-2xl" />

                    <div className="relative flex h-40 w-40 rotate-[-6deg] items-center justify-center rounded-3xl border border-primary-light bg-white shadow-xl sm:h-48 sm:w-48">
                        <BookOpen
                            size={76}
                            strokeWidth={1.3}
                            className="text-primary"
                        />

                        <div className="absolute -right-4 -top-4 flex h-12 w-12 rotate-12 items-center justify-center rounded-2xl bg-primary text-white shadow-lg">
                            <Search size={23} />
                        </div>

                        <div className="absolute -bottom-3 -left-4 flex h-11 w-11 -rotate-12 items-center justify-center rounded-xl bg-[#DCE7E8] text-primary-dark shadow-md">
                            <Sparkles size={22} />
                        </div>
                    </div>
                </div>

                {/* Error Content */}
                <div>
                    <p className="text-sm font-bold uppercase tracking-[0.2em] text-primary">
                        Error 404
                    </p>

                    <h1 className="mt-4 text-5xl font-extrabold tracking-tight text-text-primary sm:text-7xl">
                        Page Not
                        <span className="block text-primary">Found.</span>
                    </h1>

                    <p className="mx-auto mt-6 max-w-md text-sm leading-7 text-text-secondary sm:text-base">
                        Oops! It looks like this page has wandered off the
                        shelves. The page you're looking for doesn't exist
                        or may have been moved.
                    </p>
                </div>

                {/* Navigation Actions */}
                <div className="mt-9 flex flex-col items-center justify-center gap-3 sm:flex-row">

                    <Link
                        to="/"
                        className="btn-primary w-full justify-center sm:w-auto"
                    >
                        <Home size={18} />
                        Back to Home
                        <ArrowRight size={17} />
                    </Link>

                    <button
                        type="button"
                        onClick={() => navigate(-1)}
                        className="inline-flex w-full items-center justify-center gap-2 rounded-lg border border-border bg-white px-6 py-3 text-sm font-semibold text-text-primary transition hover:border-primary-light hover:bg-primary-light/20 sm:w-auto"
                    >
                        <ArrowLeft size={17} />
                        Go Back
                    </button>

                </div>

                {/* Additional Link */}
                <div className="mt-10 border-t border-border pt-7">
                    <p className="flex items-center justify-center gap-2 text-sm text-text-secondary">
                        <Compass size={16} className="text-primary" />
                        Looking for something to read?
                    </p>

                    <Link
                        to="/books"
                        className="mt-3 inline-flex items-center gap-2 text-sm font-bold text-primary transition hover:text-primary-dark"
                    >
                        Explore Our Book Collection
                        <ArrowRight
                            size={16}
                            className="transition group-hover:translate-x-1"
                        />
                    </Link>
                </div>

                {/* Branding */}
                <div className="mt-12 flex items-center justify-center gap-2 text-xs font-medium text-text-secondary">
                    <BookOpen size={15} className="text-primary" />
                    BookNest
                    <span>·</span>
                    Your next chapter starts here.
                </div>

            </div>
        </main>
    );
};

export default NotFoundPage;
