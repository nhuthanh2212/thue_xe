import React, { useEffect, useState } from "react";

import {
  getBooking,
  resetRatingState,
  submitRating,
  type IBooking,
} from "../../redux/features/booking/bookingSlice";
import { useDispatch } from "react-redux";
import { useAppSelector, type AppDispatch } from "../../redux/store/store";
import dayjs from "dayjs";
import { Breadcrumb } from "antd";
import { IoHomeOutline } from "react-icons/io5";
import { Link } from "react-router-dom";
import { jwtDecode } from "jwt-decode";
import BookingDetailModal from "../../component/ModalDetailHistoryBooking";
import { toast } from "react-toastify";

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

  const [selectedBooking, setSelectedBooking] = useState<IBooking | null>(null);
  const [openModal, setOpenModal] = useState(false);

  const handleSubmitRating = (
    car_id: string,
    rating: number,
    comment: string
  ) => {
    if (!user_id) return;

    dispatch(
      submitRating({
        user_id: user_id,
        car_id,
        rating,
        comment,
      })
    )
      .unwrap()
      .then(() => {
        toast.success("Đã gửi đánh giá!");
        setOpenModal(false);
        dispatch(resetRatingState());
      })
      .catch((err) => {
        toast.error(err);
      });
  };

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

      <div className="flex flex-col gap-6">
        {userBookings.map((b) => (
          <div
            key={b.id}
            className="bg-white border border-gray-200 rounded-2xl p-5 shadow-sm hover:shadow-md transition-all duration-300"
          >
            {/* Header */}
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
              <p className="font-semibold text-lg text-gray-800">
                <span className="text-blue-600">Từ:</span>{" "}
                {dayjs(b.start_date).format("HH:mm DD/MM/YYYY")}
                {"  "}→{"  "}
                <span className="text-red-600">Đến:</span>{" "}
                {dayjs(b.end_date).format("HH:mm DD/MM/YYYY")}
              </p>

              <span
                className={`px-3 py-1 rounded-full text-sm font-medium w-fit
            ${
              b.status === 1
                ? "bg-green-100 text-green-700"
                : b.status === 0
                ? "bg-yellow-100 text-yellow-700"
                : "bg-red-100 text-red-700"
            }
          `}
              >
                {b.status === 1
                  ? "Đã xác nhận"
                  : b.status === 0
                  ? "Chờ duyệt"
                  : "Đã hủy"}
              </span>
            </div>

            {/* Info */}
            <div className="mt-4 text-gray-700 space-y-1">
              <p>
                <span className="font-medium">Địa chỉ:</span> {b.address}
              </p>

              <p>
                <span className="font-medium">Tổng tiền:</span>{" "}
                <span className="font-bold text-red-600">
                  {formatter.format(b.total_amount).replace("VNĐ", "đ")}
                </span>
              </p>

              <p>
                <span className="font-medium">Phí thuê:</span>{" "}
                {formatter
                  .format(b.total_amount - b.deposit - b.giucho)
                  .replace("VNĐ", "đ")}
                {"  "}
                <span className="text-xs text-gray-500">(đã bao gồm thuế)</span>
              </p>

              <p>
                <span className="font-medium">Cọc:</span>{" "}
                {formatter.format(b.deposit).replace("VNĐ", "đ")}{" "}
                <span className="text-xs text-gray-500">
                  (Hoàn sau khi nhận xe)
                </span>
              </p>

              <p>
                <span className="font-medium">Giữ chỗ:</span>{" "}
                {formatter.format(b.giucho).replace("VNĐ", "đ")}{" "}
                <span className="text-xs text-gray-500">
                  (Hoàn sau khi nhận xe)
                </span>
              </p>
            </div>

            {/* Button */}
            <div className="mt-4">
              <button
                onClick={() => {
                  setSelectedBooking(b);
                  setOpenModal(true);
                }}
                className="w-full sm:w-auto bg-blue-500 text-white px-5 py-2 rounded-xl shadow hover:bg-blue-600 active:scale-95 transition"
              >
                Xem chi tiết
              </button>
            </div>
          </div>
        ))}
      </div>

      <BookingDetailModal
        isOpen={openModal}
        onClose={() => setOpenModal(false)}
        booking={selectedBooking}
        onSubmitRating={handleSubmitRating}
      />
    </div>
  );
};

export default UserBookingsPage;
