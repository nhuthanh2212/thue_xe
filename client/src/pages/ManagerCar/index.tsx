import React, { useEffect, useState } from "react";
import { Table, Space, Button, Popconfirm, Image, Tag } from "antd";
import {
  PlusOutlined,
  DeleteOutlined,
  EditOutlined,
  EyeOutlined,
} from "@ant-design/icons";
import SidebarAdmin from "../../component/SidebarAdmin";
import { useDispatch } from "react-redux";
import { useAppSelector, type AppDispatch } from "../../redux/store/store";
import {
  fetchAllCar,
  deleteCar,
  type ICar,
} from "../../redux/features/AdminCar/ManageCarSlice";
import ModalCarForm from "../../component/ModalFormCar";

const ManagerCar: React.FC = () => {
  const dispatch = useDispatch<AppDispatch>();
  const { carList, loading } = useAppSelector((state) => state.carAdminReducer);

  const [openModal, setOpenModal] = useState(false);
  const [editData, setEditData] = useState<ICar | null>(null);

  const [viewModalOpen, setViewModalOpen] = useState(false);
  const [viewData, setViewData] = useState<ICar | null>(null);

  const imgURL = "http://localhost:3000";

  useEffect(() => {
    dispatch(fetchAllCar());
  }, [dispatch]);

  const handleDelete = (id: string) => {
    dispatch(deleteCar(id));
  };

  return (
    <div className="flex min-h-screen bg-gray-100">
      <SidebarAdmin />
      <main className="flex-1 overflow-y-auto p-6">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-3 mb-6">
          <h1 className="text-2xl font-semibold">Quản Lý Xe</h1>
          <Button
            type="primary"
            icon={<PlusOutlined />}
            onClick={() => {
              setEditData(null);
              setOpenModal(true);
            }}
            className="bg-blue-600 hover:bg-blue-700"
          >
            Thêm Xe
          </Button>
        </div>

        <div className="bg-white p-4 rounded-lg shadow">
          <Table
            dataSource={carList}
            loading={loading}
            rowKey="id"
            pagination={{ pageSize: 10 }}
            scroll={{ x: 1000 }}
          >
            <Table.Column
              title="Ảnh"
              dataIndex="thumbnail"
              key="thumbnail"
              width={100}
              render={(url: string) => (
                <Image
                  width={70}
                  height={50}
                  src={`${imgURL}${url}`}
                  className="object-cover rounded"
                />
              )}
            />
            <Table.Column title="Tên Xe" dataIndex="carName" key="carName" />
            <Table.Column
              title="Giá Thuê"
              dataIndex="price"
              key="price"
              render={(value: number) =>
                Number(value).toLocaleString("vi-VN") + " VNĐ"
              }
            />
            <Table.Column
              title="Số Chỗ"
              dataIndex="socho"
              key="socho"
              width={80}
            />
            <Table.Column
              title="Danh Mục"
              key="cate"
              render={(_: unknown, record: ICar) =>
                record.Category?.title || "---"
              }
            />
            <Table.Column
              title="Hãng"
              key="brand"
              render={(_: unknown, record: ICar) =>
                record.Brand?.title || "---"
              }
            />
            <Table.Column
              title="Trạng Thái"
              dataIndex="status"
              key="status"
              width={120}
              render={(status: number) =>
                status === 1 ? (
                  <Tag color="green">Đang thuê</Tag>
                ) : (
                  <Tag color="blue">Sẵn sàng</Tag>
                )
              }
            />
            <Table.Column
              title="Hành Động"
              key="action"
              fixed="right"
              width={220}
              render={(_: unknown, record: ICar) => (
                <Space size="small">
                  <Button
                    icon={<EditOutlined />}
                    onClick={() => {
                      setEditData(record);
                      setOpenModal(true);
                    }}
                  />
                  <Button
                    icon={<EyeOutlined />}
                    type="dashed"
                    onClick={() => {
                      setViewData(record);
                      setViewModalOpen(true);
                    }}
                  />
                  <Popconfirm
                    title="Bạn có chắc muốn xóa xe này?"
                    okText="Xóa"
                    cancelText="Hủy"
                    onConfirm={() => handleDelete(record.id)}
                  >
                    <Button danger icon={<DeleteOutlined />} />
                  </Popconfirm>
                </Space>
              )}
            />
          </Table>
        </div>

        {/* Modal Thêm / Sửa */}
        <ModalCarForm
          open={openModal}
          onClose={() => setOpenModal(false)}
          editData={editData}
          viewOnly={false}
        />

        {/* Modal Xem Chi Tiết */}
        <ModalCarForm
          open={viewModalOpen}
          onClose={() => setViewModalOpen(false)}
          editData={viewData}
          viewOnly={true}
        />
      </main>
    </div>
  );
};

export default ManagerCar;
