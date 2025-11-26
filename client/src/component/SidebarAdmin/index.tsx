import { useState } from "react";
import { FaChartLine, FaUsers } from "react-icons/fa";
import { Link } from "react-router-dom";

const SidebarAdmin: React.FC = () => {
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const menuItems = [
    {
      key: "1",
      label: <Link to="/admin">Trang Chủ </Link>,
      icon: <FaChartLine />,
    },
    {
      key: "2",
      label: <Link to="/admin/nguoi-dung">Quản Lý Người Dùng</Link>,
      icon: <FaUsers />,
    },
    { key: "3", label: "Reports", icon: <FaChartLine /> },
  ];

  return (
    <>
      {/* Sidebar */}
      <div
        className={`fixed inset-y-0 left-0 bg-blue-700 text-white w-64 transform ${
          sidebarOpen ? "translate-x-0" : "-translate-x-full"
        } transition-transform duration-300 ease-in-out z-30 md:translate-x-0 md:static md:flex-shrink-0`}
      >
        <div className="text-center py-6 text-2xl font-bold border-b border-blue-600">
          Logo
        </div>
        <ul className="mt-6">
          {menuItems.map((item) => (
            <li
              key={item.key}
              className="flex items-center gap-3 py-3 px-6 hover:bg-blue-800 cursor-pointer transition"
            >
              {item.icon}
              <span>{item.label}</span>
            </li>
          ))}
        </ul>
      </div>

      {/* Overlay for mobile */}
      {sidebarOpen && (
        <div
          className="fixed inset-0 bg-black/40 z-20 md:hidden"
          onClick={() => setSidebarOpen(false)}
        ></div>
      )}
    </>
  );
};

export default SidebarAdmin;
