import { useContext } from "react";
import { AuthContext } from "@/context/authContext";
import { Navigate } from "react-router-dom";

export const ProtectedRoute = ({ children }: { children: React.ReactNode }) => {
  const context = useContext(AuthContext);

  if (!context?.accessToken) {
    return <Navigate to="/login" replace />;
  }

  return <>{children}</>;
};
