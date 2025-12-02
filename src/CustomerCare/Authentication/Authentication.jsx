import React from "react";
import { useSelector } from "react-redux";
import { Navigate } from "react-router-dom";

const Authentication = ({ children }) => {
  const isAuth = useSelector((state) => state.AuthReducer.customerCareIsAuth);
  if (isAuth) {
    return children;
  }
  return <Navigate to="/customer-care/login" />;
};

export default Authentication;
