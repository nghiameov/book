import axios from "axios";
import { base_url } from "../../utils/base_url";
import { config } from "../../utils/axiosconfig";

// tham so la img
const uploadImg = async (data) => {
  const getTokenFromLocalStorage = sessionStorage.getItem("user")
    ? JSON.parse(sessionStorage.getItem("user"))
    : null;

  const config = {
    headers: {
      Authorization: `Bearer ${getTokenFromLocalStorage?.token}`,
      Accept: "application/json",
    },
  };
  const res = await axios.post(`${base_url}upload/upload`, data, config);
  return res.data;
};

const deleteImg = async (id) => {
  const getTokenFromLocalStorage = sessionStorage.getItem("user")
    ? JSON.parse(sessionStorage.getItem("user"))
    : null;

  const config = {
    headers: {
      Authorization: `Bearer ${getTokenFromLocalStorage?.token}`,
      Accept: "application/json",
    },
  };
  const res = await axios.delete(
    `${base_url}upload/delete-image/${id}`,
    config
  );
  return res.data;
};

const uploadService = {
  uploadImg,
  deleteImg,
};

export default uploadService;
