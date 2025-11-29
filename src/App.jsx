import React from "react";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import Home from "./pages/Home";
import UserDetails from "./pages/UserDetails";
import { ToastContainer } from "react-toastify";
export default function App() {
  return (
    <div>
      <ToastContainer
        position="top-center"
        autoClose={2000}
      />
      <BrowserRouter>
        <Routes>
          <Route
            path="/"
            element={<Home />}
          />
          <Route
            path="/users/:id"
            element={<UserDetails />}
          />
        </Routes>
      </BrowserRouter>
    </div>
  );
}
