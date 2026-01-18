import type { ReactNode } from "react";
import { Navigate } from "react-router-dom";
import { isAuthenticated } from "../auth/auth";

const AuthRoute = ({ children }: { children: ReactNode }) => {
  return isAuthenticated() ? <Navigate to="/dashboard" /> : children;
};

export default AuthRoute;
