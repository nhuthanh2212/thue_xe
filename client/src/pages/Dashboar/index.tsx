import { useDispatch } from "react-redux";
import SidebarAdmin from "../../component/SidebarAdmin";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from "recharts";

import { useAppSelector, type AppDispatch } from "../../redux/store/store";
import { useEffect, useState } from "react";
import { countCar, fetchReport } from "../../redux/features/report/reportSilce";

const today = new Date();

const formatter = new Intl.NumberFormat("vi-VN", {
  style: "currency",
  currency: "VND",
  minimumFractionDigits: 0,
});

const AdminPage: React.FC = () => {
  const dispatch = useDispatch<AppDispatch>();
  const { data, loading, error } = useAppSelector(
    (state) => state.reportReducer
  );

  const { totalCar, totalUser, totalPayment } = useAppSelector(
    (state) => state.reportReducer
  );

  useEffect(() => {
    dispatch(countCar());
  }, []);

  const [type, setType] = useState<"day" | "month" | "year">("day");
  const [fromDate, setFromDate] = useState(today.toISOString().slice(0, 10));
  const [toDate, setToDate] = useState(today.toISOString().slice(0, 10));
  const [month, setMonth] = useState(today.getMonth() + 1);
  const [year, setYear] = useState(today.getFullYear());

  useEffect(() => {
    if (type === "day") {
      dispatch(fetchReport({ type, fromDate, toDate }));
    } else if (type === "month") {
      dispatch(fetchReport({ type, month, year }));
    } else {
      dispatch(fetchReport({ type, year }));
    }
  }, [dispatch, type, fromDate, toDate, month, year]);

  return (
    <div className="flex h-screen bg-gray-100">
      <SidebarAdmin />
      <main className="flex-1 overflow-y-auto p-6">
        {/* Stats */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-6">
          <div className="bg-white rounded-lg shadow p-6 flex flex-col items-center">
            <h2 className="font-semibold text-lg text-gray-700 mb-2">
              Tổng Số Xe
            </h2>
            <p className="text-3xl font-bold text-gray-900">{totalCar}</p>
          </div>
          <div className="bg-white rounded-lg shadow p-6 flex flex-col items-center">
            <h2 className="font-semibold text-lg text-gray-700 mb-2">
              Số Người Dùng
            </h2>
            <p className="text-3xl font-bold text-gray-900">{totalUser}</p>
          </div>
          <div className="bg-white rounded-lg shadow p-6 flex flex-col items-center">
            <h2 className="font-semibold text-lg text-gray-700 mb-2">
              Tổng Tiền Hôm Nay
            </h2>
            <p className="text-3xl font-bold text-green-600">
              {formatter.format(totalPayment || 0).replace("VNĐ", "đ")}
            </p>
          </div>
        </div>

        {/* Filter */}
        <div className="flex flex-col md:flex-row gap-4 mb-6 items-center">
          <h2 className="text-2xl text-black-500">Báo Cáo Thống Kê</h2>
          <select
            value={type}
            onChange={(e) =>
              setType(e.target.value as "day" | "month" | "year")
            }
            className="border rounded-lg p-2 focus:outline-none focus:ring-2 focus:ring-blue-400"
          >
            <option value="day">Theo ngày</option>
            <option value="month">Theo tháng</option>
            <option value="year">Theo năm</option>
          </select>

          {type === "day" && (
            <div className="flex gap-2">
              <input
                type="date"
                value={fromDate}
                max={toDate}
                onChange={(e) => setFromDate(e.target.value)}
                className="border rounded-lg p-2 focus:outline-none focus:ring-2 focus:ring-blue-400"
              />
              <input
                type="date"
                value={toDate}
                min={fromDate}
                onChange={(e) => setToDate(e.target.value)}
                className="border rounded-lg p-2 focus:outline-none focus:ring-2 focus:ring-blue-400"
              />
            </div>
          )}

          {type === "month" && (
            <div className="flex gap-2">
              <input
                type="number"
                value={month}
                min={1}
                max={12}
                onChange={(e) => setMonth(Number(e.target.value))}
                className="border rounded-lg p-2 focus:outline-none focus:ring-2 focus:ring-blue-400"
              />
              <input
                type="number"
                value={year}
                max={today.getFullYear()}
                onChange={(e) => setYear(Number(e.target.value))}
                className="border rounded-lg p-2 focus:outline-none focus:ring-2 focus:ring-blue-400"
              />
            </div>
          )}

          {type === "year" && (
            <input
              type="number"
              value={year}
              max={today.getFullYear()}
              onChange={(e) => setYear(Number(e.target.value))}
              className="border rounded-lg p-2 focus:outline-none focus:ring-2 focus:ring-blue-400"
            />
          )}
        </div>

        {/* BarChart */}
        <div className="w-full h-[400px] bg-white shadow rounded-lg p-10 min-h-[400px]">
          {loading ? (
            <p className="text-gray-500">Đang tải...</p>
          ) : error ? (
            <p className="text-red-500">{error}</p>
          ) : data.length === 0 ? (
            <p className="text-gray-500">Không có dữ liệu</p>
          ) : (
            <ResponsiveContainer width="100%" height="100%">
              <BarChart
                data={data}
                margin={{ top: 20, right: 40, left: 20, bottom: 20 }}
              >
                <XAxis
                  dataKey={
                    type === "day" ? "day" : type === "month" ? "month" : "year"
                  }
                  stroke="#4B5563"
                />
                <YAxis
                  tickFormatter={(value) => {
                    return `${value / 1000000} ${" "} tr`;
                  }}
                  stroke="#4B5563"
                />
                <Tooltip
                  contentStyle={{
                    padding: "10px",
                    borderRadius: "8px",
                    fontSize: "14px",
                  }}
                  formatter={(value: number) =>
                    new Intl.NumberFormat("vi-VN", {
                      style: "currency",
                      currency: "VND",
                    }).format(value)
                  }
                />
                <Legend wrapperStyle={{ paddingTop: 10 }} />
                <Bar dataKey="totalRevenue" fill="#6366F1" name="Doanh thu" />
                <Bar
                  dataKey="bookingCount"
                  fill="#10B981"
                  name="Số lượt đặt xe"
                />
              </BarChart>
            </ResponsiveContainer>
          )}
        </div>
      </main>
    </div>
  );
};
export default AdminPage;
