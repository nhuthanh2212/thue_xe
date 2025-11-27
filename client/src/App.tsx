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
import NhanXePage from "./pages/ReceiveTheCar";
import AdminPage from "./pages/Dashboar";
import AdminRoute from "./route/AdminRoute";
import ManagerUser from "./pages/ManagerUser";
import ManagerBanner from "./pages/ManagerBanner";
import ManagerCate from "./pages/ManagerCate";
import ManagerBrand from "./pages/ManagerBrand";
import ManagerCar from "./pages/ManagerCar";

function App() {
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
          <Route path="/nhan-xe" element={<NhanXePage />} />
        </Route>

        {/* layout rỗng cho auth pages */}
        <Route element={<Outlet />}>
          <Route
            path="/admin"
            element={
              <AdminRoute>
                <AdminPage />
              </AdminRoute>
            }
          />
          <Route
            path="/admin/nguoi-dung"
            element={
              <AdminRoute>
                <ManagerUser />
              </AdminRoute>
            }
          />
          <Route
            path="/admin/banner"
            element={
              <AdminRoute>
                <ManagerBanner />
              </AdminRoute>
            }
          />
          <Route
            path="/admin/danh-muc"
            element={
              <AdminRoute>
                <ManagerCate />
              </AdminRoute>
            }
          />
          <Route
            path="/admin/hang-xe"
            element={
              <AdminRoute>
                <ManagerBrand />
              </AdminRoute>
            }
          />
          <Route
            path="/admin/xe"
            element={
              <AdminRoute>
                <ManagerCar />
              </AdminRoute>
            }
          />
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
