import React, { useState } from "react";
import dayjs from "dayjs";
import { Rate } from "antd";
import type { IBooking } from "../../redux/features/booking/bookingSlice";

interface BookingDetailModalProps {
  isOpen: boolean;
  onClose: () => void;
  booking: IBooking | null; // dữ liệu booking bạn trả về từ backend
  onSubmitRating: (car_id: string, rating: number, comment: string) => void;
}

const formatter = new Intl.NumberFormat("vi-VN", {
  style: "currency",
  currency: "VND",
  minimumFractionDigits: 0,
});

const BookingDetailModal: React.FC<BookingDetailModalProps> = ({
  isOpen,
  onClose,
  booking,
  onSubmitRating,
}) => {
  const [rating, setRating] = useState<number>(0);
  const [comment, setComment] = useState("");

  if (!isOpen || !booking) return null;

  const imgUrl = "http://localhost:3000/uploads/cars/";

  return (
    <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center px-2">
      <div className="bg-white rounded-xl shadow-lg w-full max-w-2xl p-6 relative animate-fadeIn">
        {/* Close button */}
        <button
          onClick={onClose}
          className="absolute top-3 right-3 text-gray-500 hover:text-black"
        >
          ✖
        </button>

        {/* Header */}
        <h2 className="text-2xl font-semibold mb-4">Chi tiết đặt xe</h2>

        {/* Car info */}
        <div className="flex gap-4">
          <img
            src={`${imgUrl}${booking.Car?.thumbnail}`}
            alt={booking.Car?.carName}
            className="w-40 h-28 object-cover rounded-lg shadow"
          />
          <div>
            <h3 className="text-xl font-semibold">{booking.Car?.carName}</h3>
            <p className="text-gray-500 italic">Mã xe: {booking.car_id}</p>

            <p className="mt-2 font-medium">
              Từ:{" "}
              <span className="text-blue-600">
                {dayjs(booking.start_date).format("HH:mm DD/MM/YYYY")}
              </span>
            </p>
            <p className="font-medium">
              Đến:{" "}
              <span className="text-blue-600">
                {dayjs(booking.end_date).format("HH:mm DD/MM/YYYY")}
              </span>
            </p>
          </div>
        </div>

        {/* Giá tiền */}
        <div className="mt-4 border-t pt-4">
          <h4 className="font-semibold mb-2">Thông tin thanh toán</h4>
          <p>
            Tổng tiền:{" "}
            <span className="font-bold text-red-600">
              {formatter.format(booking.total_amount).replace("VNĐ", "đ")}
            </span>
          </p>
          <p>
            Phí thuê:{" "}
            {formatter
              .format(booking.total_amount - booking.deposit - booking.giucho)
              .replace("VNĐ", "đ")}
          </p>
          <p>Cọc: {formatter.format(booking.deposit).replace("VNĐ", "đ")}</p>
          <p>Giữ chỗ: {formatter.format(booking.giucho).replace("VNĐ", "đ")}</p>
          <p>Địa chỉ: {booking.address}</p>
        </div>

        {/* ⭐ Rating */}
        <div className="mt-5 border-t pt-4">
          <h4 className="font-semibold mb-2">Đánh giá xe</h4>

          <Rate value={rating} onChange={(value) => setRating(value)} />

          <textarea
            className="w-full border rounded-lg p-3 mt-3 focus:ring focus:ring-blue-300"
            rows={3}
            placeholder="Nhận xét của bạn..."
            value={comment}
            onChange={(e) => setComment(e.target.value)}
          />

          <button
            onClick={() => onSubmitRating(booking.car_id, rating, comment)}
            className="mt-3 bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition"
          >
            Gửi đánh giá
          </button>
        </div>
      </div>
    </div>
  );
};

export default BookingDetailModal;
