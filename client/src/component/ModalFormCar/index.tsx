import React, { useState, useEffect } from "react";
import { Modal, Form, Input, Select, Upload, Button, Image } from "antd";
import { UploadOutlined } from "@ant-design/icons";
import { useDispatch } from "react-redux";
import {
  createCar,
  updateCar,
  type ICar,
} from "../../redux/features/AdminCar/ManageCarSlice";
import type { AppDispatch } from "../../redux/store/store";
import { fetchAllCate } from "../../redux/features/category/cateSlice";
import { fetchAllBrand } from "../../redux/features/brand/brandSlice";
import { useAppSelector } from "../../redux/store/store";

interface Props {
  open: boolean;
  onClose: () => void;
  editData?: ICar | null;
  viewOnly?: boolean;
}

const ModalCarForm: React.FC<Props> = ({
  open,
  onClose,
  editData,
  viewOnly = false,
}) => {
  const [form] = Form.useForm();
  const dispatch = useDispatch<AppDispatch>();
  const [thumbnailFile, setThumbnailFile] = useState<File | null>(null);
  const [images, setImages] = useState<File[]>([]);

  const categories = useAppSelector((s) => s.cateReducer.cateList);
  const brands = useAppSelector((s) => s.brandReducer.brandList);

  const imgURL = "http://localhost:3000";

  useEffect(() => {
    dispatch(fetchAllCate());
    dispatch(fetchAllBrand());
  }, []);

  const formatNumber = (value: string) => {
    const numeric = value.replace(/\D/g, "");
    return numeric.replace(/\B(?=(\d{3})+(?!\d))/g, ".");
  };

  const handlePriceChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const formatted = formatNumber(e.target.value);
    form.setFieldsValue({ price: formatted });
  };

  useEffect(() => {
    if (!open) return;

    if (editData) {
      form.setFieldsValue({
        carName: editData.carName || "",
        price: Number(editData.price).toLocaleString("vi-VN") || "",
        socho: String(editData.socho) || "",
        loaiXe: editData.loaiXe || 1,
        nhienLieu: editData.nhienLieu || 1,
        cateID: editData.cateID || editData.Category?.id || "",
        brandID: editData.brandID || editData.Brand?.id || "",
        content: editData.content || "",
        description: editData.description || "",
      });
    } else {
      form.resetFields();
      setThumbnailFile(null);
      setImages([]);
    }
  }, [editData, open]);

  const handleSubmit = (values: ICar) => {
    if (viewOnly) return;

    const fd = new FormData();
    Object.keys(values).forEach((key) => {
      let val = values[key as keyof ICar];
      if (key === "price") val = String(val).replace(/\D/g, "");
      fd.append(key, String(val));
    });

    if (thumbnailFile) fd.append("thumbnail", thumbnailFile);
    images.forEach((img) => fd.append("images", img));

    if (editData) dispatch(updateCar({ id: editData.id, data: fd }));
    else dispatch(createCar(fd));
    onClose();
  };

  return (
    <Modal
      title={
        viewOnly ? "Chi tiết xe" : editData ? "Cập nhật xe" : "Thêm xe mới"
      }
      open={open}
      onCancel={onClose}
      footer={false}
      width={900}
    >
      <Form
        form={form}
        layout="vertical"
        onFinish={handleSubmit}
        className="pt-3"
      >
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <Form.Item name="carName" label="Tên xe">
            {viewOnly ? <p>{editData?.carName}</p> : <Input />}
          </Form.Item>

          <Form.Item name="price" label="Giá thuê (VNĐ)">
            {viewOnly ? (
              <p>{Number(editData?.price).toLocaleString("vi-VN")} VNĐ</p>
            ) : (
              <Input onChange={handlePriceChange} />
            )}
          </Form.Item>

          <Form.Item name="socho" label="Số chỗ">
            {viewOnly ? <p>{editData?.socho}</p> : <Input />}
          </Form.Item>

          <Form.Item name="cateID" label="Danh mục">
            {viewOnly ? (
              <p>{editData?.Category?.title}</p>
            ) : (
              <Select>
                {categories?.map((c) => (
                  <Select.Option key={c.id} value={c.id}>
                    {c.title}
                  </Select.Option>
                ))}
              </Select>
            )}
          </Form.Item>

          <Form.Item name="brandID" label="Hãng xe">
            {viewOnly ? (
              <p>{editData?.Brand?.title}</p>
            ) : (
              <Select>
                {brands?.map((b) => (
                  <Select.Option key={b.id} value={b.id}>
                    {b.title}
                  </Select.Option>
                ))}
              </Select>
            )}
          </Form.Item>

          <Form.Item name="content" label="Nội dung">
            {viewOnly ? (
              <p>{editData?.content}</p>
            ) : (
              <Input.TextArea rows={3} />
            )}
          </Form.Item>

          <Form.Item name="description" label="Mô tả">
            {viewOnly ? (
              <p>{editData?.description}</p>
            ) : (
              <Input.TextArea rows={4} />
            )}
          </Form.Item>

          {/* Thumbnail */}
          <Form.Item label="Thumbnail">
            {viewOnly ? (
              editData?.thumbnail && (
                <Image src={`${imgURL}${editData.thumbnail}`} width={150} />
              )
            ) : (
              <Upload
                beforeUpload={(file) => {
                  setThumbnailFile(file);
                  return false;
                }}
                maxCount={1}
                listType="picture"
              >
                <Button icon={<UploadOutlined />}>Chọn thumbnail</Button>
              </Upload>
            )}
          </Form.Item>

          {/* Gallery */}
          <Form.Item label="Gallery ảnh">
            {viewOnly ? (
              <div className="flex flex-wrap gap-2">
                {editData?.CarImages?.map((img) => (
                  <Image
                    key={img.id}
                    src={`${imgURL}/uploads/cars/${img.thumbnail}`}
                    width={100}
                  />
                ))}
              </div>
            ) : (
              <Upload
                multiple
                beforeUpload={(file) => {
                  setImages((prev) => [...prev, file]);
                  return false;
                }}
                listType="picture"
                maxCount={5}
              >
                <Button icon={<UploadOutlined />}>Chọn ảnh</Button>
              </Upload>
            )}
          </Form.Item>
        </div>

        {!viewOnly && (
          <div className="flex justify-end pt-3">
            <Button type="primary" htmlType="submit">
              {editData ? "Cập nhật" : "Thêm mới"}
            </Button>
          </div>
        )}
      </Form>
    </Modal>
  );
};

export default ModalCarForm;
