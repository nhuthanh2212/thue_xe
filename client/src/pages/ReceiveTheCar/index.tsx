import React, { useEffect, useState } from "react";
import { Link, useNavigate, useSearchParams } from "react-router-dom";
import { jwtDecode } from "jwt-decode";
import { useDispatch } from "react-redux";
import { useAppSelector, type AppDispatch } from "../../redux/store/store";
import {
  getNhanXeByUser,
  createBookingAfterPayment,
} from "../../redux/features/booking/bookingSlice";
import dayjs from "dayjs";
import { Breadcrumb, Steps } from "antd";
import { IoHomeOutline } from "react-icons/io5";
import { IoIosSearch } from "react-icons/io";
import { TbBrandBooking } from "react-icons/tb";
import { FaCar, FaRegMoneyBillAlt } from "react-icons/fa";

interface JwtPayload {
  user_id?: string;
  email: string;
}

const NhanXePage: React.FC = () => {
  const navigate = useNavigate();
  const dispatch = useDispatch<AppDispatch>();
  const token = useAppSelector((state) => state.authUserReducer.token);
  const { userBookings, loading } = useAppSelector(
    (state) => state.bookingReducer
  );

  const [user_id, setUserId] = useState<string>();
  const [status, setStatus] = useState<"success" | "fail" | "list" | null>(
    null
  );
  const [searchParams] = useSearchParams();

  // Lấy user_id từ token
  useEffect(() => {
    if (token) {
      try {
        const decoded = jwtDecode<JwtPayload>(token);
        if (decoded.user_id) setUserId(decoded.user_id);
      } catch {
        console.error("Token không hợp lệ");
      }
    }
  }, [token]);

  // Gọi API lấy danh sách xe chờ nhận
  useEffect(() => {
    if (user_id) dispatch(getNhanXeByUser(user_id));
  }, [user_id, dispatch]);

  // Xử lý MoMo redirect
  useEffect(() => {
    const resultCode = searchParams.get("resultCode");
    const orderId = searchParams.get("orderId");
    const extraData = searchParams.get("extraData");

    if (resultCode === "0" && orderId && extraData) {
      if (token) {
        const decoded = jwtDecode<JwtPayload>(token);
        const emailFromToken = decoded.email;
        dispatch(
          createBookingAfterPayment({
            orderId,
            extraData,
            email: emailFromToken,
          })
        );
        setStatus("success");
      }
    } else if (resultCode && resultCode !== "0") {
      setStatus("fail");
    } else {
      setStatus("list");
    }
  }, [searchParams, dispatch, token]);

  const latestBooking = userBookings[0];
  const imgUrl = "http://localhost:3000/uploads/cars/";

  if (loading)
    return (
      <div className="w-full h-[70vh] flex items-center justify-center text-xl font-medium text-gray-500">
        Đang tải dữ liệu...
      </div>
    );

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

            { title: "Chờ Nhận Xe" },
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
              status: "finish",
              icon: <FaRegMoneyBillAlt />,
            },
            { title: "Nhận Xe", status: "process", icon: <FaCar /> },
          ]}
        />
      </div>
      <div className="max-w-2xl mx-auto mt-10 p-6 rounded-3xl bg-white/90 shadow-2xl backdrop-blur-sm">
        {/* ================= SUCCESS ================= */}
        {status === "success" && latestBooking && (
          <div className="space-y-6">
            <div className="text-center">
              <div className="mx-auto w-24 h-24 rounded-full bg-gradient-to-br from-green-400 to-green-600 flex items-center justify-center shadow-lg">
                <span className="text-white text-5xl">✔</span>
              </div>
              <h2 className="mt-4 text-3xl font-bold text-green-700">
                Thanh toán thành công!
              </h2>
              <p className="text-gray-600 mt-1">
                Cảm ơn bạn đã sử dụng dịch vụ.
              </p>
            </div>

            {latestBooking.Car?.thumbnail && (
              <img
                src={`${imgUrl}${latestBooking.Car.thumbnail}`}
                alt={latestBooking.Car.carName}
                className="w-full h-56 object-cover rounded-2xl shadow-md"
              />
            )}

            <div className="space-y-2 text-gray-700 text-lg">
              <p>
                <b>Xe:</b> {latestBooking.Car?.carName || "-"}
              </p>
              <p>
                <b>Ngày đặt:</b>{" "}
                {dayjs(latestBooking.start_date).format("HH:mm DD/MM/YYYY")}
              </p>
              <p>
                <b>Ngày nhận:</b>{" "}
                {dayjs(latestBooking.end_date).format("HH:mm DD/MM/YYYY")}
              </p>
              <p>
                <b>Trạng thái:</b>{" "}
                <span className="text-green-600 font-semibold">
                  Đã thanh toán
                </span>
              </p>
              <p>
                <b>Mã đơn hàng MoMo:</b>{" "}
                <span className="font-mono">{searchParams.get("orderId")}</span>
              </p>
            </div>

            <button
              onClick={() => navigate("/booking-history")}
              className="w-full py-3 mt-4 bg-green-600 hover:bg-green-700 text-white rounded-xl text-lg font-medium transition-shadow shadow-md"
            >
              Xem lịch sử đặt xe
            </button>
          </div>
        )}

        {/* ================= FAIL ================= */}
        {status === "fail" && (
          <div className="text-center space-y-4">
            <div className="mx-auto w-24 h-24 rounded-full bg-red-600 flex items-center justify-center shadow-lg">
              <span className="text-white text-5xl">✖</span>
            </div>
            <h2 className="text-3xl font-bold text-red-600">
              Thanh toán thất bại!
            </h2>
            <p className="text-gray-600">Giao dịch không thành công.</p>
            <p className="text-gray-600">
              <b>Mã đơn hàng MoMo: </b> {searchParams.get("orderId")}
            </p>
            <button
              onClick={() => navigate("/")}
              className="w-full py-3 mt-2 bg-red-600 hover:bg-red-700 text-white rounded-xl text-lg font-medium shadow-md transition"
            >
              Quay lại trang chủ
            </button>
          </div>
        )}

        {/* ================= LIST ================= */}
        {status === "list" && (
          <div className="space-y-6">
            <h2 className="text-2xl font-bold text-blue-600 text-center">
              Danh sách xe chờ nhận
            </h2>

            {userBookings.length === 0 && (
              <p className="text-gray-600 text-center">
                Không có xe nào đang chờ nhận.
              </p>
            )}

            {userBookings.map((b) => (
              <div
                key={b.id}
                className="flex flex-col md:flex-row gap-4 p-4 bg-gray-50 rounded-2xl shadow-md border border-gray-200 items-center"
              >
                {b.Car?.thumbnail && (
                  <img
                    src={`${imgUrl}${b.Car.thumbnail}`}
                    alt={b.Car.carName}
                    className="w-full md:w-48 h-40 object-cover rounded-xl shadow-sm"
                  />
                )}
                <div className="flex-1 space-y-1 text-gray-700 text-lg">
                  <p>
                    <b>Xe:</b> {b.Car?.carName || "-"}
                  </p>
                  <p>
                    <b>Ngày nhận:</b>{" "}
                    {dayjs(b.start_date).format("HH:mm DD/MM/YYYY")}
                  </p>
                  <p>
                    <b>Ngày trả:</b>{" "}
                    {dayjs(b.end_date).format("HH:mm DD/MM/YYYY")}
                  </p>
                  <p>
                    <b>Trạng thái:</b>{" "}
                    <span className="text-blue-600 font-semibold">
                      Chờ nhận xe
                    </span>
                  </p>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </main>
  );
};

export default NhanXePage;
