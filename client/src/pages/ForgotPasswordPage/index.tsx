import React from "react";
import { Form, Input, Button } from "antd";
import { type AppDispatch, useAppSelector } from "../../redux/store/store";
import {
  sendOtp,
  resetPassword,
  resetState,
} from "../../redux/features/user/userSlice";
import { useDispatch } from "react-redux";
import { Link } from "react-router-dom";

const ForgotPasswordPage: React.FC = () => {
  const dispatch = useDispatch<AppDispatch>();
  const { step, email, loading } = useAppSelector(
    (state) => state.authUserReducer
  );

  const onSendEmail = (values: { email: string }) => {
    dispatch(sendOtp(values.email));
  };

  const onResetPassword = (values: {
    otp: string;
    password: string;
    confirmpassword: string;
  }) => {
    dispatch(resetPassword({ email, ...values }));
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100 p-4">
      <div className="bg-white shadow-xl rounded-xl p-8 w-full max-w-md">
        {step === "email" ? (
          <>
            <h2 className="text-2xl font-bold mb-6 text-center">
              Quên mật khẩu
            </h2>
            <Form onFinish={onSendEmail} layout="vertical">
              <Form.Item
                label="Nhập Email"
                name="email"
                rules={[
                  { required: true, message: "Vui lòng nhập email" },
                  { type: "email", message: "Email không hợp lệ" },
                ]}
              >
                <Input placeholder="Nhập email" />
              </Form.Item>
              <Form.Item>
                <Button
                  type="primary"
                  htmlType="submit"
                  className="w-full"
                  loading={loading}
                >
                  Gửi mã OTP
                </Button>
              </Form.Item>
              <Link to="/sign-in">Quay Lại</Link>
            </Form>
          </>
        ) : (
          <>
            <h2 className="text-2xl font-bold mb-6 text-center">
              Nhập mã OTP & mật khẩu mới
            </h2>
            <Form onFinish={onResetPassword} layout="vertical">
              <Form.Item
                label="Mã OTP"
                name="code"
                rules={[{ required: true, message: "Nhập mã OTP" }]}
              >
                <Input placeholder="Nhập mã OTP" />
              </Form.Item>

              <Form.Item
                label="Mật khẩu mới"
                name="password"
                rules={[{ required: true, message: "Nhập mật khẩu mới" }]}
              >
                <Input.Password placeholder="Nhập mật khẩu mới" />
              </Form.Item>

              <Form.Item
                label="Xác nhận mật khẩu"
                name="confirmPassword"
                dependencies={["password"]}
                rules={[
                  { required: true, message: "Xác nhận mật khẩu" },
                  ({ getFieldValue }) => ({
                    validator(_, value) {
                      if (!value || getFieldValue("password") === value)
                        return Promise.resolve();
                      return Promise.reject(new Error("Mật khẩu không khớp"));
                    },
                  }),
                ]}
              >
                <Input.Password placeholder="Xác nhận mật khẩu" />
              </Form.Item>

              <Form.Item className="flex justify-between ">
                <Button type="default" onClick={() => dispatch(resetState())}>
                  Quay lại
                </Button>
                <Button type="primary" htmlType="submit" loading={loading}>
                  Đổi mật khẩu
                </Button>
              </Form.Item>
            </Form>
          </>
        )}
      </div>
    </div>
  );
};

export default ForgotPasswordPage;
