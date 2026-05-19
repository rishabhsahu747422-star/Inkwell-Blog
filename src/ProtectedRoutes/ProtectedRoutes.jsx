import React, { useContext } from "react";
import { Navigate, Outlet } from "react-router";
import { Auth } from "../Context/AuthContext";

const ProtectedRoutes = () => {

  const { loginUsers } = useContext(Auth);

  return loginUsers ? (
    <Outlet />
  ) : (
    <Navigate to="/" />
  );
};

export default ProtectedRoutes;