import axios from "axios";
import { base_url } from "../../utils/base_url";
const getTokenFromLocalStorage = sessionStorage.getItem("user")
  ? JSON.parse(sessionStorage.getItem("user"))
  : null;

const config = {
  headers: {
    Authorization: `Bearer ${getTokenFromLocalStorage?.token}`,
    Accept: "application/json",
  },
};
// Định nghĩa hàm login trong authService:
const login = async (userData) => {
  // nhan url ben backend
  const res = await axios.post(`${base_url}auth/admin-login`, userData); // nhận được value từ user data
  return res.data;
};
const register = async (data) => {
  const res = await axios.post(`${base_url}auth/register`, data);
  return res.data;
};
const getOrders = async () => {
  const token = sessionStorage.getItem("user")
    ? JSON.parse(sessionStorage.getItem("user")).token
    : null;

  const config = {
    headers: {
      Authorization: `Bearer ${token}`,
      Accept: "application/json",
    },
  };

  const res = await axios.get(`${base_url}auth/getmyorders`, config);
  return res.data;
};

const getOrderById = async (id) => {
  const getTokenFromLocalStorage = sessionStorage.getItem("user")
    ? JSON.parse(sessionStorage.getItem("user"))
    : null;

  const config = {
    headers: {
      Authorization: `Bearer ${getTokenFromLocalStorage?.token}`,
      Accept: "application/json",
    },
  };
  const res = await axios.post(
    `${base_url}auth/get-orders-id/${id}`,
    "",
    config
  );
  return res.data;
};

const getAllOrder = async () => {
  const token = sessionStorage.getItem("user")
    ? JSON.parse(sessionStorage.getItem("user")).token
    : null;

  const config = {
    headers: {
      Authorization: `Bearer ${token}`,
      Accept: "application/json",
    },
  };

  const res = await axios.get(`${base_url}auth/get-all-orders`, config);
  return res.data;
};

//PUT
// login admin backend
const updateUser = async (dataUser) => {
  const res = await axios.put(
    `${base_url}auth/update-user/${dataUser._id}`,
    dataUser.values,
    config
  );
  return res.data;
};

// GET
// get all user backend
const getAllUser = async () => {
  const res = await axios.get(`${base_url}auth/all-user`);
  return res.data;
};

const getUser = async (id) => {
  const res = await axios.get(`${base_url}auth/get-user/${id}`, config);
  return res.data;
};
const deleteUser = async (id) => {
  const res = await axios.delete(`${base_url}auth/delete-user/${id}`, config);
  return res.data;
};
const updateStatusOrder = async (data) => {
  try {
    // Gửi yêu cầu PUT với dữ liệu trong phần thân yêu cầu
    const response = await axios.put(
      `${base_url}auth/order/update-order/${data?._id}`, // URL không chứa dữ liệu
      { status: data?.status }, // Dữ liệu gửi trong phần thân yêu cầu
      config // Cấu hình axios, ví dụ: headers, auth, etc.
    );
    return response.data;
  } catch (error) {
    console.error("Error updating order status:", error);
    throw error; // Ném lỗi ra ngoài để có thể xử lý ở nơi gọi hàm
  }
};

// Xuất hàm login và tạo đối tượng authService:

const authService = {
  login,
  getAllUser,
  getUser,
  deleteUser,
  register,
  getOrders,
  getOrderById,
  getAllOrder,
  updateUser,
  updateStatusOrder,
};

export default authService;
