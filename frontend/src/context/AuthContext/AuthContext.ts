import { createContext } from "react";
import type { AuthContexType } from "../../types/auth.types";

const AuthContext = createContext<AuthContexType | undefined>(undefined);

export default AuthContext;
