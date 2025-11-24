import React, { useEffect } from "react";
import { useAppSelector, type AppDispatch } from "../../redux/store/store";
import { Breadcrumb, Steps, Spin } from "antd";
import { Link, useNavigate } from "react-router-dom";
import { IoHomeOutline } from "react-icons/io5";
import dayjs from "dayjs";
import { FaCar, FaRegMoneyBillAlt } from "react-icons/fa";
import { TbBrandBooking } from "react-icons/tb";
import { IoIosSearch } from "react-icons/io";

import {
  createBookingPayment,
  resetPayment,
} from "../../redux/features/payment/paymentSilce";
import type { BookingInfo } from "../../redux/features/booking/bookingSlice";
import { useDispatch } from "react-redux";
import { toast } from "react-toastify";

const formatter = new Intl.NumberFormat("vi-VN", {
  style: "currency",
  currency: "VND",
  minimumFractionDigits: 0,
});

const PaymentPage: React.FC = () => {
  const bookingInfo = useAppSelector(
    (state) => state.bookingReducer.bookingInfo
  );
  const { token, user } = useAppSelector((state) => state.authUserReducer);
  const { loading, payUrl, error } = useAppSelector(
    (state) => state.paymentReducer
  );
  const dispatch = useDispatch<AppDispatch>();
  const navigate = useNavigate();

  useEffect(() => {
    if (!bookingInfo) {
      toast("Chưa có thông tin đặt xe. Quay lại chọn xe.");
      navigate("/tim-xe");
      return;
    }
    if (!token) {
      toast("Vui lòng đăng nhập trước khi thanh toán.");
      navigate("/sign-in");
      return;
    }
    if (!user) {
      toast("Vui lòng cập nhật thông tin cá nhân trước khi thanh toán.");
      navigate("/profile");
      return;
    }
  }, [bookingInfo, token, user, navigate]);

  // Handle redirect to MoMo
  useEffect(() => {
    if (payUrl) {
      window.location.href = payUrl; // redirect user to MoMo payment page
      dispatch(resetPayment());
    }
  }, [payUrl, dispatch]);

  const handlePayment = () => {
    if (!bookingInfo || !user?.id) return;

    const bookingDataWithUser: BookingInfo & { user_id: string } = {
      ...bookingInfo,
      user_id: user.id, // backend nhận user_id
    };

    dispatch(createBookingPayment(bookingDataWithUser));
  };

  if (!bookingInfo)
    return (
      <h2 className="text-center mt-10">
        Không có thông tin đặt xe. Vui lòng quay lại chọn xe.
      </h2>
    );

  const totalAll =
    bookingInfo.totalWithVat + bookingInfo.deposit + bookingInfo.giuCho;

  return (
    <main className="container mx-auto p-4 max-w-6xl">
      {/* Breadcrumb */}
      <div className="bg-gray-200 text-black p-4 rounded-md mb-6">
        <Breadcrumb
          items={[
            {
              title: (
                <Link to="/">
                  <IoHomeOutline />
                </Link>
              ),
            },
            { title: <Link to="/tim-xe">Tìm Xe</Link> },
            {
              title: (
                <Link to={`/chi-tiet-xe/${bookingInfo.carSlug}`}>
                  Chi Tiết Xe
                </Link>
              ),
            },
            { title: "Thanh Toán" },
          ]}
        />
      </div>

      <div className="p-5 mb-5">
        <Steps
          items={[
            {
              title: "Tìm Và Chọn Xe",
              status: "finish",
              icon: <IoIosSearch />,
            },
            {
              title: "Xác Nhận Booking",
              status: "finish",
              icon: <TbBrandBooking />,
            },
            {
              title: "Thanh Toán Giữ Chỗ",
              status: "process",
              icon: <FaRegMoneyBillAlt />,
            },
            { title: "Nhận Xe", status: "wait", icon: <FaCar /> },
          ]}
        />
      </div>

      <div className="flex flex-col md:flex-row gap-8">
        {/* LEFT */}
        <div className="md:w-3/5 w-full space-y-6">
          {/* Car Info */}
          <div className="bg-white p-4 rounded-lg shadow">
            <h2 className="text-xl font-semibold mb-2">Thông Tin Xe</h2>
            <div className="flex gap-4">
              <img
                src={`http://localhost:3000${bookingInfo.thumbnail}`}
                alt="Car"
                className="w-40 h-28 object-cover rounded-lg"
              />
              <div>
                <p className="text-lg font-semibold">{bookingInfo.carName}</p>
                <p className="text-gray-600">
                  Giá thuê:{" "}
                  {formatter
                    .format(bookingInfo.pricePerDay)
                    .replace("VND", "đ")}{" "}
                  / ngày
                </p>
                <p className="text-gray-600">Mã xe: {bookingInfo.carId}</p>
              </div>
            </div>
          </div>

          {/* Pickup */}
          <div className="bg-white p-4 rounded-lg shadow space-y-2">
            <h2 className="text-xl font-semibold mb-2">Lịch Trình</h2>
            <div className="flex justify-between border-b pb-2">
              <p>Ngày nhận xe:</p>
              <p className="font-semibold">
                {dayjs(
                  `${bookingInfo.pickupTime} ${bookingInfo.pickupDate}`
                ).format("HH:mm DD/MM/YYYY")}
              </p>
            </div>
            <div className="flex justify-between border-b pb-2">
              <p>Ngày trả xe:</p>
              <p className="font-semibold">
                {dayjs(
                  `${bookingInfo.returnTime} ${bookingInfo.returnDate}`
                ).format("HH:mm DD/MM/YYYY")}
              </p>
            </div>
            <div className="flex justify-between">
              <p>Số ngày thuê:</p>
              <p className="font-semibold">{bookingInfo.days} ngày</p>
            </div>
          </div>

          {/* Address */}
          <div className="bg-white p-4 rounded-lg shadow">
            <h2 className="text-xl font-semibold mb-2">Địa Chỉ Nhận Xe</h2>
            <p className="text-gray-700">{bookingInfo.address}</p>
          </div>
        </div>

        {/* RIGHT */}
        <div className="md:w-2/5 w-full bg-white rounded-lg shadow p-4 space-y-4">
          <h2 className="text-xl font-semibold">Chi Phí</h2>
          <div className="flex justify-between text-gray-700">
            <p>Phí Thuê Xe:</p>
            <p>{bookingInfo.total.toLocaleString()} đ</p>
          </div>
          <div className="flex justify-between text-gray-700">
            <p>VAT (10%):</p>
            <p>{bookingInfo.vat.toLocaleString()} đ</p>
          </div>
          <div className="flex justify-between text-gray-700">
            <p>Tổng Tiền Thuê:</p>
            <p className="text-red-500 font-semibold">
              {bookingInfo.totalWithVat.toLocaleString()} đ
            </p>
          </div>
          <hr />
          <div className="flex justify-between text-gray-700">
            {" "}
            <p>Tiền Giữ Chỗ:</p> <p>{bookingInfo.giuCho.toLocaleString()} đ</p>{" "}
          </div>{" "}
          <p className="text-xs text-gray-500 -mt-2">
            {" "}
            Tiền giữ chỗ không phải phụ phí và sẽ được hoàn lại sau chuyến đi.
            Lưu ý: Tham khảo chính sách hoàn giữ chỗ khi huỷ chuyến.{" "}
          </p>{" "}
          <div className="flex justify-between text-gray-700">
            {" "}
            <p>Tổng Tiền Thanh Toán:</p>{" "}
            <p className="text-red-500 font-semibold">
              {" "}
              {totalAll.toLocaleString()} đ{" "}
            </p>{" "}
          </div>{" "}
          <div className="flex justify-between text-gray-700 mt-2">
            {" "}
            <p>Phí Thuê:</p>{" "}
            <p className="text-xs">
              {" "}
              {bookingInfo.totalWithVat.toLocaleString()} đ{" "}
            </p>{" "}
          </div>{" "}
          <div className="flex justify-between text-gray-700 mt-2">
            {" "}
            <p>Tiền Thế Chấp:</p>{" "}
            <p className="text-xs">{bookingInfo.deposit.toLocaleString()} đ</p>{" "}
          </div>{" "}
          <p className="text-xs text-gray-500 -mt-2">
            {" "}
            Thanh toán khi nhận xe và kiểm tra xe, không nhận cọc xe máy.{" "}
          </p>{" "}
          <p className="text-xs text-gray-500 -mt-2">
            {" "}
            Lưu ý: Mức cọc sẽ cao hơn đối với bằng lái mới được cấp dưới 1 năm,
            liên hệ CSKH để biết thêm chi tiết.{" "}
          </p>{" "}
          <p className="text-xs text-gray-500 -mt-2">
            {" "}
            Sẽ Được Hoàn Trả Lại Sau Khi Nhận và Kiểm Tran xe{" "}
          </p>
          {/* Error & Loading */}
          {error && <p className="text-red-500">{error}</p>}
          {loading && <Spin tip="Đang tạo thanh toán..." />}
          <button
            onClick={handlePayment}
            disabled={loading}
            className="w-full bg-green-600 text-white py-3 rounded-lg hover:bg-green-700 transition font-semibold mt-4"
          >
            Thanh Toán Ngay
          </button>
        </div>
      </div>
    </main>
  );
};

export default PaymentPage;
