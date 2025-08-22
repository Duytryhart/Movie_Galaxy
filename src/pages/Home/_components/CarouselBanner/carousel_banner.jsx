import React, { useState, useEffect } from "react";
import { useSelector, useDispatch } from "react-redux";
import { fetchcarouseBanerMovie } from "./slice";

export default function CarouselBanner() {
  const dispatch = useDispatch();
  const { data: rawData = [], loading, error } = useSelector((state) => state.carousel || {});

  const [selectedMovieId, setSelectedMovieId] = useState("");
  const [selectedTheater, setSelectedTheater] = useState("");
  const [selectedDate, setSelectedDate] = useState("");
  const [selectedShowtime, setSelectedShowtime] = useState("");

  // Gọi API khi load trang
  useEffect(() => {
    dispatch(fetchcarouseBanerMovie());
  }, [dispatch]);

  // Đảm bảo movies luôn là mảng, tránh undefined
  const movies = Array.isArray(rawData)
    ? rawData.flatMap((heThong) =>
        Array.isArray(heThong.lstCumRap)
          ? heThong.lstCumRap.flatMap((cumRap) =>
              Array.isArray(cumRap.danhSachPhim)
                ? cumRap.danhSachPhim.map((phim) => ({
                    ...phim,
                    tenCumRap: cumRap.tenCumRap,
                    maCumRap: cumRap.maCumRap,
                    tenHeThongRap: heThong.tenHeThongRap,
                  }))
                : []
            )
          : []
      )
    : [];

  // Lấy phim đã chọn
  const selectedMovie = movies.find((m) => m.maPhim === Number(selectedMovieId)) || null;
  const showtimesRaw = Array.isArray(selectedMovie?.lstLichChieuTheoPhim)
    ? selectedMovie.lstLichChieuTheoPhim
    : [];

  // Lấy danh sách rạp, ngày, suất chiếu
  const theaters = [...new Set(showtimesRaw.map((st) => st.tenRap))];
  const dates =
    selectedTheater && Array.isArray(showtimesRaw)
      ? [...new Set(showtimesRaw.filter((st) => st.tenRap === selectedTheater).map((st) => st.ngayChieuGioChieu.split("T")[0]))]
      : [];
  const showtimes =
    selectedDate && Array.isArray(showtimesRaw)
      ? showtimesRaw.filter((st) => st.tenRap === selectedTheater && st.ngayChieuGioChieu.includes(selectedDate))
      : [];

  // Render trạng thái
  if (loading) return <p className="text-center">Đang tải dữ liệu phim...</p>;
  if (error) return <p className="text-center text-red-600">Lỗi: {error}</p>;
  if (!movies.length) return <p className="text-center text-gray-500">Không có dữ liệu phim</p>;

  return (
    <div className="p-4 bg-white rounded-lg shadow-md flex flex-col md:flex-row gap-4 items-center">
      {/* Chọn phim */}
      <select
        className="p-2 border rounded"
        value={selectedMovieId}
        onChange={(e) => {
          setSelectedMovieId(e.target.value);
          setSelectedTheater("");
          setSelectedDate("");
          setSelectedShowtime("");
        }}
      >
        <option value="">Chọn phim</option>
        {movies.map((movie) => (
          <option key={movie.maPhim} value={movie.maPhim}>
            {movie.tenPhim}
          </option>
        ))}
      </select>

      {/* Chọn rạp */}
      <select
        className="p-2 border rounded"
        value={selectedTheater}
        onChange={(e) => {
          setSelectedTheater(e.target.value);
          setSelectedDate("");
          setSelectedShowtime("");
        }}
        disabled={!selectedMovieId}
      >
        <option value="">Chọn rạp</option>
        {theaters.map((rap, idx) => (
          <option key={idx} value={rap}>
            {rap}
          </option>
        ))}
      </select>

      {/* Chọn ngày */}
      <select
        className="p-2 border rounded"
        value={selectedDate}
        onChange={(e) => {
          setSelectedDate(e.target.value);
          setSelectedShowtime("");
        }}
        disabled={!selectedTheater}
      >
        <option value="">Chọn ngày</option>
        {dates.map((ngay, idx) => (
          <option key={idx} value={ngay}>
            {new Date(ngay).toLocaleDateString("vi-VN")}
          </option>
        ))}
      </select>

      {/* Chọn suất */}
      <select
        className="p-2 border rounded"
        value={selectedShowtime}
        onChange={(e) => setSelectedShowtime(e.target.value)}
        disabled={!selectedDate}
      >
        <option value="">Chọn suất</option>
        {showtimes.map((st) => (
          <option key={st.maLichChieu} value={st.ngayChieuGioChieu}>
            {st.ngayChieuGioChieu.split("T")[1]?.substring(0, 5)} - {st.tenRap}
          </option>
        ))}
      </select>

      <button
        className="bg-red-600 text-white px-4 py-2 rounded disabled:opacity-50"
        disabled={!selectedMovieId || !selectedTheater || !selectedDate || !selectedShowtime}
        onClick={() =>
          console.log("Thông tin đặt vé:", {
            movie: selectedMovie?.tenPhim,
            theater: selectedTheater,
            date: selectedDate,
            showtime: selectedShowtime,
          })
        }
      >
        Mua vé nhanh
      </button>
    </div>
  );
}
