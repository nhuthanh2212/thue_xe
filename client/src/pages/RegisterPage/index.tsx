import React from "react";
import { Button, Form, Input } from "antd";
import { type AppDispatch, useAppSelector } from "../../redux/store/store";
import { register } from "../../redux/features/user/userSlice";
import { useDispatch } from "react-redux";
import { Link, useNavigate } from "react-router-dom";
import { toast } from "react-toastify";

type RegisterForm = {
  email: string;
  password: string;
  confirmpassword: string;
};

const RegisterPage: React.FC = () => {
  const navigate = useNavigate();
  const dispatch = useDispatch<AppDispatch>();
  const { loading } = useAppSelector((state) => state.authUserReducer); // state slice tên auth

  const onFinish = (values: RegisterForm) => {
    dispatch(register(values))
      .unwrap()
      .then(() => {
        navigate("/sign-in");
      })
      .catch((err) => {
        toast.error(err.message || "Đăng ký thất bại");
      });
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100 p-4">
      <div className="bg-white shadow-lg rounded-lg p-8 w-full max-w-md">
        <h2 className="text-2xl font-bold text-center mb-6">Đăng Ký</h2>

        <Form layout="vertical" onFinish={onFinish}>
          <Form.Item
            label="Nhập Email"
            name="email"
            rules={[{ required: true, message: "Vui lòng nhập email" }]}
          >
            <Input />
          </Form.Item>

          <Form.Item
            label="Nhập Mật Khẩu"
            name="password"
            rules={[{ required: true, message: "Vui lòng nhập mật khẩu" }]}
          >
            <Input.Password />
          </Form.Item>

          <Form.Item
            label="Xác Nhận Mật Khẩu"
            name="confirmpassword"
            dependencies={["password"]}
            rules={[
              { required: true, message: "Vui lòng xác nhận mật khẩu" },
              ({ getFieldValue }) => ({
                validator(_, value) {
                  if (!value || getFieldValue("password") === value) {
                    return Promise.resolve();
                  }
                  return Promise.reject(
                    new Error("Mật khẩu xác nhận không khớp")
                  );
                },
              }),
            ]}
          >
            <Input.Password />
          </Form.Item>

          <Form.Item>
            <Button
              type="primary"
              htmlType="submit"
              className="w-full"
              loading={loading}
            >
              Đăng Ký
            </Button>
          </Form.Item>
          <Link to="/sign-in">Quay Lại</Link>
        </Form>
      </div>
    </div>
  );
};

export default RegisterPage;
