import React, { useEffect, useState } from "react";
import { Table, Space, Button, Popconfirm, Image } from "antd";
import SidebarAdmin from "../../component/SidebarAdmin";

import { useAppSelector, type AppDispatch } from "../../redux/store/store";

import ModalFormBrand from "../../component/ModalFormBrand";
import { useDispatch } from "react-redux";
import type { IBanner } from "../../redux/features/banner/bannerSlice";
import {
  createBrand,
  deleteBrand,
  fetchAllBrand,
  updateBrand,
  type IBrand,
} from "../../redux/features/brand/brandSlice";

const { Column } = Table;

const ManagerBrand: React.FC = () => {
  const dispatch = useDispatch<AppDispatch>();
  const { brandList, isloading } = useAppSelector(
    (state) => state.brandReducer
  );

  const [openModal, setOpenModal] = useState(false);
  const [editData, setEditData] = useState<IBrand | null>(null);

  useEffect(() => {
    dispatch(fetchAllBrand());
  }, [dispatch]);

  const handleCreate = (formData: FormData) => {
    dispatch(createBrand(formData)).then(() => {
      setOpenModal(false);
    });
  };

  const handleUpdate = (formData: FormData, id?: string) => {
    if (!id) return;
    dispatch(updateBrand({ id, formData })).then(() => {
      setOpenModal(false);
      setEditData(null);
    });
  };

  const handleDelete = (id: string) => {
    dispatch(deleteBrand(id));
  };

  const imgUrl = "http://localhost:3000/uploads/brand/";

  return (
    <div className="flex h-screen bg-gray-100">
      <SidebarAdmin />

      <main className="flex-1 overflow-y-auto p-6">
        <div className="flex justify-between items-center mb-6">
          <h1 className="text-2xl font-semibold">Quản Lý Hãng Xe</h1>

          <Button
            type="primary"
            className="bg-blue-600 mr-10"
            onClick={() => {
              setEditData(null);
              setOpenModal(true);
            }}
          >
            + Thêm Hãng Xe
          </Button>
        </div>

        <Table<IBrand>
          dataSource={brandList}
          rowKey="id"
          loading={isloading}
          pagination={{ pageSize: 5 }}
        >
          <Column title="Tiêu đề" dataIndex="title" key="title" />

          <Column
            title="Ảnh Banner"
            dataIndex="thumbnail"
            key="thumbnail"
            render={(image: string) => (
              <Image
                width={120}
                height={60}
                className="object-cover rounded"
                src={`${imgUrl}${image}`}
              />
            )}
          />

          <Column<IBanner>
            title="Hành động"
            key="action"
            render={(_, record) => (
              <Space size="middle">
                <Button
                  type="default"
                  onClick={() => {
                    setEditData(record);
                    setOpenModal(true);
                  }}
                >
                  Sửa
                </Button>

                <Popconfirm
                  title="Bạn có chắc muốn xóa hãng xe này?"
                  okText="Có"
                  cancelText="Không"
                  onConfirm={() => handleDelete(record.id)}
                >
                  <Button danger>Xóa</Button>
                </Popconfirm>
              </Space>
            )}
          />
        </Table>
      </main>

      {/* Modal Form */}
      {openModal && (
        <ModalFormBrand
          open={openModal}
          onClose={() => setOpenModal(false)}
          onSubmit={editData ? handleUpdate : handleCreate}
          loading={isloading}
          isEdit={!!editData}
          editData={
            editData
              ? {
                  id: editData.id,
                  title: editData.title,
                  thumbnail: editData.thumbnail,
                }
              : null
          }
        />
      )}
    </div>
  );
};

export default ManagerBrand;
