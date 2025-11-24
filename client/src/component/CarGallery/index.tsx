import React from "react";
import { Image } from "antd";
import { Swiper, SwiperSlide } from "swiper/react";
import "./style.scss";

interface CarGalleryProps {
  images: string[];
}

const CarGallery: React.FC<CarGalleryProps> = ({ images }) => {
  if (!images || images.length === 0) return null;

  const main = images[0];
  const subs = images.slice(1, 5);
  const extra = images.length - 5;

  return (
    <div className="w-full">
      {/* MOBILE SLIDER */}
      <div className="md:hidden">
        <Image.PreviewGroup>
          <Swiper spaceBetween={10} slidesPerView={1}>
            {images.map((img, i) => (
              <SwiperSlide key={i}>
                <Image
                  src={img}
                  alt={`car-${i}`}
                  className="rounded-xl w-full h-[260px] object-cover"
                  preview={true}
                  rootClassName="w-full"
                  style={{ width: "100%", height: 260 }}
                />
              </SwiperSlide>
            ))}
          </Swiper>
        </Image.PreviewGroup>
      </div>

      {/* DESKTOP GRID */}
      <div className="hidden md:grid grid-cols-3 gap-3">
        <Image.PreviewGroup>
          {/* Ảnh lớn */}
          <div className="col-span-2 w-full">
            <Image
              src={main}
              alt="car-main"
              className="rounded-xl w-full h-[400px] object-cover"
              rootClassName="w-full"
              style={{ width: "100%", height: 400 }}
              preview={true}
            />
          </div>

          {/* Ảnh nhỏ */}
          <div className="grid grid-cols-1 gap-3">
            {/* 2 ảnh trên */}
            <div className="grid grid-cols-2 gap-3">
              {subs.slice(0, 2).map((img, i) => (
                <Image
                  key={i}
                  src={img}
                  alt={`car-sub-${i}`}
                  className="rounded-xl w-full h-[190px] object-cover"
                  rootClassName="w-full"
                  style={{ width: "100%", height: 190 }}
                  preview={true}
                />
              ))}
            </div>

            {/* 2 ảnh dưới */}
            <div className="grid grid-cols-2 gap-3">
              {subs.slice(2, 4).map((img, i) => (
                <div key={i} className="relative">
                  <Image
                    src={img}
                    alt={`car-sub-${i + 2}`}
                    className="rounded-xl w-full h-[190px] object-cover"
                    rootClassName="w-full"
                    style={{ width: "100%", height: 190 }}
                    preview={true}
                  />
                  {i === 1 && extra > 0 && (
                    <div className="absolute inset-0 bg-black/50 flex items-center justify-center rounded-xl text-white text-2xl font-semibold">
                      +{extra}
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        </Image.PreviewGroup>
      </div>
    </div>
  );
};

export default CarGallery;
