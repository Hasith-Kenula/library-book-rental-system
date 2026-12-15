import { Link, useLocation, useNavigate } from "react-router-dom"
import useAuth from "../context/AuthContext/useAuth"
import { useState, type FormEvent } from "react"
import { BookOpen, Eye, EyeOff, Loader2 } from "lucide-react"
import AxiosErrorString from "../utils/AxiosError"

const LoginPage = () => {
    const navigate = useNavigate()
    const location = useLocation()

    const registeredEmail = (
        location.state as { email?: string } | null
    )?.email

    const { login } = useAuth()

    const [email, setEmail] = useState(registeredEmail || "")
    const [password, setPassword] = useState("")
    const [showPassword, setShowPassword] = useState(false)
    const [error, setError] = useState<string | null>(null)
    const [isSubmitting, setIsSubmitting] = useState(false)

    const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
        event.preventDefault()
        setError(null)

        if (!email.trim() || !password) {
            setError("Please enter your email and password")
            return
        }
        try {
            setIsSubmitting(true)
            await login({
                email: email.trim().toLowerCase(),
                password
            })
            navigate("/", { replace: true, state: null })
        } catch (error) {
            setError(
                AxiosErrorString(error, "Login failed. Please try again")
            )
        } finally {
            setIsSubmitting(false)
        }
    }
    return (
        <div className="min-h-[80vh] flex items-center justify-center px-4 py-12">
            <div className="w-full max-w-md">
                <div className="text-center">
                    <div className="inline-flex items-center justify-center w-14 h-14 rounded-2xl bg-primary text-white mb-4">
                        <BookOpen size={28} />
                    </div>
                    <h1 className="text-3xl font-bold text-text-primary">Welcome Back</h1>
                    <p className="text-text-secondary mt-2">
                        Sign in to continue to your account.
                    </p>
                </div>
                <div className="card p-6 sm:p-8">
                    <form onSubmit={handleSubmit} className="space-y-5">
                        {error && (
                            <div
                                role="alert"
                                className=" rounded-lg bg-red-50 border border-red-200 px-4 py-3 text-sm text-red-700">
                                {error}
                            </div>
                        )}
                        <div>
                            <label htmlFor="email" className="block text-sm font-medium text-text-primary mb-2">
                                Email Address
                            </label>
                            <input type="email"
                                id="email"
                                autoComplete="email"
                                placeholder="Enter your email"
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                                className="input-field"
                                required />
                        </div>
                        <div>
                            <label htmlFor="password" className="block text-sm font-medium text-text-primary mb-2">
                                Password
                            </label>
                            <div className="relative">

                                <input type={showPassword ? "text" : "password"}
                                    id="password"
                                    autoComplete="current-password"
                                    placeholder="Enter your password"
                                    value={password}
                                    onChange={(e) => setPassword(e.target.value)}
                                    className="input-field pr-12"
                                    required />

                                <button type="button"
                                    onClick={() => setShowPassword(!showPassword)}
                                    className="absolute right-3 top-1/2 -translate-y-1/2 text-text-secondary hover:text-text-primary"
                                    aria-label={showPassword ? "Hide password" : "Show password"}>
                                    {showPassword ? (
                                        <EyeOff size={19} />
                                    ) : (<Eye size={19} />)}
                                </button>
                            </div>
                        </div>
                        <button type="submit"
                            disabled={isSubmitting}
                            className="btn-primary w-full flex items-center justify-center gap-2 disabled:opacity-60 disabled:cursor-not-allowed">
                            {isSubmitting ? (
                                <>
                                    <Loader2 size={18} className="animate-spin" />
                                    Signing in...
                                </>
                            ) : ("Sign In")}
                        </button>
                    </form>
                    <div className="mt-6 text-center text-sm text-text-secondary">
                        Don't have an account? {" "}
                        <Link to="/register"
                            className="font-semibold text-primary hover:underline">
                            Create an account
                        </Link>
                    </div>
                </div>
                <p className="text-center text-xs text-text-secondary mt-6">
                    Your account must be verified through email during registration
                </p>
            </div>
        </div>
    )
}

export default LoginPage

