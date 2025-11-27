import { useAppSelector, type AppDispatch } from "../../redux/store/store";
import { useEffect, useState } from "react";
import { getProfile } from "../../redux/features/user/userSlice";
import { useDispatch } from "react-redux";
import { Breadcrumb, Button } from "antd";
import { Link } from "react-router-dom";
import { IoHomeOutline } from "react-icons/io5";
import UpdateProfileModal from "../../component/UpdateProfileModal";
import type { IUserProfile } from "../../redux/features/user/userSlice";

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

  if (loading) return <p className="text-center mt-10">Đang tải...</p>;

  const baseImgUrl = "http://localhost:3000/uploads/profile/"; // đường dẫn lưu ảnh backend trả về

  return (
    <main className="container mx-auto p-4 max-w-6xl">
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
        <div className="bg-white shadow-lg p-8 rounded-2xl flex flex-col md:flex-row gap-8 items-start">
          {/* Avatar */}
          <div className="flex flex-col items-center">
            {user.avatar ? (
              <img
                src={`${baseImgUrl}${user.avatar}`}
                alt="avatar"
                className="w-32 h-32 rounded-full object-cover border"
              />
            ) : (
              <div className="w-32 h-32 rounded-full bg-gray-400 flex items-center justify-center text-4xl font-bold text-white">
                {user.fullname?.charAt(0)}
              </div>
            )}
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
            <div className="flex justify-between">
              <h2 className="text-3xl font-bold mb-6">Thông tin tài khoản</h2>
              {user.status === 0 ? (
                <span className="rounded-4xl border text-black border-solid bg-gray-200 content-center w-3xs text-center">
                  Đang Xác Thực
                </span>
              ) : user.status === 1 ? (
                <span className="rounded-4xl border text-black border-solid bg-green-500 content-center w-3xs text-center">
                  Đã Xác Thực
                </span>
              ) : (
                <span className="rounded-4xl border text-black border-solid bg-orange-500 content-center w-3xs text-center">
                  Đã Khóa
                </span>
              )}
            </div>

            <div className="space-y-3 text-lg">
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

            {/* Hình ảnh CCCD và bằng lái */}
            <div className="mt-6 space-y-6">
              {/* CCCD */}
              <div>
                <p className="font-semibold mb-2">Căn Cước Công Dân</p>
                <div className="flex gap-4">
                  {/* Mặt trước */}
                  <div className="flex-1 flex flex-col items-center">
                    {user.cccd_front ? (
                      <img
                        src={`${baseImgUrl}${user.cccd_front}`}
                        alt="cccd_front"
                        className="w-70 h-32 object-cover rounded-md border"
                      />
                    ) : (
                      <div className="w-70 h-32 bg-gray-200 flex items-center justify-center text-gray-500 rounded-md">
                        Chưa có
                      </div>
                    )}
                    <span className="mt-1 text-sm text-gray-600">
                      Mặt trước
                    </span>
                  </div>

                  {/* Mặt sau */}
                  <div className="flex-1 flex flex-col items-center">
                    {user.cccd_back ? (
                      <img
                        src={`${baseImgUrl}${user.cccd_back}`}
                        alt="cccd_back"
                        className="w-70 h-32 object-cover rounded-md border"
                      />
                    ) : (
                      <div className="w-70 h-32 bg-gray-200 flex items-center justify-center text-gray-500 rounded-md">
                        Chưa có
                      </div>
                    )}
                    <span className="mt-1 text-sm text-gray-600">Mặt sau</span>
                  </div>
                </div>
              </div>

              {/* Bằng lái */}
              <div>
                <p className="font-semibold mb-2">Bằng Lái</p>
                <div className="flex gap-4">
                  {/* Mặt trước */}
                  <div className="flex-1 flex flex-col items-center">
                    {user.license_front ? (
                      <img
                        src={`${baseImgUrl}${user.license_front}`}
                        alt="license_front"
                        className="w-70 h-32 object-cover rounded-md border"
                      />
                    ) : (
                      <div className="w-70 h-32 bg-gray-200 flex items-center justify-center text-gray-500 rounded-md">
                        Chưa có
                      </div>
                    )}
                    <span className="mt-1 text-sm text-gray-600">
                      Mặt trước
                    </span>
                  </div>

                  {/* Mặt sau */}
                  <div className="flex-1 flex flex-col items-center">
                    {user.license_back ? (
                      <img
                        src={`${baseImgUrl}${user.license_back}`}
                        alt="license_back"
                        className="w-70 h-32 object-cover rounded-md border"
                      />
                    ) : (
                      <div className="w-70 h-32 bg-gray-200 flex items-center justify-center text-gray-500 rounded-md">
                        Chưa có
                      </div>
                    )}
                    <span className="mt-1 text-sm text-gray-600">Mặt sau</span>
                  </div>
                </div>
              </div>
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
