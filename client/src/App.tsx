import "./index.css";
import { BrowserRouter, Outlet, Route, Routes } from "react-router-dom";
import { ToastContainer } from "react-toastify";
import HeaderBar from "./component/HeaderComponent";

import HomePage from "./pages/HomePage";
import AppFooter from "./component/AppFooter";
import SearchCar from "./pages/SearchCar";
import LoginPage from "./pages/LoginPage";
import Register from "./pages/RegisterPage";
import ForgotPasswordPage from "./pages/ForgotPasswordPage";
import VerifyEmail from "./pages/VerifyEmailPage";
import DetailCar from "./pages/DetailCar";
import PaymentPage from "./pages/PaymentPage";
import Information from "./pages/Information";
import HistoryBooking from "./pages/HistoryBooking";

import { useDispatch } from "react-redux";
import type { AppDispatch } from "./redux/store/store";
import { useEffect } from "react";
import { getProfile } from "./redux/features/user/userSlice";

function App() {
  const dispatch = useDispatch<AppDispatch>();
  useEffect(() => {
    dispatch(getProfile());
  }, [dispatch]);
  return (
    <BrowserRouter>
      <ToastContainer />

      <Routes>
        <Route
          element={
            <>
              <HeaderBar />
              <Outlet />
              <AppFooter />
            </>
          }
        >
          <Route path="/" element={<HomePage />} />
          <Route path="/tim-xe" element={<SearchCar />} />
          <Route path="/thanh-toan" element={<PaymentPage />} />
          <Route path="/chi-tiet-xe/:slug" element={<DetailCar />} />
          <Route path="/profile" element={<Information />} />
          <Route path="/booking-history" element={<HistoryBooking />} />
        </Route>

        {/* layout rỗng cho auth pages */}
        <Route element={<Outlet />}>
          <Route path="/sign-in" element={<LoginPage />} />
          <Route path="/sign-up" element={<Register />} />
          <Route path="/forgot-password" element={<ForgotPasswordPage />} />
          <Route path="/verify-email" element={<VerifyEmail />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default App;
