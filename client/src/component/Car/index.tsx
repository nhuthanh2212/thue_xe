import React from "react";
import { Users } from "lucide-react"; // hoặc icon khác
import { GiGearStick, GiOilDrum } from "react-icons/gi";
import { useNavigate } from "react-router-dom";

const formatter = new Intl.NumberFormat("vi-VN", {
  style: "currency",
  currency: "VND",
  minimumFractionDigits: 0,
});

interface IProps {
  slug: string;
  carName: string;
  carPrice: number;
  so_cho: number;
  loaixe: number;
  nhien_lieu: number;
  thumbnail: string;
}

const Car: React.FC<IProps> = ({
  slug,
  carName,
  carPrice,
  so_cho,
  loaixe,
  nhien_lieu,
  thumbnail,
}) => {
  // // Chuyển loaixe từ số sang icon/text ngắn
  // const typeCarIcon =
  //   loaixe === 1 ? "Số Sàn" : loaixe === 2 ? "Tự Động" : "Không Xác Định"; // hoặc dùng icon thư viện
  // const fuelIcon =
  //   nhien_lieu === 1
  //     ? "⛽"
  //     : nhien_lieu === 2
  //     ? "🔌"
  //     : nhien_lieu === 3
  //     ? GiOilDrum
  //     : "❓";

  const navigate = useNavigate();

  const handleDetail = () => {
    navigate(`/chi-tiet-xe/${slug}`);
  };

  return (
    <div
      onClick={handleDetail}
      className="bg-white p-4 rounded-xl shadow-md hover:shadow-2xl transition-shadow duration-300 flex flex-col items-center text-center w-full sm:w-64 md:w-60 lg:w-64 m-2"
    >
      <div className="w-full h-40 mb-4 bg-gray-200 rounded-lg overflow-hidden">
        <img
          className="w-full h-full object-cover"
          src={`http://localhost:3000${thumbnail}`}
          alt={carName}
        />
      </div>
      <h3 className="text-lg font-semibold text-gray-800 hover:text-blue-500 transition-colors cursor-pointer mb-2">
        {carName}
      </h3>
      <p className="text-gray-600 font-medium mb-3">
        {formatter.format(carPrice).replace("VNĐ", "đ")}
      </p>

      {/* Row icon info */}
      <div className="flex justify-between w-full text-gray-500 text-sm">
        <div className="flex items-center space-x-1">
          <Users className="w-4 h-4" />
          <span>{so_cho}</span>
        </div>
        <div className="flex items-center space-x-1">
          <GiGearStick className="w-4 h-4" />
          <span>{loaixe === 1 ? "Số Sàn" : "Tự Động"}</span>
        </div>
        <div className="flex items-center space-x-1">
          {nhien_lieu === 1 ? (
            <span>⛽</span>
          ) : nhien_lieu === 2 ? (
            <span>🔌</span>
          ) : (
            <GiOilDrum className="w-4 h-4" />
          )}
          <span>
            {nhien_lieu === 1
              ? "Xăng"
              : nhien_lieu === 2
              ? "Điện"
              : nhien_lieu === 3
              ? "Dầu"
              : ""}
          </span>
        </div>
      </div>
    </div>
  );
};

export default Car;
