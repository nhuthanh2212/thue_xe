import { useAppSelector, type AppDispatch } from "../../redux/store/store";
import { useEffect, useState } from "react";
import { getProfile } from "../../redux/features/user/userSlice";
import { useDispatch } from "react-redux";
import { Breadcrumb, Button } from "antd";
import { Link } from "react-router-dom";
import { IoHomeOutline } from "react-icons/io5";
import UpdateProfileModal from "../../component/UpdateProfileModal";
import type { IUserProfile } from "../../apis/userAPI";

export default function ProfilePage() {
  const dispatch = useDispatch<AppDispatch>();
  const { user, loading } = useAppSelector((state) => state.authUserReducer);

  const [openModal, setOpenModal] = useState(false);
  const [isUpdate, setIsUpdate] = useState(false);

  useEffect(() => {
    dispatch(getProfile());
  }, []);

  const handleOpenCreate = () => {
    setIsUpdate(false);
    setOpenModal(true);
  };

  const handleOpenUpdate = () => {
    setIsUpdate(true);
    setOpenModal(true);
  };

  const handleCloseModal = () => setOpenModal(false);

  if (loading) return <p>Đang tải...</p>;

  return (
    <main className="container mx-auto p-4 max-w-5xl">
      {/* Breadcrumb */}
      <div className="bg-gray-200 text-black p-4 rounded-md mb-6">
        <Breadcrumb
          items={[
            {
              title: (
                <Link to="/">
                  <IoHomeOutline />
                </Link>
              ),
            },
            { title: "Thông Tin Cá Nhân" },
          ]}
        />
      </div>

      {!user ? (
        <div className="bg-white shadow-md rounded-xl p-8 text-center">
          <p className="text-lg mb-6">Bạn chưa có thông tin cá nhân.</p>
          <Button type="primary" onClick={handleOpenCreate}>
            Thêm thông tin
          </Button>
        </div>
      ) : (
        <div className="bg-white shadow-lg p-8 rounded-2xl flex flex-col md:flex-row gap-8 items-center md:items-start">
          {/* Avatar */}
          <div className="flex flex-col items-center">
            <div className="w-32 h-32 rounded-full bg-gray-300 flex items-center justify-center text-3xl font-bold text-white">
              {user.fullname?.charAt(0)}
            </div>
            <Button
              type="default"
              className="mt-4 w-32"
              onClick={handleOpenUpdate}
            >
              Cập nhật
            </Button>
          </div>

          {/* Info */}
          <div className="flex-1">
            <h2 className="text-3xl font-bold mb-6">Thông tin tài khoản</h2>

            <div className="space-y-4 text-lg">
              <p>
                <span className="font-semibold">Họ tên:</span> {user.fullname}
              </p>
              <p>
                <span className="font-semibold">Số điện thoại:</span>{" "}
                {user.phone}
              </p>
              <p>
                <span className="font-semibold">Địa chỉ:</span> {user.address}
              </p>
              <p>
                <span className="font-semibold">CCCD:</span> {user.cccd}
              </p>
            </div>
          </div>
        </div>
      )}

      {/* Modal */}
      <UpdateProfileModal
        open={openModal}
        isUpdate={isUpdate}
        currentProfile={isUpdate ? (user as IUserProfile) : undefined}
        onClose={handleCloseModal}
      />
    </main>
  );
}
