import { useEffect, useState } from "react";
import { useAppSelector, type AppDispatch } from "../../redux/store/store";
import {
  fetchAllUserAdmin,
  type IUserProfile,
} from "../../redux/features/user/userSlice";
import SidebarAdmin from "../../component/SidebarAdmin";
import { Table, Button, Avatar, type TableProps } from "antd";
import { useDispatch } from "react-redux";
import ModalDetailUser from "../../component/ModalDetailUser";

const ManagerUser: React.FC = () => {
  const dispatch = useDispatch<AppDispatch>();

  const [detailModal, setDetailModal] = useState(false);
  const [selectedUser, setSelectedUser] = useState<
    (IUserProfile & { email?: string; id?: string }) | undefined
  >(undefined);

  const { getAllUser, loading } = useAppSelector(
    (state) => state.authUserReducer
  );

  useEffect(() => {
    dispatch(fetchAllUserAdmin());
  }, [dispatch]);

  const handleApprove = (id: string) => {
    console.log("Approve user:", id);
    // TODO: API approve user
  };

  const handleDisable = (id: string) => {
    console.log("Disable user:", id);
    // TODO: API disable user
  };
  const imgUrl = "http://localhost:3000/uploads/profile/";
  const columns: TableProps<IUserProfile>["columns"] = [
    {
      title: "Avatar",
      dataIndex: "avatar",
      key: "avatar",
      render: (avatar) => (
        <Avatar
          src={avatar ? `${imgUrl}${avatar}` : "/default-avatar.png"}
          size={48}
        />
      ),
    },
    {
      title: "Họ và tên",
      dataIndex: "fullname",
      key: "fullname",
    },
    {
      title: "Số điện thoại",
      dataIndex: "phone",
      key: "phone",
    },
    {
      title: "Địa chỉ",
      dataIndex: "address",
      key: "address",
    },
    {
      title: "CCCD",
      dataIndex: "cccd",
      key: "cccd",
    },
    {
      title: "Hành động",
      key: "actions",
      render: (_: unknown, record: IUserProfile & { email?: string }) => (
        <div className="flex gap-2">
          <Button
            onClick={() => {
              setSelectedUser({ ...record });
              setDetailModal(true);
            }}
          >
            Xem
          </Button>

          <Button type="primary" onClick={() => handleApprove(record.id!)}>
            Chấp nhận
          </Button>

          <Button danger onClick={() => handleDisable(record.id!)}>
            Hủy
          </Button>
        </div>
      ),
    },
  ];

  return (
    <div className="flex h-screen bg-gray-100">
      <SidebarAdmin />

      <main className="flex-1 overflow-y-auto p-6">
        <h1 className="text-2xl font-semibold mb-6">Quản Lý Người Dùng</h1>

        <div className="bg-white p-4 rounded-lg shadow">
          <Table<IUserProfile>
            rowKey="id"
            columns={columns}
            dataSource={getAllUser}
            loading={loading}
            pagination={{
              pageSize: 5,
              showSizeChanger: true,
              pageSizeOptions: ["5", "10", "20"],
            }}
          />
        </div>
      </main>
      <ModalDetailUser
        open={detailModal}
        onClose={() => setDetailModal(false)}
        userDetail={selectedUser}
      />
    </div>
  );
};

export default ManagerUser;
