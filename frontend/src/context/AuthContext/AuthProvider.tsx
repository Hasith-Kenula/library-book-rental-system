import { useEffect, useState, type ReactNode } from "react"
import type { LoginInput, ProfileResponse, User } from "../../types/auth.types"
import api from "../../services/api"
import { loginUser } from "../../services/authService"
import AuthContext from "./AuthContext"

interface AuthProviderProp {
    children: ReactNode
}
const AuthProvider = ({ children }: AuthProviderProp) => {
    const [user, setUser] = useState<User | null>(null)
    const [isLoading, setIsLoading] = useState(true)

    //Check existing login when application starts
    useEffect(() => {
        const checkAuth = async () => {
            const token = localStorage.getItem("token")

            if (!token) {
                setIsLoading(false)
                return
            }

            try {
                const response = await api.get<ProfileResponse>("/auth/profile")
                setUser(response.data.data.user)

            } catch (error) {
                localStorage.removeItem("token")
                setUser(null)
            } finally {
                setIsLoading(false)
            }
        }

        checkAuth()

    }, [])

    const login = async (loginData: LoginInput) => {
        const response = await loginUser(loginData)
        const { user, token } = response.data

        localStorage.setItem("token", token)
        setUser(user)
    }

    const logout = async () => {
        localStorage.removeItem("token")
        setUser(null)
    }
    return (
        <AuthContext.Provider value={{
            user,
            isAuthenticated: user !== null,
            isLoading,
            login,
            logout
        }}>
            {children}
        </AuthContext.Provider>
    )
}

export default AuthProvider
