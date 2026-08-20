import React from "react";
import { createBrowserRouter, RouterProvider } from "react-router-dom";
import Layout from "./Component/Layout/Layout";
import Home from "./Component/Home/Home";
import Login from "./Auth/login/Login";
import Register from "./Auth/Register/Register";
import Profile from "./Component/Profile/Profile";
import Notfound from "./Component/Notfound/Notfound";
import { AuthContextProvider } from "./Context/AuthContect";
import { CounterContextProvider } from "./Context/ConterContext";
import ProtectRoute from "../ProtectRoute/ProtectRoute";
import ProtectAuth from "../ProtectAuth/ProtectAuth";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { ReactQueryDevtools } from "@tanstack/react-query-devtools";
import PostDetails from "./Component/CommentCard/PostDetails/PostDetails";
import ChangePassword from "./Component/ChangePassword/ChangePassword";
import { ToastContainer } from "react-toastify";

let queryClient = new QueryClient();

export default function App() {
  let route = createBrowserRouter([
    {
      path: "/",
      element: <Layout />,
      children: [
        {
          index: true,
          element: (
            <ProtectAuth>
              <Login />
            </ProtectAuth>
          ),
        },
        {
          path: "login",
          element: (
            <ProtectAuth>
              <Login />
            </ProtectAuth>
          ),
        },
        {
          path: "home",
          element: (
            <ProtectRoute>
              <Home />
            </ProtectRoute>
          ),
        },
        {
          path: "register",
          element: (
            <ProtectAuth>
              <Register />
            </ProtectAuth>
          ),
        },
        {
          path: "profile",
          element: (
            <ProtectRoute>
              <Profile />
            </ProtectRoute>
          ),
        },
        {
          path: "postDetails/:id",
          element: (
            <ProtectRoute>
              <PostDetails />
            </ProtectRoute>
          ),
        },
        {
          path: "change-password",
          element: (
            <ProtectRoute>
              <ChangePassword />
            </ProtectRoute>
          ),
        },
        { path: "*", element: <Notfound /> },
      ],
    },
  ]);

  return (
    <QueryClientProvider client={queryClient}>
      <AuthContextProvider>
        <CounterContextProvider>
          <ToastContainer />
          <RouterProvider router={route} />
          <ReactQueryDevtools initialIsOpen={false} />
        </CounterContextProvider>
      </AuthContextProvider>
    </QueryClientProvider>
  );
}
