import React, { useState } from "react";
import { Modal, Calendar, TimePicker } from "antd";
import dayjs, { Dayjs } from "dayjs";
import type { BookingDataFromModal } from "../../pages/DetailCar";

interface BookingItem {
  id: string;
  start_date: string;
  end_date: string;
}

interface Props {
  open: boolean;
  onClose: () => void;
  pricePerDay: number;
  pickupDate: Dayjs;
  returnDate: Dayjs;
  bookings: BookingItem[];
  onConfirm: (data: BookingDataFromModal) => void;
}

const BookingTimeModal: React.FC<Props> = ({
  open,
  onClose,
  pricePerDay,
  pickupDate: initialPickup,
  returnDate: initialReturn,
  bookings,
  onConfirm,
}) => {
  const [pickupDate, setPickupDate] = useState<Dayjs>(initialPickup);
  const [returnDate, setReturnDate] = useState<Dayjs>(initialReturn);
  const [pickupTime, setPickupTime] = useState<Dayjs>(dayjs().add(1, "hour"));
  const [returnTime, setReturnTime] = useState<Dayjs>(dayjs());

  // ============= BLOCK DATE FUNCTION =============
  const isBookedDate = (current: Dayjs) => {
    if (!current) return false;

    return bookings.some((b) => {
      const start = dayjs(b.start_date).startOf("day");
      const end = dayjs(b.end_date).startOf("day");

      return (
        current.isSame(start, "day") ||
        current.isSame(end, "day") ||
        (current.isAfter(start, "day") && current.isBefore(end, "day"))
      );
    });
  };

  // ngày nhận xe: không cho chọn ngày quá khứ + ngày đã booked
  const disabledPickupDates = (date: Dayjs) => {
    return date.isBefore(dayjs().startOf("day")) || isBookedDate(date);
  };

  // ngày trả xe: không cho chọn ngày < ngày nhận + ngày booked
  const disabledReturnDates = (date: Dayjs) => {
    return (
      date.isBefore(pickupDate.startOf("day")) ||
      date.isBefore(dayjs().startOf("day")) ||
      isBookedDate(date)
    );
  };

  const today = dayjs().startOf("day");

  const isTodayBookedStart = bookings.some((b) =>
    today.isSame(dayjs(b.start_date).startOf("day"))
  );

  // ================== COUNT DAYS ==================
  const getDays = () => {
    const diff =
      returnDate.startOf("day").diff(pickupDate.startOf("day"), "day") + 1;
    return diff > 0 ? diff : 0;
  };

  const days = getDays();
  const total = days * pricePerDay;

  return (
    <Modal
      title="Chọn ngày & giờ nhận - trả xe"
      open={open}
      onCancel={onClose}
      okText="Xác nhận"
      width={900}
      onOk={() =>
        onConfirm({
          pickupDate: pickupDate.format("YYYY-MM-DD"),
          pickupTime: pickupTime.format("HH:mm"),
          returnDate: returnDate.format("YYYY-MM-DD"),
          returnTime: returnTime.format("HH:mm"),
          days,
          total,
          address: "",
          vat: 0,
          totalWithVat: 0,
          deposit: 0,
          giuCho: 0,
        })
      }
    >
      <div className="flex justify-center gap-6 mb-3">
        {/* Ngày đã thuê */}
        <div className="flex flex-col items-center">
          <h4 className="text-red-500 font-bold text-xl">22</h4>
          <h4 className="text-gray-700">Ngày Đã Thuê</h4>
        </div>

        {/* Ngày trống */}
        <div className="flex flex-col items-center">
          <h4 className="text-gray-500 font-bold text-xl">22</h4>
          <h4 className="text-gray-700">Ngày Trống</h4>
        </div>
      </div>

      <div className="flex gap-6">
        {/* PICKUP */}

        <div className="w-1/2 border p-2 rounded">
          <h3 className="font-semibold mb-2">Ngày nhận xe</h3>
          <Calendar
            fullscreen={false}
            value={pickupDate}
            disabledDate={disabledPickupDates}
            onSelect={(date) => {
              setPickupDate(date);
              if (returnDate.isBefore(date)) setReturnDate(date.add(1, "day"));
            }}
            fullCellRender={(date) => {
              const isBooked = isBookedDate(date);

              return (
                <div
                  className={`
                      ant-picker-cell-inner
                      ${
                        isBooked
                          ? "bg-red-100 text-red-600 font-bold rounded"
                          : ""
                      }
                    `}
                >
                  {date.date()}
                </div>
              );
            }}
          />
          <TimePicker
            value={pickupTime}
            onChange={setPickupTime}
            format="HH:mm"
            className="w-full mt-2"
          />
        </div>

        {/* RETURN */}
        <div className="w-1/2 border p-2 rounded">
          <h3 className="font-semibold mb-2">Ngày trả xe</h3>
          <Calendar
            fullscreen={false}
            value={returnDate}
            disabledDate={disabledReturnDates}
            onSelect={setReturnDate}
            fullCellRender={(date) => {
              const isBooked = isBookedDate(date);

              return (
                <div
                  className={`
                    ant-picker-cell-inner
                    ${
                      isBooked
                        ? "bg-red-100 text-red-600 font-bold rounded"
                        : ""
                    }
                  `}
                >
                  {date.date()}
                </div>
              );
            }}
          />
          <TimePicker
            value={returnTime}
            onChange={setReturnTime}
            format="HH:mm"
            className="w-full mt-2"
          />
        </div>
      </div>
      {isTodayBookedStart && (
        <div className="text-red-600 font-bold mb-3 mt-2">
          ⚠ Hôm nay ({today.format("DD-MM-YYYY")}) trùng với ngày bắt đầu thuê
          của một khách khác!
        </div>
      )}
      <div className="border text-cyan-400 p-2 rounded-lg mt-2  text-base">
        <p className="text-black">
          Ngày Nhận:{" "}
          <span className="text-red-500">
            {pickupTime.format("HH:mm")} {pickupDate.format("DD-MM-YYYY")}
          </span>
        </p>
        <p className="text-black">
          Ngày Trả:{" "}
          <span className="text-red-500">
            {returnTime.format("HH:mm")} {returnDate.format("DD-MM-YYYY")}
          </span>
        </p>
      </div>

      <div className="border p-2 rounded-lg mt-2 text-base font-bold">
        <p>Số ngày thuê: {days}</p>
        <p>Thành tiền: {total.toLocaleString()} VND</p>
      </div>
    </Modal>
  );
};

export default BookingTimeModal;
