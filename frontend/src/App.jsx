import { BrowserRouter, Routes, Route } from "react-router-dom";
import Login from "./pages/Login";
import Register from "./pages/Register";  
import AdminPage from "./pages/AdminPage";
import VendorPage from "./pages/VendorPage";
import VendorForgotPassword from "./pages/VendorForgotPassword";
import VendorOtpVerify from "./pages/VendorOtpVerify"; // <-- import it


export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/register" element={<Register />} />
        <Route path="/" element={<Login />} />
        <Route path="/admin" element={<AdminPage />} />
        <Route path="/vendor" element={<VendorPage />} />
        <Route path="/Vendor-forgot-password" element={<VendorForgotPassword />}/>
        <Route path="/vendor-otp-verify" element={<VendorOtpVerify />} /> {/* <-- add this */}
      </Routes>
    </BrowserRouter>
  );
}
