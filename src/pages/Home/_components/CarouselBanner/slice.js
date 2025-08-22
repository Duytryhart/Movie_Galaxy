import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import api from "../../../../services/api";

const initialState = {
  loading: false,
  data: [],
  error: null,
};

// Thunk gọi API + log dữ liệu
export const fetchcarouseBanerMovie = createAsyncThunk(
  "movieCarrouselBanner/fetchCarrouselBannerMovie",
  async (_, { rejectWithValue }) => {
    try {
      const response = await api.get(
        "QuanLyRap/LayThongTinLichChieuHeThongRap?maNhom=GP07"
      );
      console.log("Kết quả API:", response.data.content); // log kiểm tra
      return response.data.content;
    } catch (error) {
      return rejectWithValue(error.response?.data || error.message);
    }
  }
);

const movieCarouselBannerSlice = createSlice({
  name: "CarrouselBanner",
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchcarouseBanerMovie.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchcarouseBanerMovie.fulfilled, (state, action) => {
        state.loading = false;
        state.data = action.payload || [];
      })
      .addCase(fetchcarouseBanerMovie.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload || "Lỗi khi gọi API";
      });
  },
});

export default movieCarouselBannerSlice.reducer;
