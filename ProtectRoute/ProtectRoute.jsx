import React from "react";
import Login from "../src/Auth/login/Login";
import { useNavigate, Navigate } from "react-router-dom";

export default function ProtectRoute(props) {
  if (localStorage.getItem("token")) {
    return props.children;
  } else {
    return <Navigate to="/" />;
  }
}
