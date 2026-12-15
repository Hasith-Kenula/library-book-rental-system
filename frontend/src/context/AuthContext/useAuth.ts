import { useContext } from "react";
import type { AuthContexType } from "../../types/auth.types";
import AuthContext from "./AuthContext";

const useAuth = (): AuthContexType => {
  const context = useContext(AuthContext);

  if (!context) {
    throw new Error("useAuth must be used within an AuthProvider");
  }
  return context;
};

export default useAuth;
