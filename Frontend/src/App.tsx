import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import Login from "./pages/login";
import Home from "./pages/Home";
import BookingConfirmation from "./pages/BookingConfirmation";


export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Navigate to="/login" replace />} />
        <Route path="/login" element={<Login />} />
        <Route path="/home" element={<Home />} />
        <Route path="/confirmation" element={<BookingConfirmation />} />

      </Routes>
    </BrowserRouter>
  );
}