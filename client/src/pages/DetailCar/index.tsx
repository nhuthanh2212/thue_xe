import React, { useEffect, useState } from "react";
import { Avatar, Breadcrumb, Carousel, List, Rate, Table } from "antd";
import { IoHomeOutline } from "react-icons/io5";
import { SiGooglemaps } from "react-icons/si";
import dayjs, { Dayjs } from "dayjs";
import { FaCalendarAlt } from "react-icons/fa";
import { Link, useLocation, useNavigate } from "react-router-dom";
import CarGallery from "../../component/CarGallery";
import { useParams } from "react-router-dom";
import { useDispatch } from "react-redux";
import { useAppSelector, type AppDispatch } from "../../redux/store/store";
import {
  fetchLoadMoreComment,
  getCarBySlug,
} from "../../redux/features/car/carSlice";
import BookingTimeModal from "../../component/BookingTimeModal";
import AddressModal from "../../component/AddressModal";
import { saveBookingInfo } from "../../redux/features/booking/bookingSlice";
import Car from "../../component/Car";

import { BiCategoryAlt } from "react-icons/bi";
import { PiArmchair, PiEngine } from "react-icons/pi";
import { TbBrandAdobe } from "react-icons/tb";
import { BsFuelPump } from "react-icons/bs";
import { FaTruckMonster } from "react-icons/fa";
import { toast } from "react-toastify";

const formatter = new Intl.NumberFormat("vi-VN", {
  style: "currency",
  currency: "VND",
  minimumFractionDigits: 0,
});

// Type dữ liệu từ modal
export interface BookingDataFromModal {
  pickupDate: string;
  pickupTime: string;
  returnDate: string;
  returnTime: string;
  days: number;
  total: number;
  address: string;
  vat: number;
  totalWithVat: number;
  deposit: number;
  giuCho: number;
}

// Type BookingInfo đầy đủ
export interface BookingInfo extends BookingDataFromModal {
  carId: string;
  carSlug: string;
  carName: string;
  pricePerDay: number;
  thumbnail: string;
}

interface DataType {
  key: string;
  term: string;
  value: string;
  le: string;
}

const columns = [
  { title: "", dataIndex: "term", key: "term" },
  { title: "Ngày thường", dataIndex: "value", key: "value" },
  { title: "Ngày lễ, Tết", dataIndex: "le", key: "le" },
];

const data: DataType[] = [
  {
    key: "1",
    term: "Hoàn 100% tiền giữ chỗ",
    value: "Trước chuyến đi > 10 ngày",
    le: "Không áp dụng",
  },
  {
    key: "2",
    term: "Hoàn 30% tiền giữ chỗ",
    value: "Trước chuyến đi > 5 ngày",
    le: "Trước chuyến đi > 30 ngày",
  },
  {
    key: "3",
    term: "Không Hoàn tiền giữ chỗ",
    value: "Trong vòng 5 ngày trước chuyến đi",
    le: "Trong vòng 30 ngày trước chuyến đi",
  },
];

