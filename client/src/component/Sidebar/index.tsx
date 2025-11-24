import React, { useState, useEffect } from "react";
import { DatePicker, TimePicker, Button, Row, Col } from "antd";
import dayjs, { Dayjs } from "dayjs";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import { useDispatch } from "react-redux";
import { type AppDispatch } from "../../redux/store/store";
import {
  fetchCarsByDateTime,
  setPickupReturnDate,
} from "../../redux/features/car/carSlice";

const Sidebar: React.FC = () => {
  const navigate = useNavigate();
  const dispath = useDispatch<AppDispatch>();
  const now = dayjs();

  const [pickupDate, setPickupDate] = useState<Dayjs>(now);
  const [pickupTime, setPickupTime] = useState<Dayjs>(now.add(1, "hour"));
  const [returnDate, setReturnDate] = useState<Dayjs>(now.add(1, "day"));
  const [returnTime, setReturnTime] = useState<Dayjs>(now);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Disable past dates
  const disabledPickupDate = (current: Dayjs) =>
    current && current < now.startOf("day");
  const disabledReturnDate = (current: Dayjs) =>
    current && current < pickupDate.startOf("day");

  // Logic giờ nhận dùng disabledTime
  const disabledPickupTime = () => {
    if (!pickupDate.isSame(now, "day")) return {};
    const currentHour = now.add(1, "hour").hour();
    const currentMinute = now.add(1, "hour").minute();
    return {
      disabledHours: () =>
        Array.from({ length: 24 }, (_, i) => i).filter((h) => h < currentHour),
      disabledMinutes: (hour: number) =>
        hour === currentHour
          ? Array.from({ length: 60 }, (_, i) => i).filter(
              (m) => m < currentMinute
            )
          : [],
    };
  };

  const handleSearchCar = () => {
    const pickupDateTime = pickupDate
      .hour(pickupTime.hour())
      .minute(pickupTime.minute())
      .second(0)
      .millisecond(0);
    const returnDateTime = returnDate
      .hour(returnTime.hour())
      .minute(returnTime.minute())
      .second(0)
      .millisecond(0);

    if (returnDateTime.isBefore(pickupDateTime)) {
      toast.error("Ngay Tra Phai Sau Ngay Nhan");
      return;
    }

    dispath(
      setPickupReturnDate({
        pickup: pickupDateTime.toISOString(),
        returnDate: returnDateTime.toISOString(),
      })
    );

    dispath(fetchCarsByDateTime({ page: 1 }));

    navigate(`/tim-xe`);
  };

  return (
    <section
      className={`fixed top-0 left-0 w-full z-30 transition-all duration-300`}
      style={{
        padding: "10px 0",
        background: scrolled ? "rgba(255,255,255,1)" : "transparent",
        boxShadow: scrolled ? "0 4px 12px rgba(0,0,0,0.1)" : "none",
      }}
    >
      <div
        className={`mx-auto transition-all duration-300`}
        style={{
          width: "100%",
          maxWidth: 1200,
          marginTop: scrolled ? 0 : 100,
          background: "#fff",
          borderRadius: 8,
          padding: "16px 24px",
        }}
      >
        <Row
          gutter={[16, 16]}
          align="middle"
          justify="space-around"
          className="flex flex-wrap"
        >
          {/* Ngày nhận */}
          <Col xs={24} sm={12} md={4}>
            <label className="block text-gray-500">Ngày nhận</label>
            <DatePicker
              value={pickupDate}
              onChange={(date) => date && setPickupDate(date)}
              format="DD/MM/YYYY"
              style={{ width: "100%" }}
              size="large"
              disabledDate={disabledPickupDate}
            />
          </Col>

          {/* Giờ nhận */}
          <Col xs={24} sm={12} md={4}>
            <label className="block text-gray-500">Giờ nhận</label>
            <TimePicker
              value={pickupTime}
              onChange={(time) => time && setPickupTime(time)}
              format="HH:mm"
              style={{ width: "100%" }}
              size="large"
              disabledTime={disabledPickupTime}
            />
          </Col>

          {/* Ngày trả */}
          <Col xs={24} sm={12} md={4}>
            <label className="block text-gray-500">Ngày trả</label>
            <DatePicker
              value={returnDate}
              onChange={(date) => date && setReturnDate(date)}
              format="DD/MM/YYYY"
              style={{ width: "100%" }}
              size="large"
              disabledDate={disabledReturnDate}
            />
          </Col>

          {/* Giờ trả */}
          <Col xs={24} sm={12} md={4}>
            <label className="block text-gray-500">Giờ trả</label>
            <TimePicker
              value={returnTime}
              onChange={(time) => time && setReturnTime(time)}
              format="HH:mm"
              style={{ width: "100%" }}
              size="large"
              // Giờ trả không hạn chế
            />
          </Col>

          {/* Button tìm xe */}
          <Col
            xs={24}
            sm={24}
            md={4}
            className="flex justify-center md:justify-end"
          >
            <Button
              type="primary"
              size="large"
              className="w-full md:w-auto bg-emerald-500"
              onClick={handleSearchCar}
            >
              TÌM XE
            </Button>
          </Col>
        </Row>
      </div>
    </section>
  );
};

export default Sidebar;
