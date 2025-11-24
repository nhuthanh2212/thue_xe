import React from "react";
import { Form, Input, Button, Checkbox } from "antd";
import { useDispatch } from "react-redux";
import { type AppDispatch, useAppSelector } from "../../redux/store/store";
import { login } from "../../redux/features/user/userSlice";

import { useNavigate, Link } from "react-router-dom";
import type { FormProps } from "antd";

type FieldType = {
  email?: string;
  password?: string;
  remember?: boolean;
};

const LoginPage: React.FC = () => {
  const dispatch = useDispatch<AppDispatch>();
  const navigate = useNavigate();
  const auth = useAppSelector((state) => state.authUserReducer);

  const onFinish: FormProps<FieldType>["onFinish"] = (values) => {
    const { email, password, remember } = values;

    dispatch(
      login({ email: email!, password: password!, remember: remember || false })
    )
      .unwrap()
      .then((res) => {
        // Lưu token theo Remember me
        if (remember) {
          localStorage.setItem("token", res.accessToken);
        } else {
          sessionStorage.setItem("token", res.accessToken);
        }

        navigate("/"); // điều hướng về trang chủ
      });
  };

  const onFinishFailed: FormProps<FieldType>["onFinishFailed"] = (
    errorInfo
  ) => {
    console.log("Failed:", errorInfo);
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100 p-4">
      <div className="bg-white shadow-xl rounded-xl p-8 w-full max-w-md">
        <h2 className="text-3xl font-bold text-center mb-6 text-gray-800">
          Đăng Nhập
        </h2>

        <Form<FieldType>
          name="login"
          layout="vertical"
          initialValues={{ remember: true }}
          onFinish={onFinish}
          onFinishFailed={onFinishFailed}
          autoComplete="off"
        >
          <Form.Item<FieldType>
            label="Nhập Email: "
            name="email"
            rules={[
              { required: true, message: "Vui lòng nhập email!" },
              { type: "email", message: "Email không hợp lệ!" },
            ]}
          >
            <Input
              placeholder="Enter your email"
              className="rounded-md border-gray-300 focus:border-blue-500 focus:ring focus:ring-blue-200"
            />
          </Form.Item>

          <Form.Item<FieldType>
            label="Nhập Mật Khẩu"
            name="password"
            rules={[{ required: true, message: "Vui lòng nhập mật khẩu!" }]}
          >
            <Input.Password
              placeholder="Enter your password"
              className="rounded-md border-gray-300 focus:border-blue-500 focus:ring focus:ring-blue-200"
            />
          </Form.Item>

          <div className="flex items-center justify-between">
            <Form.Item<FieldType>
              name="remember"
              valuePropName="checked"
              className="m-0"
            >
              <Checkbox>Remember me</Checkbox>
            </Form.Item>

            <Link
              to="/forgot-password"
              className="text-blue-600 hover:text-blue-800 text-sm"
            >
              Forgot password?
            </Link>
          </div>

          <Form.Item className="mt-4">
            <Button
              type="primary"
              htmlType="submit"
              className="w-full bg-blue-600 hover:bg-blue-700 py-2 rounded-md border-none"
              loading={auth.loading}
            >
              Đăng Nhập
            </Button>
          </Form.Item>

          <div className="text-center mt-3">
            <span className="text-gray-600">Bạn chưa có tài khoản? </span>
            <Link
              to="/sign-up"
              className="text-blue-600 hover:text-blue-800 font-medium"
            >
              Đăng Ký
            </Link>
          </div>
        </Form>
      </div>
    </div>
  );
};

export default LoginPage;
