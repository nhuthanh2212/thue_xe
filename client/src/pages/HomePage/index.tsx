import React, { useEffect, useState } from "react";
import { ChevronDown } from "lucide-react";
import { Button, Carousel } from "antd";
import Sidebar from "../../component/Sidebar";
import Car from "../../component/Car";

import { useDispatch } from "react-redux";

import {
  fetchAllCar,
  fetchTopCars,
  loadMoreCar,
  loadMoreTopCar,
  type ICar,
} from "../../redux/features/car/carSlice";
import { type AppDispatch, useAppSelector } from "../../redux/store/store";

import {
  fetchAllBanner,
  type IBanner,
} from "../../redux/features/banner/bannerSlice";
import { Link, useNavigate } from "react-router-dom";
import { fetchAllBrand } from "../../redux/features/brand/brandSlice";

const faqs = [
  {
    question: "Tại sao tôi nên chọn thuê xe tự lái BonbonCar?",
    answer:
      "Vì BonbonCar cung cấp xe đa dạng, thủ tục nhanh chóng, giá tốt và dịch vụ hỗ trợ 24/7.",
  },
  {
    question: "Thủ tục cho thuê xe ô tô tự lái bao gồm những gì?",
    answer: `1️⃣ Bằng lái trên 1 năm.
2️⃣ CCCD và bằng lái xe.
3️⃣ Giữ chỗ 500.000đ.
4️⃣ Khi nhận xe, thanh toán tiền thuê + cọc 10 triệu (xe thường) hoặc 30 triệu (cao cấp).`,
  },
  {
    question: "Đặt cọc xe máy và thủ tục hoàn cọc ra sao?",
    answer:
      "Khi trả xe đúng tình trạng và thời gian, BonbonCar sẽ hoàn cọc ngay trong ngày.",
  },
  {
    question: "Vị trí nhận xe tại đâu?",
    answer:
      "Khách hàng có thể nhận xe tại nhà hoặc điểm giao dịch của BonbonCar.",
  },
  {
    question: "Tôi có phải nhận và trả xe đúng giờ?",
    answer:
      "Có, việc nhận và trả xe đúng giờ giúp đảm bảo lịch đặt xe cho khách hàng tiếp theo.",
  },
  {
    question: "Tôi có cần vệ sinh hay đổ xăng khi trả xe?",
    answer: "Bạn nên vệ sinh và đổ xăng đầy như lúc nhận xe để tránh phụ phí.",
  },
  {
    question: "Trường hợp xe xảy ra sự cố tôi cần làm gì?",
    answer:
      "Bạn hãy liên hệ ngay tổng đài hỗ trợ BonbonCar để được hướng dẫn xử lý nhanh nhất.",
  },
];

