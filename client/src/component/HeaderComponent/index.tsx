import React, { useState, useEffect } from "react";
import { Layout, Menu, Button, Drawer, Dropdown } from "antd";
import { MenuOutlined, CloseOutlined, DownOutlined } from "@ant-design/icons";
import { Link, useNavigate } from "react-router-dom";

import { useAppSelector, type AppDispatch } from "../../redux/store/store";
import { logout } from "../../redux/features/user/userSlice";
import { useDispatch } from "react-redux";

const { Header } = Layout;

const HeaderComponent: React.FC = () => {
  const navigate = useNavigate();

  const items = [
    { key: "1", label: <Link to="/">Trang Chủ</Link> },
    { key: "2", label: <Link to="/dich-vu">Dịch Vụ</Link> },
    { key: "3", label: <Link to="/lien-he">Liên Hệ</Link> },
  ];

  const { token, user } = useAppSelector((state) => state.authUserReducer);
  const dispatch = useDispatch<AppDispatch>();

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
    { key: "1", label: <Link to="/profile">Thông tin cá nhân</Link> },
    { key: "2", label: <Link to="/booking-history">Lịch sử booking</Link> },
    { key: "3", label: <span onClick={handleLogout}>Đăng Xuất</span> },
  ];

  return (
    <Header className="!bg-white !h-20 !z-60 shadow-md py-4">
      <div className="container mx-auto flex items-center justify-between px-4 md:px-10">
        {/* Logo */}
        <div className="flex items-center gap-2" onClick={handleImage}>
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
              menu={{ items: userMenu }}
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
