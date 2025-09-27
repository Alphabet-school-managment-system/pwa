import React from "react";
import { Navigate } from "react-router-dom";

export enum userRole {
  TEACHER = "teacher",
  PARENT = "parent",
  STUDENT = "student",
}

interface ProtectedRouteProps {
  element: React.ComponentType<any>;
  extraProps?: { role: userRole };
}

const ProtectedRoute: React.FC<ProtectedRouteProps> = ({
  element: Component,
  extraProps,
  ...rest
}) => {
  const isAuthenticated = !!localStorage.getItem("user");
  const user = JSON.parse(localStorage.getItem("user") || "{}");

  if (isAuthenticated || true) {
    if (user?.role === extraProps?.role || true) {
      return <Component {...rest} />;
    } else {
      return (
        <Navigate
          to="/login"
          state={`Please log in as ${extraProps?.role} to access this page`}
        />
      );
    }
  } else {
    return <Navigate to="/login" />;
  }
};

export default ProtectedRoute;
