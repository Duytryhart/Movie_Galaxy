import {configureStore} from "@reduxjs/toolkit";
import listMovieReducer from "./../pages/Home/ListMovie/slice.js";
import authReducer from "./auth.slice";
import movieDetailReducer from "./../pages/Home/MovieDetails/slice.js"; // ✅ import đúng reducer
import CarouselMovieReducer from "../pages/Home/_components/Carousel/slice.js";
import CarouselBannerReducer from ".././pages/Home/_components/CarouselBanner/slice.js";
export const store = configureStore({
  reducer: {
    listMovie: listMovieReducer,
    auth: authReducer,
    movieDetail: movieDetailReducer,
    carousel: CarouselMovieReducer,
    carouselbanner:CarouselBannerReducer,
  },
});
