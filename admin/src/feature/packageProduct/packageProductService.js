import axios from "axios";
import { base_url } from "../../utils/base_url";
import { config } from "../../utils/axiosconfig";

const createPackage = async (data) => {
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
    `${base_url}package/add-package-product`,
    data,
    config
  );
  return res.data;
};

const getAllPackage = async () => {
  const getTokenFromLocalStorage = sessionStorage.getItem("user")
    ? JSON.parse(sessionStorage.getItem("user"))
    : null;

  const config = {
    headers: {
      Authorization: `Bearer ${getTokenFromLocalStorage?.token}`,
      Accept: "application/json",
    },
  };
  const res = await axios.get(`${base_url}package/all-package`, config);
  return res.data;
};
const getPackage = async (id) => {
  const getTokenFromLocalStorage = sessionStorage.getItem("user")
    ? JSON.parse(sessionStorage.getItem("user"))
    : null;

  const config = {
    headers: {
      Authorization: `Bearer ${getTokenFromLocalStorage?.token}`,
      Accept: "application/json",
    },
  };
  const res = await axios.get(`${base_url}package/get-package/${id}`, config);
  return res.data;
};

const updateQuantity = async (packageId, historyId, newQuantity) => {
  try {
    const getTokenFromLocalStorage = sessionStorage.getItem("user")
      ? JSON.parse(sessionStorage.getItem("user"))
      : null;

    if (!getTokenFromLocalStorage?.token) {
      throw new Error("No token found");
    }

    const config = {
      headers: {
        Authorization: `Bearer ${getTokenFromLocalStorage.token}`,
        Accept: "application/json",
      },
    };

    const res = await axios.put(
      `${base_url}package/${packageId}/history/${historyId}`,
      { quantity: newQuantity },
      config
    );

    return res.data;
  } catch (error) {
    console.error("Error updating quantity:", error);
    throw error; // Optionally re-throw to handle it elsewhere
  }
};

const deleteHistoryItem = async (packageId, historyId) => {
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
    `${base_url}package/${packageId}/history/${historyId}`,
    config
  );
  return res.data;
};

const packageProductService = {
  createPackage,
  getAllPackage,
  getPackage,
  updateQuantity,
  deleteHistoryItem,
};

export default packageProductService;
