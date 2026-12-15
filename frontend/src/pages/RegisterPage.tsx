
import { useState, type FormEvent } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
    BookOpen,
    Eye,
    EyeOff,
    Loader2,
    Mail,
    ArrowLeft,
} from "lucide-react";

import {
    registerUser,
    verifyEmailOTP,
    resendVerificationOTP,
} from "../services/authService";
import AxiosErrorString from "../utils/AxiosError";

const RegisterPage = () => {
    const navigate = useNavigate();

    const [step, setStep] = useState<"register" | "verify">("register");

    const [name, setName] = useState("");
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [confirmPassword, setConfirmPassword] = useState("");
    const [otp, setOtp] = useState("");

    const [showPassword, setShowPassword] = useState(false);
    const [showConfirmPassword, setShowConfirmPassword] = useState(false);

    const [error, setError] = useState<string | null>(null);
    const [success, setSuccess] = useState<string | null>(null);

    const [isSubmitting, setIsSubmitting] = useState(false);
    const [isResending, setIsResending] = useState(false);

    // Register account and send OTP
    const handleRegister = async (
        event: FormEvent<HTMLFormElement>
    ) => {
        event.preventDefault();

        setError(null);
        setSuccess(null);

        if (!name.trim() || !email.trim() || !password || !confirmPassword) {
            setError("Please fill in all fields");
            return;
        }

        if (password.length < 6) {
            setError("Password must contain at least 6 characters");
            return;
        }

        if (password !== confirmPassword) {
            setError("Passwords do not match");
            return;
        }

        try {
            setIsSubmitting(true);

            const normalizedEmail = email.trim().toLowerCase();

            const response = await registerUser({
                name: name.trim(),
                email: normalizedEmail,
                password,
            });

            setEmail(normalizedEmail);
            setStep("verify");

            setSuccess(
                response.message || "Verification code sent to your email"
            );
        } catch (error) {
            setError(
                AxiosErrorString(error, "Unable to complete your registration. Please try again.")
            )
        } finally {
            setIsSubmitting(false);
        }
    };

    // Verify email using OTP
    const handleVerify = async (
        event: FormEvent<HTMLFormElement>
    ) => {
        event.preventDefault();

        setError(null);
        setSuccess(null);

        if (!otp.trim()) {
            setError("Please enter the verification code");
            return;
        }

        try {
            setIsSubmitting(true);

            const response = await verifyEmailOTP({
                email,
                otp: otp.trim(),
            });

            setSuccess(
                response.message || "Email verified successfully"
            );

            navigate("/login", {
                state: { email },
            });
        } catch (error) {
            setError(
                AxiosErrorString(error, "Verification failed. Please try again.")

            )
        } finally {
            setIsSubmitting(false);
        }
    };

    // Resend verification OTP
    const handleResendOTP = async () => {
        setError(null);
        setSuccess(null);

        try {
            setIsResending(true);

            const response = await resendVerificationOTP({
                email,
            });

            setOtp("");

            setSuccess(
                response.message ||
                "A new verification code has been sent to your email."
            );
        } catch (error) {

            setError(
                AxiosErrorString(error, "Failed to resend OTP. Please try again.")
            )


        } finally {
            setIsResending(false);
        }
    };

    return (
        <div className="min-h-[80vh] flex items-center justify-center px-4 py-12">
            <div className="w-full max-w-md">

                {/* Header */}
                <div className="text-center">
                    <div className="inline-flex items-center justify-center w-14 h-14 rounded-2xl bg-primary text-white mb-4">
                        {step === "register" ? (
                            <BookOpen size={28} />
                        ) : (
                            <Mail size={28} />
                        )}
                    </div>

                    <h1 className="text-3xl font-bold text-text-primary">
                        {step === "register"
                            ? "Create Account"
                            : "Verify Your Email"}
                    </h1>

                    <p className="text-text-secondary mt-2">
                        {step === "register"
                            ? "Create an account to start renting books."
                            : "Enter the verification code sent to your email."}
                    </p>
                </div>

                <div className="card p-6 sm:p-8 mt-6">

                    {/* Error Message */}
                    {error && (
                        <div
                            role="alert"
                            className="rounded-lg bg-red-50 border border-red-200 px-4 py-3 text-sm text-red-700 mb-5"
                        >
                            {error}
                        </div>
                    )}

                    {/* Success Message */}
                    {success && (
                        <div
                            role="status"
                            className="rounded-lg bg-green-50 border border-green-200 px-4 py-3 text-sm text-green-700 mb-5"
                        >
                            {success}
                        </div>
                    )}

                    {/* Registration Form */}
                    {step === "register" && (
                        <form
                            onSubmit={handleRegister}
                            className="space-y-5"
                        >
                            <div>
                                <label
                                    htmlFor="name"
                                    className="block text-sm font-medium text-text-primary mb-2"
                                >
                                    Full Name
                                </label>

                                <input
                                    type="text"
                                    id="name"
                                    autoComplete="name"
                                    placeholder="Enter your full name"
                                    value={name}
                                    onChange={(e) => setName(e.target.value)}
                                    className="input-field"
                                    required
                                />
                            </div>

                            <div>
                                <label
                                    htmlFor="email"
                                    className="block text-sm font-medium text-text-primary mb-2"
                                >
                                    Email Address
                                </label>

                                <input
                                    type="email"
                                    id="email"
                                    autoComplete="email"
                                    placeholder="Enter your email"
                                    value={email}
                                    onChange={(e) => setEmail(e.target.value)}
                                    className="input-field"
                                    required
                                />
                            </div>

                            <div>
                                <label
                                    htmlFor="password"
                                    className="block text-sm font-medium text-text-primary mb-2"
                                >
                                    Password
                                </label>

                                <div className="relative">
                                    <input
                                        type={showPassword ? "text" : "password"}
                                        id="password"
                                        autoComplete="new-password"
                                        placeholder="Create a password"
                                        value={password}
                                        onChange={(e) => setPassword(e.target.value)}
                                        className="input-field pr-12"
                                        required
                                    />

                                    <button
                                        type="button"
                                        onClick={() => setShowPassword(!showPassword)}
                                        className="absolute right-3 top-1/2 -translate-y-1/2 text-text-secondary hover:text-text-primary"
                                        aria-label={
                                            showPassword
                                                ? "Hide password"
                                                : "Show password"
                                        }
                                    >
                                        {showPassword ? (
                                            <EyeOff size={19} />
                                        ) : (
                                            <Eye size={19} />
                                        )}
                                    </button>
                                </div>
                            </div>

                            <div>
                                <label
                                    htmlFor="confirmPassword"
                                    className="block text-sm font-medium text-text-primary mb-2"
                                >
                                    Confirm Password
                                </label>

                                <div className="relative">
                                    <input
                                        type={
                                            showConfirmPassword
                                                ? "text"
                                                : "password"
                                        }
                                        id="confirmPassword"
                                        autoComplete="new-password"
                                        placeholder="Confirm your password"
                                        value={confirmPassword}
                                        onChange={(e) =>
                                            setConfirmPassword(e.target.value)
                                        }
                                        className="input-field pr-12"
                                        required
                                    />

                                    <button
                                        type="button"
                                        onClick={() =>
                                            setShowConfirmPassword(
                                                !showConfirmPassword
                                            )
                                        }
                                        className="absolute right-3 top-1/2 -translate-y-1/2 text-text-secondary hover:text-text-primary"
                                        aria-label={
                                            showConfirmPassword
                                                ? "Hide password"
                                                : "Show password"
                                        }
                                    >
                                        {showConfirmPassword ? (
                                            <EyeOff size={19} />
                                        ) : (
                                            <Eye size={19} />
                                        )}
                                    </button>
                                </div>
                            </div>

                            <button
                                type="submit"
                                disabled={isSubmitting}
                                className="btn-primary w-full flex items-center justify-center gap-2 disabled:opacity-60 disabled:cursor-not-allowed"
                            >
                                {isSubmitting ? (
                                    <>
                                        <Loader2
                                            size={18}
                                            className="animate-spin"
                                        />
                                        Creating Account...
                                    </>
                                ) : (
                                    "Create Account"
                                )}
                            </button>
                        </form>
                    )}

                    {/* OTP Verification Form */}
                    {step === "verify" && (
                        <form
                            onSubmit={handleVerify}
                            className="space-y-5"
                        >
                            <div className="text-center mb-6">
                                <div className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-primary-light text-primary mb-3">
                                    <Mail size={23} />
                                </div>

                                <p className="text-sm text-text-secondary">
                                    We sent a verification code to
                                </p>

                                <p className="font-semibold text-text-primary mt-1 break-all">
                                    {email}
                                </p>
                            </div>

                            <div>
                                <label
                                    htmlFor="otp"
                                    className="block text-sm font-medium text-text-primary mb-2"
                                >
                                    Verification Code
                                </label>

                                <input
                                    type="text"
                                    id="otp"
                                    inputMode="numeric"
                                    autoComplete="one-time-code"
                                    placeholder="Enter your OTP"
                                    value={otp}
                                    onChange={(e) =>
                                        setOtp(
                                            e.target.value
                                                .replace(/\D/g, "")
                                                .slice(0, 6)
                                        )
                                    }
                                    className="input-field text-center tracking-[0.5em] text-lg font-semibold"
                                    maxLength={6}
                                    required
                                />

                                <p className="text-xs text-text-secondary mt-2">
                                    The verification code expires in 5 minutes.
                                </p>
                            </div>

                            {/* Resend OTP */}
                            <button
                                type="button"
                                onClick={handleResendOTP}
                                disabled={isResending || isSubmitting}
                                className="w-full text-sm font-semibold text-primary hover:underline disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
                            >
                                {isResending ? (
                                    <>
                                        <Loader2
                                            size={16}
                                            className="animate-spin"
                                        />
                                        Sending...
                                    </>
                                ) : (
                                    "Didn't receive the code? Resend OTP"
                                )}
                            </button>

                            <button
                                type="submit"
                                disabled={isSubmitting || isResending}
                                className="btn-primary w-full flex items-center justify-center gap-2 disabled:opacity-60 disabled:cursor-not-allowed"
                            >
                                {isSubmitting ? (
                                    <>
                                        <Loader2
                                            size={18}
                                            className="animate-spin"
                                        />
                                        Verifying...
                                    </>
                                ) : (
                                    "Verify Email"
                                )}
                            </button>

                            <button
                                type="button"
                                disabled={isSubmitting || isResending}
                                onClick={() => {
                                    setStep("register");
                                    setOtp("");
                                    setError(null);
                                    setSuccess(null);
                                }}
                                className="w-full flex items-center justify-center gap-2 text-sm text-text-secondary hover:text-primary disabled:opacity-50"
                            >
                                <ArrowLeft size={16} />
                                Back to Registration
                            </button>
                        </form>
                    )}

                    {/* Login Link */}
                    {step === "register" && (
                        <div className="mt-6 text-center text-sm text-text-secondary">
                            Already have an account?{" "}
                            <Link
                                to="/login"
                                className="font-semibold text-primary hover:underline"
                            >
                                Sign In
                            </Link>
                        </div>
                    )}
                </div>

                <p className="text-center text-xs text-text-secondary mt-6">
                    Your email must be verified before you can sign in.
                </p>
            </div>
        </div>
    );
};

export default RegisterPage;
