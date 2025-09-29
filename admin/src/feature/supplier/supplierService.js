import axios from "axios";
import { base_url } from "../../utils/base_url";
import { config } from "../../utils/axiosconfig";

const getSupplier = async () => {
  const res = await axios.get(`${base_url}supplier/get-all-supplier`);
  return res.data;
};
const createSupplier = async (brand) => {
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
    `${base_url}supplier/add-supplier`,
    brand,
    config
  );
  return res.data;
};

const getIdSupplier = async (id) => {
  const getTokenFromLocalStorage = sessionStorage.getItem("user")
    ? JSON.parse(sessionStorage.getItem("user"))
    : null;

  const config = {
    headers: {
      Authorization: `Bearer ${getTokenFromLocalStorage?.token}`,
      Accept: "application/json",
    },
  };
  const res = await axios.get(`${base_url}supplier/get-supplier/${id}`, config);
  return res.data;
};

const updateSupplier = async (supplier) => {
  const getTokenFromLocalStorage = sessionStorage.getItem("user")
    ? JSON.parse(sessionStorage.getItem("user"))
    : null;

  const config = {
    headers: {
      Authorization: `Bearer ${getTokenFromLocalStorage?.token}`,
      Accept: "application/json",
    },
  };
  const res = await axios.put(
    `${base_url}supplier/update-supplier/${supplier?._id}`,
    { title: supplier?.supplierData?.title },
    config
  );
  return res.data;
};

const deleteSupplier = async (id) => {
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
    `${base_url}supplier/delete-supplier/${id}`,
    config
  );
  return res.data;
};

const supplierService = {
  getSupplier,
  createSupplier,
  getIdSupplier,
  updateSupplier,
  deleteSupplier,
};

export default supplierService;
