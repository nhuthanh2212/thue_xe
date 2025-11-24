import { Modal, Input, Button, Upload, message } from "antd";
import { UploadOutlined } from "@ant-design/icons";
import { useState, useEffect } from "react";
import { useDispatch } from "react-redux";
import {
  createProfile,
  updateProfile,
  getProfile,
} from "../../redux/features/user/userSlice";
import type { AppDispatch } from "../../redux/store/store";
import type { IUserProfile } from "../../redux/features/user/userSlice";

interface Props {
  open: boolean;
  isUpdate?: boolean;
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
    avatar: "",
    cccd_front: "",
    cccd_back: "",
    license_front: "",
    license_back: "",
  });

  type UploadFields =
    | "avatar"
    | "cccd_front"
    | "cccd_back"
    | "license_front"
    | "license_back";

  const [files, setFiles] = useState<Record<UploadFields, File | null>>({
    avatar: null,
    cccd_front: null,
    cccd_back: null,
    license_front: null,
    license_back: null,
  });

  const [errors, setErrors] = useState<Record<string, string>>({});

  useEffect(() => {
    if (currentProfile) {
      setForm({ ...form, ...currentProfile });
    } else {
      setForm({
        fullname: "",
        phone: "",
        address: "",
        cccd: "",
        avatar: "",
        cccd_front: "",
        cccd_back: "",
        license_front: "",
        license_back: "",
      });
    }

    setFiles({
      avatar: null,
      cccd_front: null,
      cccd_back: null,
      license_front: null,
      license_back: null,
    });

    setErrors({});
  }, [currentProfile, open]);

  const validate = (): boolean => {
    const newErrors: Record<string, string> = {};

    if (!form.fullname.trim()) newErrors.fullname = "Họ tên bắt buộc";
    const phoneRegex = /^[0-9]{10,11}$/;
    if (!phoneRegex.test(form.phone.trim()))
      newErrors.phone = "Số điện thoại không hợp lệ";
    const cccdRegex = /^[0-9]{9,12}$/;
    if (!cccdRegex.test(form.cccd.trim())) newErrors.cccd = "CCCD không hợp lệ";
    if (!form.address.trim()) newErrors.address = "Địa chỉ bắt buộc";

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  // const toBase64 = (file: RcFile) =>
  //   new Promise<string>((resolve, reject) => {
  //     const reader = new FileReader();
  //     reader.readAsDataURL(file);
  //     reader.onload = () => resolve(reader.result as string);
  //     reader.onerror = reject;
  //   });

  const handleSubmit = async () => {
    if (!validate()) return;

    // tạo FormData
    const formData = new FormData();
    formData.append("fullname", form.fullname);
    formData.append("phone", form.phone);
    formData.append("cccd", form.cccd);
    formData.append("address", form.address);

    // append file nếu có
    (Object.keys(files) as UploadFields[]).forEach((key) => {
      const file = files[key];
      if (file) formData.append(key, file);
    });

    const action = isUpdate ? updateProfile(formData) : createProfile(formData);
    const res = await dispatch(action);

    if (
      createProfile.fulfilled.match(res) ||
      updateProfile.fulfilled.match(res)
    ) {
      message.success(isUpdate ? "Cập nhật thành công" : "Tạo mới thành công");
      await dispatch(getProfile());
      onClose?.();
    } else {
      message.error(res.payload || "Lỗi thao tác, vui lòng thử lại");
    }
  };

  const baseImgUrl = "http://localhost:3000/uploads/profile/";

  const renderUpload = (
    label: string,
    field: UploadFields,
    required = false
  ) => (
    <div className="flex flex-col items-center gap-2">
      <p className="font-medium text-sm text-gray-700">
        {label} {required && <span className="text-red-500">*</span>}
      </p>
      <img
        src={
          files[field]
            ? URL.createObjectURL(files[field] as File)
            : form[field]
            ? `${baseImgUrl}${form[field]}`
            : "https://via.placeholder.com/120"
        }
        className="w-28 h-28 rounded-lg object-cover border"
      />
      <Upload
        beforeUpload={(file) => {
          setFiles((prev) => ({ ...prev, [field]: file }));
          return false;
        }}
        showUploadList={false}
      >
        <Button icon={<UploadOutlined />}>Chọn ảnh</Button>
      </Upload>
      {required && !form[field] && !files[field] && (
        <p className="text-red-500 text-xs mt-1">Bắt buộc phải thêm ảnh</p>
      )}
    </div>
  );

  return (
    <Modal
      open={open}
      footer={null}
      closable={false}
      title={
        <span className="font-semibold text-lg">
          {isUpdate ? "Cập nhật hồ sơ" : "Tạo hồ sơ cá nhân"}
        </span>
      }
      centered
      width={800}
    >
      <div className="flex flex-col gap-5">
        {/* Avatar ở giữa modal */}
        <div className="flex justify-center">
          {renderUpload("Ảnh đại diện", "avatar")}
        </div>

        {/* Form input */}
        <div className="flex flex-col gap-4">
          <div>
            <label className="font-semibold text-sm text-gray-700">
              Họ tên <span className="text-red-500">*</span>
            </label>
            <Input
              placeholder="Họ tên"
              value={form.fullname}
              onChange={(e) => setForm({ ...form, fullname: e.target.value })}
              status={errors.fullname ? "error" : ""}
              className="mt-1"
            />
            {errors.fullname && (
              <p className="text-red-500 text-sm mt-1">{errors.fullname}</p>
            )}
          </div>

          <div>
            <label className="font-semibold text-sm text-gray-700">
              Số điện thoại <span className="text-red-500">*</span>
            </label>
            <Input
              placeholder="Số điện thoại"
              value={form.phone}
              onChange={(e) => setForm({ ...form, phone: e.target.value })}
              status={errors.phone ? "error" : ""}
              className="mt-1"
            />
            {errors.phone && (
              <p className="text-red-500 text-sm mt-1">{errors.phone}</p>
            )}
          </div>

          <div>
            <label className="font-semibold text-sm text-gray-700">
              CCCD <span className="text-red-500">*</span>
            </label>
            <Input
              placeholder="CCCD"
              value={form.cccd}
              onChange={(e) => setForm({ ...form, cccd: e.target.value })}
              status={errors.cccd ? "error" : ""}
              className="mt-1"
            />
            {errors.cccd && (
              <p className="text-red-500 text-sm mt-1">{errors.cccd}</p>
            )}
          </div>

          <div>
            <label className="font-semibold text-sm text-gray-700">
              Địa chỉ <span className="text-red-500">*</span>
            </label>
            <Input
              placeholder="Địa chỉ"
              value={form.address}
              onChange={(e) => setForm({ ...form, address: e.target.value })}
              status={errors.address ? "error" : ""}
              className="mt-1"
            />
            {errors.address && (
              <p className="text-red-500 text-sm mt-1">{errors.address}</p>
            )}
          </div>
        </div>

        {/* CCCD */}
        <p className="font-medium mt-2">Ảnh Căn Cước Công Dân</p>
        <div className="grid grid-cols-2 gap-4">
          {renderUpload("Mặt trước", "cccd_front", true)}
          {renderUpload("Mặt sau", "cccd_back", true)}
        </div>

        <p className="font-medium mt-4">Ảnh Bằng Lái</p>
        <div className="grid grid-cols-2 gap-4">
          {renderUpload("Mặt trước", "license_front", true)}
          {renderUpload("Mặt sau", "license_back", true)}
        </div>

        {/* Buttons */}
        <div className="flex justify-end gap-3 mt-4">
          <Button onClick={onClose}>Thoát</Button>
          <Button type="primary" onClick={handleSubmit}>
            {isUpdate ? "Cập nhật" : "Lưu"}
          </Button>
        </div>
      </div>
    </Modal>
  );
}
