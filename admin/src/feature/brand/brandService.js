import axios from "axios";
import { base_url } from "../../utils/base_url";

const getBrands = async () => {
  const res = await axios.get(`${base_url}brand/get-all-brand`);
  return res.data;
};
const createBrand = async (brand) => {
  const getTokenFromLocalStorage = sessionStorage.getItem("user")
    ? JSON.parse(sessionStorage.getItem("user"))
    : null;

  const config = {
    headers: {
      Authorization: `Bearer ${getTokenFromLocalStorage?.token}`,
      Accept: "application/json",
    },
  };
  const res = await axios.post(`${base_url}brand/add-brand`, brand, config);
  return res.data;
};

const getIdBrand = async (id) => {
  const getTokenFromLocalStorage = sessionStorage.getItem("user")
    ? JSON.parse(sessionStorage.getItem("user"))
    : null;

  const config = {
    headers: {
      Authorization: `Bearer ${getTokenFromLocalStorage?.token}`,
      Accept: "application/json",
    },
  };
  const res = await axios.get(`${base_url}brand/get-brand/${id}`, config);
  return res.data;
};

const updateBrand = async (brand) => {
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
    `${base_url}brand/update-brand/${brand?._id}`,
    { title: brand?.brandData?.title },
    config
  );
  return res.data;
};

const deleteBrand = async (id) => {
  const getTokenFromLocalStorage = sessionStorage.getItem("user")
    ? JSON.parse(sessionStorage.getItem("user"))
    : null;

  const config = {
    headers: {
      Authorization: `Bearer ${getTokenFromLocalStorage?.token}`,
      Accept: "application/json",
    },
  };
  const res = await axios.delete(`${base_url}brand/delete-brand/${id}`, config);
  return res.data;
};

const brandService = {
  getBrands,
  createBrand,
  getIdBrand,
  updateBrand,
  deleteBrand,
};

export default brandService;
