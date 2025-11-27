import React, { useEffect, useState } from "react";
import { useDispatch } from "react-redux";
import { type AppDispatch, useAppSelector } from "../../redux/store/store";

import { fetchAllCate } from "../../redux/features/category/cateSlice";
import { fetchAllBrand } from "../../redux/features/brand/brandSlice";
import {
  fetchCarsByFilter,
  type ICarFilter,
} from "../../redux/features/car/carSlice";
import { useSearchParams } from "react-router-dom";

type FilterKey = "categories" | "brands" | "gear" | "fuel";

const SearchAndSort: React.FC = () => {
  const dispatch = useDispatch<AppDispatch>();

  const { cateList, loading: loadingCate } = useAppSelector(
    (state) => state.cateReducer
  );
  const { brandList, isloading: loadingBrand } = useAppSelector(
    (state) => state.brandReducer
  );

  // State lưu filter
  const [filters, setFilters] = useState<ICarFilter>({
    categories: [],
    brand: "",
    gear: [],
    fuel: [],
    sort: "", // "asc" | "desc"
  });

  const [searchParams] = useSearchParams();
  const brandFromURL = searchParams.get("brand") || "";

  useEffect(() => {
    if (brandFromURL) {
      setFilters((prev) => ({ ...prev, brand: brandFromURL }));
    }
  }, [brandFromURL]);

  // Lấy danh mục và hãng xe khi mount
  useEffect(() => {
    dispatch(fetchAllCate());
    dispatch(fetchAllBrand());
  }, [dispatch]);

  useEffect(() => {
    dispatch(fetchCarsByFilter(filters));
  }, [filters, dispatch]);

  // Hàm handle checkbox
  const handleCheck = (
    key: FilterKey,
    value: number | string,
    checked: boolean
  ) => {
    setFilters((prev) => {
      const list = new Set(prev[key] ?? []);
      if (checked) list.add(value);
      else list.delete(value);
      return { ...prev, [key]: Array.from(list) };
    });
  };

  // Hàm handle sort radio
  const handleSort = (value: "asc" | "desc") => {
    setFilters((prev) => ({ ...prev, sort: value }));
  };

  return (
    <div className="w-full bg-white shadow-md rounded p-4 h-[80vh] overflow-auto sticky top-20">
      <h3 className="text-lg font-bold mb-4">Bộ Lọc Tìm Kiếm</h3>

      {/* Danh Mục Xe */}
      <div className="mb-4">
        <h3 className="font-semibold mb-2">Danh Mục Xe</h3>
        {loadingCate && <p>Đang tải...</p>}
        <div className="flex flex-col gap-2">
          {cateList.map((cate) => (
            <label
              key={cate.id}
              className="flex items-center gap-2 cursor-pointer"
            >
              <input
                type="checkbox"
                checked={filters.categories?.includes(cate.id) ?? false}
                onChange={(e) =>
                  handleCheck("categories", cate.id, e.target.checked)
                }
              />
              <span>{cate.title}</span>
            </label>
          ))}
        </div>
      </div>

      {/* Hãng Xe */}
      <div className="mb-4">
        <h3 className="font-semibold mb-2">Hãng Xe</h3>
        {loadingBrand && <p>Đang tải...</p>}
        <div className="flex flex-col gap-2">
          {brandList.map((brand) => (
            <label
              key={brand.id}
              className="flex items-center gap-2 cursor-pointer"
            >
              <input
                type="radio"
                name="brand" // cùng name để radio nhóm
                value={brand.id}
                checked={filters.brand === brand.id} // chỉ chọn 1
                onChange={(e) =>
                  setFilters((prev) => ({
                    ...prev,
                    brand: e.target.value, // set giá trị brand được chọn
                  }))
                }
              />
              <span>{brand.title}</span>
            </label>
          ))}
        </div>
      </div>

      {/* Loại Xe */}
      <div className="mb-4">
        <h3 className="font-semibold mb-2">Loại Xe</h3>
        <div className="flex flex-col gap-2">
          <label className="flex items-center gap-2">
            <input
              type="checkbox"
              checked={filters.gear?.includes(1) ?? false}
              onChange={(e) => handleCheck("gear", 1, e.target.checked)}
            />
            Số Sàn
          </label>
          <label className="flex items-center gap-2">
            <input
              type="checkbox"
              checked={filters.gear?.includes(2) ?? false}
              onChange={(e) => handleCheck("gear", 2, e.target.checked)}
            />
            Số Tự Động
          </label>
        </div>
      </div>

      {/* Nhiên Liệu */}
      <div className="mb-4">
        <h3 className="font-semibold mb-2">Nhiên Liệu</h3>
        <div className="flex flex-col gap-2">
          <label className="flex items-center gap-2">
            <input
              type="checkbox"
              checked={filters.fuel?.includes(1) ?? false}
              onChange={(e) => handleCheck("fuel", 1, e.target.checked)}
            />
            Xăng
          </label>
          <label className="flex items-center gap-2">
            <input
              type="checkbox"
              checked={filters.fuel?.includes(2) ?? false}
              onChange={(e) => handleCheck("fuel", 2, e.target.checked)}
            />
            Điện
          </label>
          <label className="flex items-center gap-2">
            <input
              type="checkbox"
              checked={filters.fuel?.includes(3) ?? false}
              onChange={(e) => handleCheck("fuel", 3, e.target.checked)}
            />
            Dầu
          </label>
        </div>
      </div>

      {/* Sắp Xếp Giá */}
      <div className="mb-4">
        <h3 className="font-semibold mb-2">Sắp Xếp Theo Giá</h3>
        <div className="flex flex-col gap-2">
          <label className="flex items-center gap-2">
            <input
              type="radio"
              name="sort"
              checked={filters.sort === "asc"}
              onChange={() => handleSort("asc")}
            />
            Tăng Dần
          </label>
          <label className="flex items-center gap-2">
            <input
              type="radio"
              name="sort"
              checked={filters.sort === "desc"}
              onChange={() => handleSort("desc")}
            />
            Giảm Dần
          </label>
        </div>
      </div>
    </div>
  );
};

export default SearchAndSort;
