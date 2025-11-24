import { Modal, Input } from "antd";
import React, { useState } from "react";

interface AddressModalProps {
  open: boolean;
  onClose: () => void;
  onSelect: (addr: string) => void;
}

const AddressModal: React.FC<AddressModalProps> = ({
  open,
  onClose,
  onSelect,
}) => {
  const [address, setAddress] = useState("");

  return (
    <Modal
      title="Chọn địa chỉ nhận xe"
      open={open}
      onCancel={onClose}
      onOk={() => {
        if (!address.trim()) return alert("Vui lòng nhập địa chỉ!");
        onSelect(address);
        onClose();
      }}
      okText="Xác nhận"
      cancelText="Hủy"
    >
      <Input
        placeholder="Nhập địa chỉ nhận xe..."
        value={address}
        onChange={(e) => setAddress(e.target.value)}
      />
    </Modal>
  );
};

export default AddressModal;
