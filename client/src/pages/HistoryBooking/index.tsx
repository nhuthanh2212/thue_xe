import React, { useEffect, useState } from "react";

import { getBooking } from "../../redux/features/booking/bookingSlice";
import { useDispatch } from "react-redux";
import { useAppSelector, type AppDispatch } from "../../redux/store/store";
import dayjs from "dayjs";
import { Breadcrumb } from "antd";
import { IoHomeOutline } from "react-icons/io5";
import { Link } from "react-router-dom";
import { jwtDecode } from "jwt-decode";

const formatter = new Intl.NumberFormat("vi-VN", {
  style: "currency",
  currency: "VND",
  minimumFractionDigits: 0,
});

interface JwtPayload {
  user_id?: string;
  [key: string]: unknown;
}

const UserBookingsPage = () => {
  const dispatch = useDispatch<AppDispatch>();
  const token = useAppSelector((state) => state.authUserReducer.token);

  const { userBookings, loading } = useAppSelector(
    (state) => state.bookingReducer
  );

  const [user_id, setUserId] = useState<string | undefined>();
  useEffect(() => {
    if (token) {
      try {
        const decoded = jwtDecode<JwtPayload>(token);
        setUserId(decoded.user_id as string | undefined);
      } catch {
        console.error("Token không hợp lệ");
        setUserId(undefined);
      }
    }
  }, [token]);

  useEffect(() => {
    if (user_id) {
      dispatch(getBooking(user_id));
    }
  }, [user_id, dispatch]);

  if (loading) {
    return (
      <div className="flex justify-center items-center py-10 text-lg font-medium">
        Đang tải danh sách booking...
      </div>
    );
  }

  if (!userBookings || userBookings.length === 0) {
    return (
      <div className="max-w-4xl mx-auto mt-6 px-4">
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

              { title: "Lịch Sử Booking " },
            ]}
          />
        </div>
        <div className="text-center py-10 text-gray-600">
          Bạn chưa có đặt xe nào.
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto mt-6 px-4">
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

            { title: "Lịch Sử Booking " },
          ]}
        />
      </div>
      <h1 className="text-2xl font-semibold mb-4">Danh Sách Đặt Xe Của Bạn</h1>

      <div className="flex flex-col gap-4">
        {userBookings.map((b) => (
          <div
            key={b.id}
            className="border rounded-xl p-4 shadow-sm hover:shadow-md transition"
          >
            <div className="flex justify-between items-center">
              <p className="font-semibold text-lg">
                Từ: {dayjs(`${b.start_date}`).format("HH:mm DD/MM/YYYY")} → đến:{" "}
                {dayjs(`${b.end_date}`).format("HH:mm DD/MM/YYYY")}
              </p>

              <span
                className={`px-3 py-1 rounded-lg text-sm ${
                  b.status === 1
                    ? "bg-green-100 text-green-700"
                    : b.status === 0
                    ? "bg-yellow-100 text-yellow-700"
                    : "bg-red-100 text-red-700"
                }`}
              >
                {b.status === 1
                  ? "Đã xác nhận"
                  : b.status === 0
                  ? "Chờ duyệt"
                  : "Đã hủy"}
              </span>
            </div>

            <div className="mt-2 text-gray-700">
              <p>Địa chỉ: {b.address}</p>
              <p className="mt-1">
                Tổng tiền:{" "}
                <span className="font-semibold text-red-600">
                  {formatter.format(b.total_amount).replace("VNĐ", "đ")}
                </span>
              </p>
              <p>
                Phí Thuê:{" "}
                {formatter
                  .format(b.total_amount - b.deposit - b.giucho)
                  .replace("VNĐ", "đ")}
              </p>
              <span className="font-black">hoàn sau khi nhận xe</span>
              <p>Cọc: {formatter.format(b.deposit).replace("VNĐ", "đ")} </p>
              <p>Giữ chỗ: {formatter.format(b.giucho).replace("VNĐ", "đ")}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default UserBookingsPage;
