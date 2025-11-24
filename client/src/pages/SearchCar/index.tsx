import React, { useEffect } from "react";
import { Breadcrumb, Pagination } from "antd";
import Car from "../../component/Car";
import SearchAndSort from "../../component/SearchAndSort";
import Sidebar from "../../component/Sidebar";

import { Link } from "react-router-dom";
import { type AppDispatch, useAppSelector } from "../../redux/store/store";
import {
  fetchCarsByFilter,
  type ICar,
} from "../../redux/features/car/carSlice";
import { useDispatch } from "react-redux";

const SearchCar: React.FC = () => {
  const dispatch = useDispatch<AppDispatch>();

  const cars: ICar[] = useAppSelector((state) => state.carReducer.carList);
  const isLoading: boolean = useAppSelector(
    (state) => state.carReducer.loading
  );
  const pagination = useAppSelector(
    (state) => state.carReducer.searchpagination
  );
  const handlePageChange = (page: number) => {
    dispatch(fetchCarsByFilter({ page }));
  };

  useEffect(() => {
    dispatch(fetchCarsByFilter({ page: 1 }));
  }, [dispatch]);
  return (
    <main className="container mx-auto ">
      <Sidebar />
      <div className="bg-gray-200 text-black mt-[150px] p-4 rounded-md">
        <Breadcrumb
          items={[
            { title: <Link to="/">Trang Chủ</Link> },
            { title: "Tim Xe" },
          ]}
        />
      </div>

      <section className="container mx-auto mt-3 p-2 ">
        <div className="flex flex-col md:flex-row gap-4 w-full">
          {/* Search and Sort - chiếm 3/12 */}
          <div className="w-full md:w-2/12">
            <SearchAndSort />
          </div>

          {/* Grid hiển thị xe - chiếm 9/12 */}
          <div className="w-full md:w-10/12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {isLoading ? (
              <div>...Loading </div>
            ) : cars.length > 0 ? (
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
              <div className="col-span-full text-center py-10">
                <h2>Không có xe bạn muốn tìm 😢</h2>
              </div>
            )}
          </div>
        </div>

        {pagination.total > 0 && (
          <div className="flex justify-center mt-4">
            <Pagination
              current={pagination.curPage}
              total={pagination.total}
              pageSize={pagination.limit}
              onChange={handlePageChange}
              showSizeChanger={false}
            />
          </div>
        )}
      </section>
    </main>
  );
};

export default SearchCar;
