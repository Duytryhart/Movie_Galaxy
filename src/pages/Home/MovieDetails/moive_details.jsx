import React, { useEffect } from "react";
import { useParams } from "react-router-dom";
import { format } from "date-fns";
import { useDispatch, useSelector } from "react-redux";
import { fetchDetailMovie} from "./slice"; 
export default function Moive_details() {
  const { movieId } = useParams();
  const dispatch = useDispatch();
  const { data: movie, loading, error } = useSelector((state) => state.movieDetail);

  useEffect(() => {
    if (movieId) {
      dispatch(fetchDetailMovie(movieId));
    }
  }, [movieId]);

  if (loading) return <p>Đang tải dữ liệu phim...</p>;
  if (error) return <p>Lỗi: {error}</p>;

  return (
    <div className="container mx-auto">
      <div className="grid grid-cols-6 gap-4">
        <div className="col-span-1">
          <img
            className="w-full h-66 object-cover rounded-md shadow-2xl"
            src={movie?.hinhAnh}
            alt={movie?.biDanh}
          />
        </div>
        <div className="col-span-5 space-y-4">
          <h1 className="text-2xl font-bold">Tên Phim: {movie?.tenPhim}</h1>
          <p className="text-xl">Mô tả: {movie?.moTa}</p>
          <p>
            Ngày chiếu:{" "}
            {movie?.ngayKhoiChieu
              ? format(new Date(movie.ngayKhoiChieu), "dd/MM/yyyy")
              : ""}
          </p>
        </div>
      </div>
    </div>
  );
}