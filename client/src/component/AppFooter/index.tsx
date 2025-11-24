import { Layout } from "antd";
import { Link } from "react-router-dom";
const { Footer } = Layout;

const AppFooter: React.FC = () => {
  return (
    <Footer className="text-black py-10 mt-5">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Cột 1 */}
          <div>
            <h2 className="text-2xl font-bold mb-3">THUÊ XE</h2>
            <p className="text-sm leading-relaxed">
              Dịch vụ cho thuê xe tự lái uy tín, nhanh chóng và tiện lợi. Đặt xe
              dễ dàng chỉ với vài thao tác.
            </p>
          </div>

          {/* Cột 2 */}
          <div>
            <h3 className="text-lg font-semibold mb-3">Liên kết nhanh</h3>
            <ul className="space-y-2 text-sm">
              <li>
                <Link to="/" className="hover:text-gray-700 transition">
                  Trang chủ
                </Link>
              </li>
              <li>
                <Link to="/" className="hover:text-gray-700 transition">
                  Thuê xe
                </Link>
              </li>
              <li>
                <a href="#" className="hover:text-gray-700 transition">
                  Giới thiệu
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-gray-700 transition">
                  Liên hệ
                </a>
              </li>
            </ul>
          </div>

          {/* Cột 3 */}
          <div>
            <h3 className="text-lg font-semibold mb-3">Liên hệ</h3>
            <ul className="space-y-2 text-sm">
              <li>📍 123 Đường ABC, TP. HCM</li>
              <li>📞 0909 999 999</li>
              <li>✉️ support@thuexe.vn</li>
            </ul>
          </div>
        </div>

        {/* Dòng bản quyền */}
        <div className="mt-10 border-t border-gray-300 pt-4 text-center text-sm">
          © 2025. All rights reserved.
        </div>
      </div>
    </Footer>
  );
};

export default AppFooter;
