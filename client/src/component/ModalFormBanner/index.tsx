import React from "react";
import { Modal, Form, Input, Upload } from "antd";
import type { UploadFile, UploadProps } from "antd";
import { PlusOutlined } from "@ant-design/icons";

export interface BannerFormValues {
  title: string;
  image?: File | null;
}

export interface BannerModalProps {
  open: boolean;
  loading?: boolean;
  isEdit: boolean;

  editData?: {
    id?: string;
    title: string;
    thumbnail?: string;
  } | null;

  onClose: () => void;
  onSubmit: (formData: FormData, id?: string) => void;
}

const ModalBannerForm: React.FC<BannerModalProps> = ({
  open,
  loading = false,
  isEdit,
  editData,
  onClose,
  onSubmit,
}) => {
  const [form] = Form.useForm<BannerFormValues>();

  const handleSubmit = () => {
    form.validateFields().then((values) => {
      const formData = new FormData();
      formData.append("title", values.title);

      const fileList = form.getFieldValue("image") as UploadFile[];

      if (fileList && fileList.length > 0 && fileList[0].originFileObj) {
        formData.append("thumbnail", fileList[0].originFileObj as File);
      }

      onSubmit(formData, editData?.id);
    });
  };

  const imgUrl = "http://localhost:3000/uploads/banner/";

  const uploadProps: UploadProps = {
    multiple: false,
    listType: "picture-card",
    beforeUpload: () => false,
    maxCount: 1,
    defaultFileList: editData?.thumbnail
      ? [
          {
            uid: "-1",
            name: "banner",
            status: "done",
            url: `${imgUrl}${editData.thumbnail}`,
          },
        ]
      : [],
  };

  return (
    <Modal
      open={open}
      title={isEdit ? "Cập Nhật Banner" : "Thêm banner"}
      onCancel={onClose}
      onOk={handleSubmit}
      confirmLoading={loading}
      okText={isEdit ? "Cập Nhật" : "Thêm"}
      className="rounded-xl"
    >
      <Form
        form={form}
        layout="vertical"
        initialValues={{
          title: editData?.title || "",
        }}
      >
        <Form.Item
          label="Tiêu Đề"
          name="title"
          rules={[{ required: true, message: "Vui Lòng Nhập Tiêu Đề" }]}
        >
          <Input className="rounded-md" placeholder="Tiêu Đề ..." />
        </Form.Item>

        <Form.Item
          label="Hình Ảnh"
          name="image"
          valuePropName="fileList"
          getValueFromEvent={(e) => (Array.isArray(e) ? e : e?.fileList)}
          rules={[{ required: !editData, message: "Vui Lòng Thêm Hình Ảnh" }]}
        >
          <Upload {...uploadProps}>
            <div className="flex flex-col items-center text-gray-600">
              <PlusOutlined />
              <span className="mt-1 text-sm">Thêm</span>
            </div>
          </Upload>
        </Form.Item>
      </Form>
    </Modal>
  );
};

export default ModalBannerForm;
