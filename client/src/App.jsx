import React, { useEffect, useState } from "react";
import { Navigate, Route, Routes } from "react-router-dom";
import SignUp from "./pages/SignUp";
import Login from "./pages/Login";
import { Toaster } from "react-hot-toast";
import { useDispatch, useSelector } from "react-redux";
import Home from "./pages/Home";
import Profile from "./pages/Profile";
import useGetCurrentUser from "./customHooks/getCurrentUser";
import getOtherUsers from "./customHooks/getOtherUsers";
import { io } from "socket.io-client";
import { setOnlineUsers } from "./redux/userSlice";
import EmailVerification from "./utils/EmailVerification";
import ForgotPassword from "./utils/ForgotPassword";
import ResetPassword from "./utils/ResetPassword";

const App = () => {
  const { userData } = useSelector((state) => state.user);
  const dispatch = useDispatch();

  const [loading, setLoading] = useState(true);

  // 🔥 pass loading setter
  useGetCurrentUser(setLoading);
  getOtherUsers();

  const [socket, setSocket] = useState(null);

  useEffect(() => {
    if (userData) {
      const socketio = io("http://localhost:8000", {
        query: {
          userId: userData?.user._id,
        },
      });

      setSocket(socketio);

      socketio.on("getOnlineUsers", (users) => {
        dispatch(setOnlineUsers(users));
      });

      return () => socketio.close();
    }
  }, [userData]);

  // 🔥 WAIT until auth check finishes
  if (loading) {
    return (
      <div className="h-screen flex items-center justify-center text-white">
        Loading...
      </div>
    );
  }

  return (
    <>
      <Toaster />
      <Routes>
        {/* ✅ FIXED LOGIC */}
        <Route
          path="/"
          element={userData ? <Home /> : <Navigate to="/login" />}
        />

        <Route
          path="/login"
          element={!userData ? <Login /> : <Navigate to="/" />}
        />

        <Route
          path="/signup"
          element={!userData ? <SignUp /> : <Navigate to="/" />}
        />

        <Route
          path="/profile"
          element={userData ? <Profile /> : <Navigate to="/login" />}
        />

        <Route path="/verify-email" element={<EmailVerification />} />
        <Route path="/forgot-password" element={<ForgotPassword />} />
        <Route path="/reset-password/:token" element={<ResetPassword />} />
      </Routes>
    </>
  );
};

export default App;