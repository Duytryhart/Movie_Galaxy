import React, { useState, useEffect } from "react";
import { useSelector, useDispatch } from "react-redux";
import { fetchcarouseMovie } from "./slice";

export default function Carousel({ isDarkMode = false }) {
  const dispatch = useDispatch();
  const { data: banners, loading } = useSelector((state) => state.carousel);
  const [currentSlide, setCurrentSlide] = useState(0);

  // Gọi API khi component mount
  useEffect(() => {
    dispatch(fetchcarouseMovie());
  }, [dispatch]);

  // Tự động chuyển slide mỗi 5s
  useEffect(() => {
    if (!banners || banners.length === 0) return;
    const interval = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % banners.length);
    }, 5000);

    return () => clearInterval(interval);
  }, [banners]);

  const goToSlide = (index) => setCurrentSlide(index);
  const goToPrevious = () =>
    setCurrentSlide((prev) => (prev - 1 + banners.length) % banners.length);
  const goToNext = () =>
    setCurrentSlide((prev) => (prev + 1) % banners.length);

  if (loading) return <div className="text-center p-6">Loading...</div>;
  if (!banners || banners.length === 0) return <div className="text-center p-6">No data</div>;

  return (
    <section className="relative transition-colors duration-300 bg-white">
      <div className="relative h-96 md:h-[600px] overflow-hidden">
        {/* Slides */}
        <div className="relative w-full h-full">
          {banners.map((banner, index) => (
            <div
              key={banner.maBanner}
              className={`absolute inset-0 transition-all duration-700 ease-in-out ${
                index === currentSlide ? "opacity-100 z-10" : "opacity-0 z-0"
              }`}
            >
              <div className="absolute inset-0">
                <img
                  src={banner.hinhAnh}
                  alt={`Banner ${banner.maBanner}`}
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-r from-black/60 via-black/30 to-transparent"></div>
              </div>
            </div>
          ))}
        </div>

        {/* Navigation */}
        <button
          onClick={goToPrevious}
          className="absolute left-4 top-1/2 transform -translate-y-1/2 z-30 flex items-center justify-center w-12 h-12 rounded-full bg-black/30 hover:bg-black/50 text-white transition-all duration-200 group"
        >
          &lt;
        </button>
        <button
          onClick={goToNext}
          className="absolute right-4 top-1/2 transform -translate-y-1/2 z-30 flex items-center justify-center w-12 h-12 rounded-full bg-black/30 hover:bg-black/50 text-white transition-all duration-200 group"
        >
          &gt;
        </button>

        {/* Indicators */}
        <div className="absolute bottom-6 left-1/2 transform -translate-x-1/2 z-30 flex space-x-3">
          {banners.map((_, index) => (
            <button
              key={index}
              onClick={() => goToSlide(index)}
              className={`w-3 h-3 rounded-full transition-all duration-200 ${
                index === currentSlide
                  ? "bg-red-600 scale-125"
                  : "bg-white/50 hover:bg-white/75"
              }`}
            />
          ))}
        </div>

        {/* Progress Bar */}
        <div className="absolute bottom-0 left-0 right-0 h-1 bg-black/20 z-30">
          <div
            className="h-full bg-red-600 transition-all duration-300 ease-linear"
            style={{
              width: `${((currentSlide + 1) / banners.length) * 100}%`,
            }}
          />
        </div>
      </div>
    </section>
  );
}
