import React, { useEffect } from "react";
import { Modal, Form, Input, Button } from "antd";
import { useDispatch } from "react-redux";
import { type AppDispatch } from "../../redux/store/store";
import {
  createCate,
  updateCate,
  type Icate,
} from "../../redux/features/category/cateSlice";

interface Props {
  open: boolean;
  onClose: () => void;
  cate?: Icate;
  onSuccess?: () => void;
}

const ModalFormCate: React.FC<Props> = ({ open, onClose, cate, onSuccess }) => {
  const [form] = Form.useForm();
  const dispatch = useDispatch<AppDispatch>();

  useEffect(() => {
    if (cate) {
      form.setFieldsValue({ title: cate.title });
    } else {
      form.resetFields();
    }
  }, [cate, form]);

  const handleSubmit = async () => {
    const values = await form.validateFields();

    if (cate) {
      await dispatch(updateCate({ id: cate.id, title: values.title })).unwrap();
    } else {
      await dispatch(createCate(values.title)).unwrap();
    }

    onSuccess?.();
    onClose();
  };

  return (
    <Modal
      title={cate ? "Sửa Danh Mục" : "Thêm Danh Mục"}
      open={open}
      onCancel={onClose}
      footer={[
        <Button key="cancel" onClick={onClose}>
          Hủy
        </Button>,
        <Button key="submit" type="primary" onClick={handleSubmit}>
          {cate ? "Cập nhật" : "Thêm"}
        </Button>,
      ]}
    >
      <Form form={form} layout="vertical" name="categoryForm">
        <Form.Item
          label="Tiêu Đề"
          name="title"
          rules={[
            { required: true, message: "Vui lòng nhập tiêu đề danh mục" },
          ]}
        >
          <Input placeholder="Nhập tiêu đề danh mục" />
        </Form.Item>
      </Form>
    </Modal>
  );
};

export default ModalFormCate;
