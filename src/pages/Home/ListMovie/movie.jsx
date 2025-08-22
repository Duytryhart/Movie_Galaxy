import {useNavigate} from "react-router-dom";
export default function Movie(props) {
  const {movie} = props;
  const navigate = useNavigate();
  const handleViewDetails = () => {
    if(!movie.maPhim) return;
    navigate(`/movie-details/${movie.maPhim}`);
  };

  return (
    <div
      className="bg-white rounded-lg shadow-md overflow-hidden hover:scale-105 transition-transform duration-300 dark:bg-gray-800 cursor-pointer"
      onClick={handleViewDetails}
    >
     <a href="#">
       <img
        className="w-full h-64 object-cover"
        src={movie.hinhAnh}
        alt={movie.tenPhim}
      />
     </a>
      <div className="p-4">
        <h5 className="text-lg font-semibold text-gray-900 dark:text-white">
          {movie.tenPhim}
        </h5>
      </div>
    </div>
  );
}
