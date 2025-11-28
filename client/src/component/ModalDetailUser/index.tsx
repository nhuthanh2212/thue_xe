import React from "react";
import { Modal, Button, Image } from "antd";
import type { IUserProfile } from "../../redux/features/user/userSlice";

interface Props {
  open: boolean;
  onClose: () => void;
  userDetail?: IUserProfile;
}

const ModalDetailUser: React.FC<Props> = ({ open, onClose, userDetail }) => {
  if (!userDetail) return null;

  const baseImgUrl = "http://localhost:3000/uploads/profile/";

  // Render ảnh với preview của AntD
  const renderImage = (label: string, field?: string) => (
    <div className="flex flex-col items-center gap-2">
      <p className="font-medium text-sm text-gray-700">{label}</p>
      <Image
        width={112}
        height={112}
        className="rounded-lg object-cover border"
        src={field ? `${baseImgUrl}${field}` : "/defaul.png"}
        preview={{ mask: <div className="text-white">Xem ảnh</div> }}
        fallback="/defaul.png"
      />
    </div>
  );

  return (
    <Modal
      open={open}
      footer={null}
      onCancel={onClose}
      title={<span className="font-semibold text-lg">Chi tiết người dùng</span>}
      width={800}
      centered
    >
      <div className="flex flex-col gap-4">
        {/* Thông tin User */}
        <div className="bg-gray-50 p-4 rounded-md">
          <p>
            <strong>ID:</strong> {userDetail.User?.id}
          </p>
          <p>
            <strong>Email:</strong> {userDetail.User?.email}
          </p>
        </div>

        {/* Thông tin cá nhân */}
        <div className="grid grid-cols-2 gap-4 mt-4">
          <div>
            <p className="font-semibold">Họ tên</p>
            <p>{userDetail.fullname}</p>
          </div>
          <div>
            <p className="font-semibold">Số điện thoại</p>
            <p>{userDetail.phone}</p>
          </div>
          <div>
            <p className="font-semibold">CCCD</p>
            <p>{userDetail.cccd}</p>
          </div>
          <div>
            <p className="font-semibold">Địa chỉ</p>
            <p>{userDetail.address}</p>
          </div>
        </div>

        {/* CCCD */}
        <p className="font-semibold mt-4">Ảnh CCCD</p>
        <div className="grid grid-cols-2 gap-4">
          {renderImage("Mặt trước", userDetail.cccd_front)}
          {renderImage("Mặt sau", userDetail.cccd_back)}
        </div>

        {/* Bằng lái */}
        <p className="font-semibold mt-4">Ảnh Bằng Lái</p>
        <div className="grid grid-cols-2 gap-4">
          {renderImage("Mặt trước", userDetail.license_front)}
          {renderImage("Mặt sau", userDetail.license_back)}
        </div>

        <div className="flex justify-end mt-6">
          <Button onClick={onClose}>Đóng</Button>
        </div>
      </div>
    </Modal>
  );
};

export default ModalDetailUser;
