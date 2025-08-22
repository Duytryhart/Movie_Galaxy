import React, {useState} from "react";
import {Navigate, useNavigate} from "react-router-dom";
import api from "../../../services/api";
import {useMutation} from "@tanstack/react-query";
import {loginApi} from "../../../services/auth.api";
import { useDispatch } from "react-redux";
import { setUser } from "../../../store/auth.slice";
export default function Login() {
  const navigate = useNavigate();
  const dispatch= useDispatch();
  const {mutate: hadleLogin, isPending} = useMutation({
    mutationFn: (values) => loginApi(values),
    onSuccess: (user) => {
      if (!user) return;
      localStorage.setItem("user", JSON.stringify(user));

      dispatch(setUser(user))
      navigate(user.maLoaiNguoiDung === "QuanTri" ? "/admin/dashboard" : "/");
      // if (user.maLoaiNguoiDung === "QuanTri")
      //   return navigate("/admin/dashboard");

      // navigate("/");
    },
    onError: () => {
      alert("login failed");
    },
  });
  const [values, setValues] = useState({
    taiKhoan: "",
    matKhau: "",
  });

  const handleOnchange = (event) => {
    setValues({
      ...values,
      [event.target.name]: event.target.value,
    });
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    hadleLogin(values);
    // try {
    //   const response = await api.post("QuanLyNguoiDung/DangNhap", values);
    //   const user = response.data.content;

    // } catch (error) {
    //   console.log("Login error:", error);
    // }
  };

  const user = JSON.parse(localStorage.getItem("user"));
  if (user && user.maLoaiNguoiDung === "QuanTri") {
    return <Navigate to="/admin/dashboard" />;
  }
  if (user && user.maLoaiNguoiDung !== "QuanTri") {
    return <Navigate to="/" />;
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-white to-gray-100">
      <div className="bg-white shadow-xl rounded-xl p-8 w-full max-w-md">
        <div className="flex justify-center mb-6">
          <img src="/logo.png" alt="Galaxy Cinema" className="h-12" />
        </div>
        <h2 className="text-2xl font-bold text-center mb-2">Galaxy Cinema</h2>
        <p className="text-center text-gray-500 mb-6">
          Đăng nhập vào tài khoản của bạn
        </p>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Tài Khoản
            </label>
            <input
              type="text"
              name="taiKhoan"
              value={values.taiKhoan}
              onChange={handleOnchange}
              placeholder="Nhập tài khoản"
              className="w-full p-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-red-500"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Mật Khẩu
            </label>
            <input
              type="password"
              name="matKhau"
              value={values.matKhau}
              onChange={handleOnchange}
              placeholder="Nhập mật khẩu"
              className="w-full p-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-red-500"
            />
          </div>

          <div className="flex items-center justify-between text-sm text-gray-600">
            <label className="flex items-center">
              <input type="checkbox" className="mr-2" />
              Ghi nhớ đăng nhập
            </label>
            <a href="#" className="text-red-500 hover:underline">
              Quên mật khẩu?
            </a>
          </div>

          <button
            type="submit"
            className="w-full bg-red-600 text-white py-3 rounded-lg font-semibold hover:bg-red-700 transition"
            disabled={isPending}
          >
            Đăng nhập
          </button>
        </form>

        <div className="my-6 text-center text-gray-500">Hoặc</div>

        <div className="flex justify-between gap-4">
          <button className="flex-1 py-2 border rounded-lg flex items-center justify-center gap-2 hover:bg-gray-100">
            <img src="/google-icon.png" alt="Google" className="h-5" />
            Google
          </button>
          <button className="flex-1 py-2 border rounded-lg flex items-center justify-center gap-2 hover:bg-gray-100">
            <img src="/twitter-icon.png" alt="Twitter" className="h-5" />
            Twitter
          </button>
        </div>

        <p className="mt-6 text-center text-sm text-gray-600">
          Chưa có tài khoản?{" "}
          <a
            href="/register"
            className="text-red-500 font-medium hover:underline"
          >
            Đăng ký ngay
          </a>
        </p>
      </div>
    </div>
  );
}
