import {createSlice, createAsyncThunk} from "@reduxjs/toolkit";
import api from "../../../../services/api";
const initialState = {
  data: null,
  error: null,
};
export const fetchcarouseMovie = createAsyncThunk(
  "CarouselMovie/fetchData",
  async (__dirname, {rejectedWithValue}) => {
    try {
      const result = await api.get("QuanLyPhim/LayDanhSachBanner");
      return result.data.content;
    } catch (error) {
      return rejectedWithValue(error);
    }
  }
);
const CarouselMovieSlice = createSlice({
  name: "carousemovie",
  initialState,
  reducers: {},
   extraReducers: (builder) => {
      builder.addCase(fetchcarouseMovie.pending, (state) => {
        state.loading = true;
      });
      builder.addCase(fetchcarouseMovie.fulfilled, (state, action) => {
        state.loading = false;
        state.data = action.payload;
      });
      builder.addCase(fetchcarouseMovie.rejected, (state, action) => {
        state.error = action.payload;
      });
    },
});
export default CarouselMovieSlice.reducer;