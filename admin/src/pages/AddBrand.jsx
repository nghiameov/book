import React, { useEffect } from "react";
import CustomInput from "../components/CustomInput";
import { useDispatch, useSelector } from "react-redux";
import { useLocation, useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import * as yup from "yup";
import { useFormik } from "formik";
import {
  createBrans,
  getIdBrand,
  resetState,
  updateBrand,
} from "../feature/brand/brandSlice";

let schema = yup.object().shape({
  title: yup.string().required("Tên không để trống"),
});

const AddBrand = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const location = useLocation();
  const newBrand = useSelector((state) => state?.brand);
  const { isSuccess, isError, isLoading, createBrand, brandName, updateName } =
    newBrand;

  // Info location
  const getBrandId = location.pathname.split("/")[3];

  useEffect(() => {
    if (getBrandId !== undefined) {
      dispatch(getIdBrand(getBrandId));
    } else {
      dispatch(resetState());
    }
  }, [getBrandId]);

  const formik = useFormik({
    enableReinitialize: true,
    initialValues: {
      title: brandName || "",
    },
    validationSchema: schema,
    onSubmit: async (values) => {
      if (getBrandId !== undefined) {
        const data = { _id: getBrandId, brandData: values };
        const resultAction = await dispatch(updateBrand(data));

        // Kiểm tra kết quả trả về từ action
        const { payload } = resultAction;
        console.log("payload", payload);

        if (payload) {
          const { message, success } = payload;
          if (success) {
            toast.success(message);
            navigate("/admin/list-brand"); // Điều hướng sau khi thành công
          } else {
            toast.error("Có lỗi xảy ra: Tên nhãn hàng đã tồn tại");
          }
        } else {
          toast.error("Có lỗi xảy ra.");
        }
      } else {
        const resultAction = await dispatch(createBrans(values));

        console.log("resultAction", resultAction.payload);
        const payloadsuccess = resultAction.payload;
        if (payloadsuccess?.success) {
          toast.success(payloadsuccess.message);
          formik.resetForm();
          navigate("/admin/list-brand");
        }
        const payloaderr = resultAction.payload?.response.data;
        if (!payloaderr.success) {
          toast.error("Có lỗi xảy ra: " + payloaderr.message);
        }
      }
    },
  });

  return (
    <div className="box-table">
      <h3 className="mb-4 title">
        {" "}
        {getBrandId !== undefined ? "Cập nhật" : "Thêm"} nhãn hàng
      </h3>
      <div className="">
        <form action="" onSubmit={formik.handleSubmit}>
          <CustomInput
            type="text"
            label="Nhập tên nhãn hàng"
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
            {getBrandId !== undefined ? "Sửa" : "Thêm"}
          </button>
        </form>
      </div>
    </div>
  );
};

export default AddBrand;
