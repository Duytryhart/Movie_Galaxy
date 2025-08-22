import { createSlice } from "@reduxjs/toolkit";
const userLocal=localStorage.getItem("user");
const initialState = {
  user: userLocal ? JSON.parse(userLocal):null,
  isAuthenticated: false,
  loading: false,
  error: null,
};

const authSlice = createSlice({
  name: "auth",
  initialState,
  reducers: {
    setUser: (state, action) => {
      state.user = action.payload;
      state.isAuthenticated = !!action.payload;
    },
    clearUser:(state)=>{
      state.user=null
    },
    setLoading: (state, action) => {
      state.loading = action.payload;
    },
    setError: (state, action) => {
      state.error = action.payload;
    },
    logout: (state) => {
      state.user = null;
      state.isAuthenticated = false;
    },
  },
});

export const { setUser, setLoading, setError, logout,clearUser } = authSlice.actions;
export default authSlice.reducer;
