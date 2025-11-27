import React, { useEffect, useState } from "react";
import { Table, Space, Popconfirm, Button } from "antd";
import SidebarAdmin from "../../component/SidebarAdmin";

import {
  deleteCate,
  fetchAllCate,
  type Icate,
} from "../../redux/features/category/cateSlice";
import { useDispatch } from "react-redux";
import { useAppSelector, type AppDispatch } from "../../redux/store/store";
import CategoryModal from "../../component/ModalFormCate";

const { Column } = Table;

const ManagerCate: React.FC = () => {
  const dispatch = useDispatch<AppDispatch>();
  const { cateList, loading } = useAppSelector((state) => state.cateReducer);

  const [modalVisible, setModalVisible] = useState(false);
  const [selectedCate, setSelectedCate] = useState<Icate | undefined>();

  useEffect(() => {
    dispatch(fetchAllCate());
  }, [dispatch]);

  const dataSource = cateList.map((item, index) => ({
    key: item.id,
    stt: index + 1,
    id: item.id,
    title: item.title,
  }));

  const handleDelete = (id: string) => {
    dispatch(deleteCate(id));
  };

  const handleAdd = () => {
    setSelectedCate(undefined);
    setModalVisible(true);
  };

  const handleEdit = (cate: Icate) => {
    setSelectedCate(cate);
    setModalVisible(true);
  };

  return (
    <div className="flex h-screen bg-gray-100">
      <SidebarAdmin />
      <main className="flex-1 overflow-y-auto p-6">
        <h1 className="text-2xl font-semibold mb-6 flex justify-between items-center pr-20">
          Quản Lý Danh Mục
          <Button type="primary" onClick={handleAdd}>
            Thêm Danh Mục
          </Button>
        </h1>
        <Table
          dataSource={dataSource}
          loading={loading}
          pagination={{ pageSize: 5 }}
        >
          <Column title="STT" dataIndex="stt" key="stt" />
          <Column title="Tiêu Đề" dataIndex="title" key="title" />
          <Column
            title="Thao Tác"
            key="action"
            render={(_: undefined, record: Icate) => (
              <Space size="middle">
                <Button onClick={() => handleEdit(record)}>Sửa</Button>
                <Popconfirm
                  title="Bạn có chắc chắn muốn xóa danh mục này?"
                  onConfirm={() => handleDelete(record.id)}
                  okText="Xóa"
                  cancelText="Hủy"
                  okType="danger"
                >
                  <Button danger>Xóa</Button>
                </Popconfirm>
              </Space>
            )}
          />
        </Table>

        {/* Modal thêm/sửa */}
        <CategoryModal
          open={modalVisible}
          cate={selectedCate}
          onClose={() => setModalVisible(false)}
          onSuccess={() => dispatch(fetchAllCate())} // reload table sau khi thêm/sửa
        />
      </main>
    </div>
  );
};

export default ManagerCate;
