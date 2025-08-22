
import Movie from "./movie";

import {useQuery} from "@tanstack/react-query";
import {getListMovieApi} from "../../../services/movie.api";

export default function List_movie() {
  const {data, isLoading, isError,refetch} = useQuery({
    queryKey: ["listMovie"],
    queryFn: () => {
      return getListMovieApi("GP07");
    },
  
  });
  const hadleRefersh=()=>{
refetch()
  }

  // const { data, loading } = useSelector((state) => state.listMovie); // ✅ đúng tên key
  // const dispatch=useDispatch();
  //   useEffect(() => {
  //  dispatch(fetchListMovie());
  //   }, []);

  if (isLoading) return <p>Loading...</p>;
  if (isError)
    return (
      <div>
        Da co loi xay ra vui long thu lai <button className="p-3 text-sm rounded-sm bg-blue-500 text-white" onClick={hadleRefersh}>Thu lai</button>
      </div>
    );
    
  const renderMovie =()=>{
    if(data){
  return data.map((movie)=>{
    return <Movie key={movie.maPhim} movie={movie}/>
  })
    }
  }
  return (
    <div className="container mx-auto px-4">
      <p className="text-2xl font-bold mb-6 text-white">ListMovie</p>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8">
        {renderMovie()}
      </div>
    </div>
  );
}
