import React, { useEffect } from "react";
import CustomInput from "../components/CustomInput";
import { useDispatch, useSelector } from "react-redux";
import { useLocation, useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import * as yup from "yup";
import { useFormik } from "formik";
import {
  createCategory,
  getIdCategory,
  resetState,
  updateCategory,
} from "../feature/pcategory/pcategorySlice";

let schema = yup.object().shape({
  title: yup.string().required("Tên không để trống"),
});

const AddCat = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const location = useLocation();

  const newCat = useSelector((state) => state.category);
  const { isSuccess, isError, create, categoryName, updateName } = newCat;
  const getCategoryId = location.pathname.split("/")[3];

  useEffect(() => {
    if (getCategoryId !== undefined) {
      dispatch(getIdCategory(getCategoryId));
    } else {
      dispatch(resetState());
    }
  }, [getCategoryId]);

  const formik = useFormik({
    enableReinitialize: true,
    initialValues: {
      title: categoryName || "",
    },
    validationSchema: schema,
    onSubmit: async (values) => {
      if (getCategoryId !== undefined) {
        const data = { _id: getCategoryId, categoryData: values };
        const resultAction = await dispatch(updateCategory(data));

        const { payload } = resultAction;
        const payloadsuccess = payload
        console.log("payloadsuccess", payloadsuccess);

        if (payloadsuccess) {
          if (payloadsuccess.success) {
            toast.success(payloadsuccess.message);
            navigate("/admin/list-category"); 
          } 

          const payloaderr = payload.response.data
          if(payloaderr) {
            toast.error("Có lỗi xảy ra: " + payloaderr.message);
          }
        } else {
          toast.error("Có lỗi xảy ra.");
        }
      } else {
        const resultAction = await dispatch(createCategory(values));
        const payloadsuccess = resultAction.payload;
        if (payloadsuccess?.success) {
          toast.success(payloadsuccess.message);
          formik.resetForm();
          navigate("/admin/list-category");
        }
        const payloaderr = resultAction.payload.response.data;
        if (payloaderr) {
          toast.error("Có lỗi xảy ra: " + payloaderr.message);
        }
      }
    },
  });

  return (
    <div className="box-table ">
      <h3 className="mb-4 title">
        {getCategoryId !== undefined ? "Cập nhật" : "Thêm"} danh mục
      </h3>
      <div className="">
        <form action="" onSubmit={formik.handleSubmit}>
          <CustomInput
            type="text"
            label="Nhập tên danh mục"
            onchange={formik.handleChange("title")}
            onBlur={formik.handleBlur("title")}
            val={formik.values.title}
          />
          <div className="error">
            {formik.touched.title && formik.errors.title}
          </div>
          <button
            type="submit"
            className="btn btn-success border-0 rounded-3 my-5"
          >
            {getCategoryId !== undefined ? "Sửa" : "Thêm"}
          </button>
        </form>
      </div>
    </div>
  );
};

export default AddCat;
