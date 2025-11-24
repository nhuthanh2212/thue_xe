import { Modal, Input, Button } from "antd";
import { useState, useEffect } from "react";
import { useDispatch } from "react-redux";
import {
  createProfile,
  updateProfile,
  getProfile,
} from "../../redux/features/user/userSlice";
import type { AppDispatch } from "../../redux/store/store";
import type { IUserProfile } from "../../apis/userAPI";

interface Props {
  open: boolean;
  isUpdate?: boolean; // true nếu edit
  currentProfile?: IUserProfile;
  onClose?: () => void;
}

export default function UpdateProfileModal({
  open,
  isUpdate = false,
  currentProfile,
  onClose,
}: Props) {
  const dispatch = useDispatch<AppDispatch>();

  const [form, setForm] = useState<IUserProfile>({
    fullname: "",
    phone: "",
    address: "",
    cccd: "",
  });

  const [errors, setErrors] = useState<Record<string, string>>({});

  // Khi mở modal hoặc currentProfile thay đổi, cập nhật form
  useEffect(() => {
    if (currentProfile) {
      setForm({
        fullname: currentProfile.fullname || "",
        phone: currentProfile.phone || "",
        address: currentProfile.address || "",
        cccd: currentProfile.cccd || "",
      });
    } else {
      setForm({ fullname: "", phone: "", address: "", cccd: "" });
    }
    setErrors({});
  }, [currentProfile, open]);

  const validate = (): boolean => {
    const newErrors: Record<string, string> = {};

    // Họ tên bắt buộc, ít nhất 2 ký tự
    if (!form.fullname.trim()) newErrors.fullname = "Họ tên bắt buộc";
    else if (form.fullname.trim().length < 2)
      newErrors.fullname = "Họ tên quá ngắn";

    // Số điện thoại bắt buộc, 10–11 chữ số
    const phoneRegex = /^[0-9]{10,11}$/;
    if (!form.phone.trim()) newErrors.phone = "Số điện thoại bắt buộc";
    else if (!phoneRegex.test(form.phone.trim()))
      newErrors.phone = "Số điện thoại không hợp lệ";

    // CCCD bắt buộc, 9–12 chữ số
    const cccdRegex = /^[0-9]{9,12}$/;
    if (!form.cccd.trim()) newErrors.cccd = "CCCD bắt buộc";
    else if (!cccdRegex.test(form.cccd.trim()))
      newErrors.cccd = "CCCD không hợp lệ";

    // Địa chỉ bắt buộc
    if (!form.address.trim()) newErrors.address = "Địa chỉ bắt buộc";

    setErrors(newErrors);

    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async () => {
    if (!validate()) return;

    if (isUpdate) {
      await dispatch(updateProfile(form));
    } else {
      await dispatch(createProfile(form));
    }
    await dispatch(getProfile());
    onClose?.();
  };

  return (
    <Modal
      open={open}
      footer={null}
      closable={false}
      title={isUpdate ? "Cập nhật thông tin cá nhân" : "Thêm thông tin cá nhân"}
      centered
    >
      <div className="flex flex-col gap-4">
        <Input
          placeholder="Họ tên"
          value={form.fullname}
          onChange={(e) => setForm({ ...form, fullname: e.target.value })}
          className={errors.fullname ? "border-red-500" : ""}
        />
        {errors.fullname && (
          <p className="text-red-500 text-sm">{errors.fullname}</p>
        )}

        <Input
          placeholder="Số điện thoại"
          value={form.phone}
          onChange={(e) => setForm({ ...form, phone: e.target.value })}
          className={errors.phone ? "border-red-500" : ""}
        />
        {errors.phone && <p className="text-red-500 text-sm">{errors.phone}</p>}

        <Input
          placeholder="Căn Cước Công Dân"
          value={form.cccd}
          onChange={(e) => setForm({ ...form, cccd: e.target.value })}
          className={errors.cccd ? "border-red-500" : ""}
        />
        {errors.cccd && <p className="text-red-500 text-sm">{errors.cccd}</p>}

        <Input
          placeholder="Địa chỉ"
          value={form.address}
          onChange={(e) => setForm({ ...form, address: e.target.value })}
          className={errors.address ? "border-red-500" : ""}
        />
        {errors.address && (
          <p className="text-red-500 text-sm">{errors.address}</p>
        )}

        <div className="flex justify-end gap-2 mt-2">
          <Button onClick={onClose}>Thoát</Button>
          <Button type="primary" onClick={handleSubmit}>
            Lưu
          </Button>
        </div>
      </div>
    </Modal>
  );
}
