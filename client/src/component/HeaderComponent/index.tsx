import React, { useState, useEffect } from "react";
import { Layout, Menu, Button, Drawer, Dropdown } from "antd";
import { MenuOutlined, CloseOutlined, DownOutlined } from "@ant-design/icons";
import { Link, useNavigate } from "react-router-dom";
import { jwtDecode } from "jwt-decode";
import { useAppSelector, type AppDispatch } from "../../redux/store/store";
import { logout } from "../../redux/features/user/userSlice";
import { useDispatch } from "react-redux";

import { getProfile } from "../../redux/features/user/userSlice";

const { Header } = Layout;

interface JwtPayload {
  role?: string;
  [key: string]: unknown;
}

const HeaderComponent: React.FC = () => {
  const navigate = useNavigate();
  const { token, user } = useAppSelector((state) => state.authUserReducer);
  const [role, setRole] = useState<string | undefined>();

  useEffect(() => {
    if (token) {
      try {
        const decoded = jwtDecode<JwtPayload>(token);
        setRole(decoded.role as string | undefined);
      } catch {
        console.error("Token không hợp lệ");
        setRole(undefined);
      }
    }
  }, [token]);

  const dispatch = useDispatch<AppDispatch>();
  useEffect(() => {
    dispatch(getProfile());
  }, [dispatch]);
  const items = [
    { key: "1", label: <Link to="/">Trang Chủ</Link> },
    { key: "2", label: <Link to="/dich-vu">Dịch Vụ</Link> },
    { key: "3", label: <Link to="/lien-he">Liên Hệ</Link> },
  ];

  const [drawerOpen, setDrawerOpen] = useState(false);

  const handleLoginNavigate = () => {
    navigate("/sign-in");
    setDrawerOpen(false);
  };
  const handleRegisterNavigate = () => {
    navigate("/sign-up");
    setDrawerOpen(false);
  };
  const handleLogout = () => {
    dispatch(logout());
    navigate("/"); // trở về trang chủ
    setDrawerOpen(false);
  };
  const handleImage = () => {
    navigate("/");
  };
  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth > 768) setDrawerOpen(false);
    };
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  const userMenu = [
    { key: "2", label: <Link to="/profile">Thông tin cá nhân</Link> },
    { key: "3", label: <Link to="/nhan-xe">Xe bạn đã đặt</Link> },
    { key: "4", label: <Link to="/booking-history">Lịch sử đặt xe</Link> },
    { key: "5", label: <span onClick={handleLogout}>Đăng Xuất</span> },
  ];

  const menuItems =
    role === "admin"
      ? [
          { key: "1", label: <Link to="/admin">Trang Quản Lý</Link> },
          ...userMenu,
        ]
      : userMenu;
  return (
    <Header className="!bg-white !h-20 !z-60 shadow-md py-4">
      <div className="container mx-auto flex items-center justify-between px-4 md:px-10">
        {/* Logo */}
        <div className="flex items-center z-50 gap-2" onClick={handleImage}>
          <img
            src="/public/logo1.jpg"
            alt="Logo"
            className="w-20 h-20 rounded-full"
          />
        </div>

        {/* Menu desktop */}
        <div className="hidden md:flex items-center gap-8">
          <Menu
            mode="horizontal"
            defaultSelectedKeys={["1"]}
            items={items}
            className="bg-transparent border-b-0 z-50"
          />

          {token ? (
            <Dropdown
              className=" z-50"
              menu={{ items: menuItems }}
              placement="bottomRight"
              arrow
              trigger={["click"]}
              getPopupContainer={(trigger) => trigger.parentElement!}
            >
              <span className="cursor-pointer font-medium inline-block">
                Xin chào {user?.fullname} <DownOutlined />
              </span>
            </Dropdown>
          ) : (
            <>
              <Button
                className="z-50"
                type="link"
                onClick={handleLoginNavigate}
              >
                Đăng Nhập
              </Button>
              <Button
                className="z-50"
                type="link"
                onClick={handleRegisterNavigate}
              >
                Đăng Ký
              </Button>
            </>
          )}
        </div>

        {/* Hamburger mobile */}
        <div className="flex md:hidden z-50">
          <Button
            type="text"
            icon={<MenuOutlined />}
            onClick={() => setDrawerOpen(true)}
          />
        </div>

        {/* Drawer mobile */}
        <Drawer
          title="Menu"
          placement="left"
          onClose={() => setDrawerOpen(false)}
          open={drawerOpen}
          closeIcon={<CloseOutlined />}
        >
          <Menu mode="vertical" items={items} />
          {token ? (
            <>
              <Button type="link" onClick={handleLogout}>
                Đăng Xuất
              </Button>
            </>
          ) : (
            <>
              <Button type="link" onClick={handleLoginNavigate}>
                Đăng Nhập
              </Button>
              <Button type="link" onClick={handleRegisterNavigate}>
                Đăng Ký
              </Button>
            </>
          )}
        </Drawer>
      </div>
    </Header>
  );
};

export default HeaderComponent;