const HomePage: React.FC = () => {
  const navigate = useNavigate();
  const dispath = useDispatch<AppDispatch>();

  const topCars: ICar[] = useAppSelector((state) => state.carReducer.topCar);
  const cars: ICar[] = useAppSelector((state) => state.carReducer.carList);
  const brands = useAppSelector((state) => state.brandReducer.brandList);

  const carpag = useAppSelector((state) => state.carReducer.pagination);
  const topCarPag = useAppSelector(
    (state) => state.carReducer.topCarPagination
  );
  const isLoading: boolean = useAppSelector(
    (state) => state.carReducer.loading
  );

  const banners: IBanner[] = useAppSelector(
    (state) => state.bannerReducer.bannerList
  );
  const isLoadingBanner: boolean = useAppSelector(
    (state) => state.bannerReducer.loading
  );

  const [openIndex, setOpenIndex] = useState<number | null>(null);

  useEffect(() => {
    dispath(fetchAllBanner());
    dispath(
      fetchTopCars({ _page: topCarPag.curPage, _limit: topCarPag.limit })
    );
    dispath(fetchAllCar({ _page: carpag.curPage, _limit: carpag.limit }));
  }, [topCarPag.limit, carpag.limit, dispath]);

  const handleLoadmoreTopCar = () => {
    dispath(
      loadMoreTopCar({ _page: topCarPag.curPage + 1, _limit: topCarPag.limit })
    );
  };

  const handleLoadmoreCar = () => {
    dispath(loadMoreCar({ _page: carpag.curPage + 1, _limit: carpag.limit }));
  };

  useEffect(() => {
    dispath(fetchAllBrand());
  }, []);

  const imgURL = "http://localhost:3000/uploads";
  return (
    <main className="container mx-auto ">
      <div className="  md:flex-row md:gap-6">
        <Sidebar />

        <aside className="w-full  mt-4 ">
          <Carousel autoplay autoplaySpeed={5000} effect="fade">
            {isLoadingBanner ? (
              <div>...Loading </div>
            ) : (
              banners.map((banner) => (
                <Link key={banner.id} to="/tim-xe">
                  <div>
                    <div
                      className="relative h-56 sm:h-72 md:h-96 lg:h-[600px] rounded-lg overflow-hidden shadow-md"
                      style={{
                        backgroundImage: `url(${imgURL}/banner/${banner.thumbnail})`,
                        backgroundSize: "cover",
                        backgroundPosition: "center",
                      }}
                    >
                      <div className="absolute inset-0 bg-black/30 flex flex-col justify-center items-start p-4 md:p-8 text-white">
                        <h2 className="text-lg md:text-3xl font-bold">
                          {banner.title}
                        </h2>
                      </div>
                    </div>
                  </div>
                </Link>
              ))
            )}
          </Carousel>
        </aside>
      </div>
      <section className=" mx-auto mt-8 md:mt-10 p-[10px]">
        {/* Tiêu đề */}
        <h2 className="text-center text-red-600 text-2xl md:text-3xl font-bold mb-6">
          🚗 XE HOT
        </h2>

        {/* Grid hiển thị xe */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-6 w-full">
          {isLoading ? (
            <div>...Loading </div>
          ) : Array.isArray(topCars) ? (
            topCars.map((carItem) => (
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
            <p className="text-red-500 text-2xl"> Không Có Xe</p>
          )}
        </div>
        <div className="mt-6 text-center">
          {topCars?.length && topCarPag.hasMore && (
            <button
              className="bg-gray-800 text-white py-2 px-6 rounded cursor-pointer hover:bg-gray-900 transition-colors ducation-300"
              onClick={handleLoadmoreTopCar}
            >
              Xem Thêm
            </button>
          )}
        </div>
      </section>
      <section className=" mx-auto mt-8 md:mt-10 p-[10px]">
        {/* Tiêu đề */}
        <h2 className="text-center text-red-600 text-2xl md:text-3xl font-bold mb-6">
          🚗 TẤT CẢ CÁC XE
        </h2>

        {/* Grid hiển thị xe */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-6 w-full">
          {isLoading ? (
            <div>...Loading </div>
          ) : Array.isArray(cars) ? (
            cars.map((carItem) => (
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
            <p className="text-red-500 text-2xl"> Không Có Xe</p>
          )}
        </div>

        <div className="mt-6 text-center">
          {cars?.length && carpag.hasMore && (
            <button
              className="bg-gray-800 text-white py-2 px-6 rounded cursor-pointer hover:bg-gray-900 transition-colors ducation-300"
              onClick={handleLoadmoreCar}
            >
              Xem Thêm
            </button>
          )}
        </div>
      </section>
      <section className="w-full container mx-auto mt-10 px-4 p-10">
        <h2 className="text-center text-red-600 text-2xl md:text-3xl font-bold mb-6">
          🚗 TẤT CẢ HÃNG XE
        </h2>

        <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-6 gap-4 place-items-center">
          {brands.map((brand) => (
            <img
              key={brand.id}
              src={`${imgURL}/brand/${brand.thumbnail}`}
              className="w-full h-20 sm:h-24 md:h-28 object-contain rounded"
              alt={brand.title}
              onClick={() => navigate(`/tim-xe?brand=${brand.id}`)}
            />
          ))}
        </div>
      </section>

      <section className="w-full container mx-auto mt-10 px-4">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-y-4">
          <div className="col-span-1 md:col-span-2">
            <img src="/image-car.jpg" alt="" />
          </div>
          <div className="col-span-1 px-10 flex flex-col justify-center">
            <h2 className="text-3xl font-bold text-primary">
              1000+ xe và hơn thế nữa
            </h2>
            <p className="text-2xl font-medium">Hãy trải nghiệm hôm nay!</p>

            <Link to="/tim-xe">
              <Button
                className="mt-5 ml-5 px-4 py-2 text-md rounded-md"
                color="cyan"
                variant="solid"
              >
                Tim Xe
              </Button>
            </Link>
          </div>
        </div>
      </section>

      <section className="w-full  mx-auto mt-20 px-4">
        <div className="relative rounded-2xl overflow-hidden h-[480px] md:h-[380px] shadow-lg">
          <img
            src="/image-shadown.jpg"
            alt="Banner"
            className="absolute inset-0 w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-black/50 flex flex-col items-center justify-center text-center px-6 md:px-20">
            <h2 className="text-3xl md:text-4xl font-extrabold text-white mb-10 drop-shadow-lg">
              3 Bước đặt xe dễ dàng
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-10 w-full">
              {/* Bước 1 */}
              <div className="flex flex-col items-center text-white p-4 bg-white/10 backdrop-blur-sm rounded-xl hover:bg-white/20 transition-all duration-300">
                <img
                  src="/benefit-1.jpg"
                  alt="Bước 1"
                  className="w-20 h-20 rounded-full object-cover shadow-md mb-3"
                />
                <p className="font-semibold text-lg">
                  1. Chọn và giữ chỗ với hàng trăm xe
                </p>
              </div>

              {/* Bước 2 */}
              <div className="flex flex-col items-center text-white p-4 bg-white/10 backdrop-blur-sm rounded-xl hover:bg-white/20 transition-all duration-300">
                <img
                  src="/benefit-2.jpg"
                  alt="Bước 2"
                  className="w-20 h-20 rounded-full object-cover shadow-md mb-3"
                />
                <p className="font-semibold text-lg">
                  2. Thủ tục qua app nhanh gọn
                </p>
              </div>

              {/* Bước 3 */}
              <div className="flex flex-col items-center text-white p-4 bg-white/10 backdrop-blur-sm rounded-xl hover:bg-white/20 transition-all duration-300">
                <img
                  src="/benefit-3.jpg"
                  alt="Bước 3"
                  className="w-20 h-20 rounded-full object-cover shadow-md mb-3"
                />
                <p className="font-semibold text-lg">
                  3. Chủ động nhận xe mọi lúc mọi nơi
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="w-full  mx-auto mt-20 px-4 md:px-8">
        <h2 className="text-3xl font-extrabold text-center mb-10 text-gray-800">
          Câu hỏi thường gặp
        </h2>

        <div className="max-w-3xl mx-auto divide-y divide-gray-200 rounded-xl bg-white shadow-md">
          {faqs.map((faq, index) => (
            <div key={index} className="p-4">
              <button
                onClick={() => setOpenIndex(openIndex === index ? null : index)}
                className="w-full flex justify-between items-center text-left font-semibold text-gray-800 hover:text-blue-600 transition-all"
              >
                <span>{faq.question}</span>
                <ChevronDown
                  className={`w-5 h-5 transform transition-transform duration-300 ${
                    openIndex === index ? "rotate-180 text-blue-600" : ""
                  }`}
                />
              </button>

              <div
                className={`transition-all overflow-hidden text-gray-600 text-sm leading-relaxed ${
                  openIndex === index
                    ? "max-h-40 mt-2 opacity-100"
                    : "max-h-0 opacity-0"
                }`}
              >
                <p className="whitespace-pre-line">{faq.answer}</p>
              </div>
            </div>
          ))}
        </div>
      </section>
    </main>
  );
};

export default HomePage;