const DetailCar: React.FC = () => {
  const user = useAppSelector((state) => state.authUserReducer.user);

  const [bookingData, setBookingData] = useState<BookingInfo | null>(null);

  const [loadingComments, setLoadingComments] = useState(false);

  const commentpagination = useAppSelector(
    (state) => state.carReducer.commentpagination
  );

  const navigate = useNavigate();
  const dispatch = useDispatch<AppDispatch>();
  const { detailcar, relatedCars, loading } = useAppSelector(
    (state) => state.carReducer
  );

  const { slug } = useParams();
  const location = useLocation();

  // Lấy ngày từ query params
  const searchParams = new URLSearchParams(location.search);
  const pickupParam = searchParams.get("pickup");
  const returnParam = searchParams.get("returnDate");

  const defaultPickup: Dayjs = pickupParam ? dayjs(pickupParam) : dayjs();
  const defaultReturn: Dayjs = returnParam
    ? dayjs(returnParam)
    : dayjs().add(1, "day");

  const [pickupDate, setPickupDate] = useState<Dayjs>(defaultPickup);
  const [returnDate, setReturnDate] = useState<Dayjs>(defaultReturn);

  const pickuptime1 = defaultPickup.format("HH:mm");
  const returntime1 = defaultReturn.format("HH:mm");

  const [openTimeModal, setOpenTimeModal] = useState(false);
  const [address, setAddress] = useState<string>("");
  const [openAddressModal, setOpenAddressModal] = useState(false);

  useEffect(() => {
    if (slug) dispatch(getCarBySlug(slug));
  }, [slug]);

  if (loading || !detailcar)
    return <h1 className="text-center my-10">Đang tải dữ liệu xe...</h1>;

  const getDays = () => {
    const diff = returnDate.diff(pickupDate, "day") + 1;
    return diff > 0 ? diff : 0;
  };

  const days = getDays();
  const total = days * detailcar.price;
  const vat = total * 0.1; // 10%
  const totalWithVat = total + vat;
  const deposit = 50;
  const giuCho = 5000;

  const handleBookingConfirm = (data: BookingDataFromModal) => {
    const bookingWithCar: BookingInfo = {
      ...data,
      address,
      vat,
      totalWithVat,
      deposit,
      giuCho,
      carId: detailcar.id.toString(),
      carSlug: detailcar.slug,
      carName: detailcar.carName,
      pricePerDay: detailcar.price,
      thumbnail: detailcar.thumbnail,
    };

    setBookingData(bookingWithCar);
    setPickupDate(dayjs(data.pickupDate));
    setReturnDate(dayjs(data.returnDate));

    dispatch(saveBookingInfo(bookingWithCar));
    setOpenTimeModal(false);
  };

  const handleLoadMoreComment = async () => {
    if (!detailcar) return;

    setLoadingComments(true);

    try {
      await dispatch(
        fetchLoadMoreComment({
          slug: detailcar.slug,
          page: commentpagination.curPage + 1, // lấy page hiện tại + 1
          limit: commentpagination.limit,
        })
      ).unwrap();
    } finally {
      setLoadingComments(false);
    }
  };

  return (
    <main className="container mx-auto">
      <div className="bg-gray-200 text-black p-4 rounded-md">
        <Breadcrumb
          items={[
            {
              title: (
                <Link to="/">
                  <IoHomeOutline />
                </Link>
              ),
            },
            { title: <Link to="/tim-xe">Tìm Xe</Link> },
            { title: detailcar.carName },
          ]}
        />
      </div>

      <section className="mx-auto p-[10px]">
        <CarGallery
          images={[
            `http://localhost:3000${detailcar.thumbnail}`,
            ...(detailcar.CarImages?.map(
              (img) => `http://localhost:3000/uploads/cars/${img.thumbnail}`
            ) || []),
          ]}
        />
      </section>

      <section className="mx-auto p-4 max-w-7xl">
        <div className="flex flex-col md:flex-row gap-6 w-full">
          {/* Left */}
          <div className="md:w-3/5 w-full space-y-6">
            <h2 className="text-2xl font-semibold">{detailcar.carName}</h2>
            <Rate
              allowHalf
              defaultValue={detailcar.star.rating}
              className="mt-1"
            />
            <p>
              Lượt Đánh Giá: <span>{detailcar.star.soluot}</span>
            </p>

            {/* Thông tin xe */}
            <div className="space-y-2">
              <h3 className="text-xl font-semibold">Đặc Điểm</h3>
              <div className="grid grid-cols-2 gap-4 text-gray-700">
                <div className="flex items-center text-base">
                  <span className="mr-2 text-green-500">
                    <BiCategoryAlt />
                  </span>
                  <h4 className="text-black">{detailcar.Category.title}</h4>
                </div>
                <div className="flex items-center text-base">
                  <span className="mr-2 text-green-500">
                    <TbBrandAdobe />
                  </span>
                  <h4>{detailcar.Brand.title}</h4>
                </div>

                <div className="flex items-center text-base">
                  <span className="mr-2 text-green-500">
                    <PiArmchair />
                  </span>
                  <h4> {detailcar.socho}</h4>
                </div>
                <div className="flex items-center text-base">
                  <span className="mr-2 text-green-500">
                    <PiEngine />
                  </span>
                  <h4>{detailcar.loaiXe === 1 ? "Số Sàn" : "Tự Động"}</h4>
                </div>
                <div className="flex items-center text-base">
                  <span className="mr-2 text-green-500">
                    <BsFuelPump />
                  </span>
                  <h4>
                    {detailcar.nhienLieu === 1
                      ? "Xăng"
                      : detailcar.nhienLieu === 2
                      ? "Điện"
                      : detailcar.nhienLieu === 3
                      ? "Dầu"
                      : ""}
                  </h4>
                </div>
                <div className="flex items-center text-base">
                  <span className="mr-2 text-green-500">
                    <FaTruckMonster />
                  </span>
                  <h4>Tiêu Hao</h4>
                </div>
              </div>
            </div>

            <div className="space-y-2">
              <h3 className="text-xl font-semibold">Mô Tả</h3>
              <p className="text-gray-600">{detailcar.description}</p>
            </div>

            <div className="space-y-2">
              <h3 className="text-xl font-semibold">Nội Dung</h3>
              <p className="text-gray-600">{detailcar.content}</p>
            </div>

            <div className="space-y-2">
              <h3 className="text-xl font-semibold">Điều Khoản</h3>
              <Table<DataType>
                columns={columns}
                dataSource={data}
                pagination={false}
              />
            </div>
            <div className="space-y-2 ">
              <h3 className="text-xl font-semibold">Bình Luận</h3>
              <div>
                {loading ? (
                  <div>Loading....</div>
                ) : (
                  <List
                    itemLayout="horizontal"
                    dataSource={detailcar.comment} // danh sách comment từ backend
                    loading={loading} // Antd List có prop loading
                    renderItem={(item, index) => (
                      <List.Item>
                        <List.Item.Meta
                          avatar={
                            <Avatar
                              src={`https://api.dicebear.com/7.x/miniavs/svg?seed=${index}`}
                            />
                          }
                          title={item.Information.fullName}
                          description={item.content}
                        />
                      </List.Item>
                    )}
                  />
                )}
              </div>
              {detailcar.comment &&
                detailcar.comment.length > 0 &&
                detailcar.comment.length <= 5 &&
                commentpagination.hasMore && (
                  <div className="mt-6 text-center">
                    <button
                      className="bg-gray-800 text-white py-2 px-6 rounded cursor-pointer hover:bg-gray-900 transition-colors duration-300"
                      onClick={handleLoadMoreComment}
                      disabled={loadingComments}
                    >
                      Xem Thêm
                    </button>
                  </div>
                )}
            </div>
          </div>

          {/* Right */}
          <div className="md:w-2/5 w-full bg-gray-50 rounded-xl p-4 space-y-4 shadow">
            <h3 className="text-xl font-semibold">
              Giá Xe: {formatter.format(detailcar.price).replace("VNĐ", "đ")} /
              ngày
            </h3>

            <button
              className="w-full  text-black border border-red-500 py-2 rounded-lg  transition"
              onClick={() => setOpenTimeModal(true)}
            >
              <div className="flex p-2">
                <div className="text-green-300  p-3">
                  <FaCalendarAlt className="w-5 h-5" />
                </div>
                <div className="flex flex-col">
                  <p className="text-xs">thời gian thuê</p>
                  <p>
                    {pickupDate && returnDate
                      ? `${pickupDate.format(
                          "DD/MM/YYYY"
                        )} Đến ${returnDate.format("DD/MM/YYYY")}`
                      : "Chọn ngày thuê"}
                  </p>
                </div>
              </div>
            </button>

            <BookingTimeModal
              open={openTimeModal}
              onClose={() => setOpenTimeModal(false)}
              pricePerDay={detailcar.price}
              pickupDate={pickupDate}
              returnDate={returnDate}
              bookings={detailcar.Bookings || []}
              onConfirm={handleBookingConfirm}
            />
            <button
              className="w-full  text-black border border-green-500 py-2 rounded-lg  transition"
              onClick={() => setOpenAddressModal(true)}
            >
              <div className="flex p-2">
                <div className="text-green-300  p-3">
                  <SiGooglemaps className="w-5 h-5" />
                </div>
                <div className="flex-col">
                  <p className="text-xs">Địa Chỉ Nhận Xe</p>
                  <p className="text-sm text-gray-700">
                    {address || "Chưa Có Địa Chỉ Nhận Xe"}
                  </p>
                </div>
              </div>
            </button>

            <AddressModal
              open={openAddressModal}
              onClose={() => setOpenAddressModal(false)}
              onSelect={(addr: string) => setAddress(addr)}
            />

            <div className="text-gray-700 space-y-1 flex justify-between pr-7 pl-5 border-b-1 border-black-100">
              <p>Số ngày: </p>
              <p>{bookingData?.days || 2} Ngày</p>
            </div>
            <div className="text-gray-700 space-y-1 flex justify-between pr-7 pl-5 border-b-1 border-black-100">
              <p>Phí Thuê Xe:</p>
              <p>
                {bookingData?.total.toLocaleString() || total.toLocaleString()}{" "}
                đ
              </p>
            </div>
            <div className="text-gray-700 space-y-1 flex justify-between pr-7 pl-5 border-b-1 border-black-100">
              <p>Thuế VAT (10%):</p>
              <p>{vat.toLocaleString()} đ</p>
            </div>
            <div className="text-gray-700 space-y-1 flex justify-between pr-7 pl-5 border-b-1 border-black-100">
              <p>Tổng cộng tiền thuê:</p>
              <p className="text-red-500">{totalWithVat.toLocaleString()} đ</p>
            </div>
            <div className="text-gray-700 space-y-1">
              <div className=" flex justify-between pr-7 pl-5 ">
                <p>Tiền Giữ Chỗ:</p>
                <p>{giuCho.toLocaleString()} đ</p>
              </div>
              <p className="text-xs">
                Tiền giữ chỗ không phải phụ phí và sẽ được hoàn lại sau chuyến
                đi. Lưu ý: Tham khảo chính sách hoàn giữ chỗ khi huỷ chuyến.
              </p>
            </div>
            <div className="text-gray-700 space-y-1">
              <div className=" flex justify-between pr-7 pl-5 ">
                <p>Tiền Cọc:</p>
                <p>{deposit.toLocaleString()} đ</p>
              </div>
              <p className="text-xs">
                Thanh toán khi nhận xe và kiểm tra xe, không nhận cọc xe máy.
              </p>
              <p className="text-xs">
                Lưu ý: Mức cọc sẽ cao hơn đối với bằng lái mới được cấp dưới 1
                năm, liên hệ CSKH để biết thêm chi tiết.
              </p>
            </div>
            <button
              className="w-full bg-green-600 text-white py-3 rounded-lg hover:bg-green-700 transition font-semibold"
              onClick={() => {
                if (!address) return toast("Bạn Chưa Chọn Địa Chỉ Thuê Xe!");
                if (user?.status === -1)
                  return toast("Tài Khoản Của Bạn Đã Bị Khóa");
                if (user?.status === 0)
                  return toast("Tài Khoản Của Bạn Chưa Được Kích Hoạt");
                const finalBooking: BookingInfo = bookingData || {
                  pickupDate: pickupDate.format("YYYY-MM-DD"),
                  pickupTime: pickuptime1, // giá trị mặc định
                  returnDate: returnDate.format("YYYY-MM-DD"),
                  returnTime: returntime1, // giá trị mặc định
                  days,
                  total,
                  vat,
                  totalWithVat,
                  deposit,
                  giuCho,
                  address,
                  carId: detailcar.id.toString(),
                  carSlug: detailcar.slug,
                  carName: detailcar.carName,
                  pricePerDay: detailcar.price,
                  thumbnail: detailcar.thumbnail,
                };

                dispatch(saveBookingInfo(finalBooking));

                navigate("/thanh-toan");
              }}
            >
              Thuê Xe
            </button>
          </div>
        </div>
      </section>
      <section className="mx-auto p-4 w-full">
        <div className="text-2xl font-bold mb-4">
          <h2>Xe Liên Quan</h2>
        </div>

        <Carousel
          dots={false}
          slidesToShow={5}
          slidesToScroll={1}
          infinite={relatedCars.length > 5}
          arrows={true}
          responsive={[
            { breakpoint: 1280, settings: { slidesToShow: 5 } },
            { breakpoint: 1024, settings: { slidesToShow: 4 } },
            { breakpoint: 768, settings: { slidesToShow: 3 } },
            { breakpoint: 640, settings: { slidesToShow: 2 } },
            { breakpoint: 0, settings: { slidesToShow: 1 } },
          ]}
        >
          {loading ? (
            <div>...Loading </div>
          ) : Array.isArray(relatedCars) && relatedCars.length > 0 ? (
            relatedCars.map((carItem) => (
              <Car
                key={carItem.id}
                slug={carItem.slug}
                carName={carItem.carName}
                carPrice={carItem.price}
                so_cho={carItem.socho}
                loaixe={carItem.loaiXe}
                nhien_lieu={carItem.nhienLieu}
                thumbnail={carItem.thumbnail}
              />
            ))
          ) : (
            <div>Không có xe liên quan</div>
          )}
        </Carousel>
      </section>
    </main>
  );
};

export default DetailCar;
