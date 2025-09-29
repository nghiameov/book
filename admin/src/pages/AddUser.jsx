import React, { useEffect } from "react";
import CustomInput from "../components/CustomInput";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate, useParams } from "react-router-dom";
import { toast } from "react-toastify";
import * as yup from "yup";
import { useFormik } from "formik";
import {
  getUser,
  register,
  resetState,
  updateUser,
} from "../feature/auth/authSlice";

let schema = yup.object().shape({
  name: yup.string().required("Tên không để trống"),
  email: yup
    .string()
    .email("Email không đúng định dạng")
    .required("Email không để trống"),
  password: yup.string(), // Mật khẩu không bắt buộc trong việc cập nhật
  address: yup.string().required("Địa chỉ không để trống"),
  mobile: yup
    .string()
    .matches(/^[0-9]+$/, "Số điện thoại chỉ được chứa các chữ số")
    .min(10, "Số điện thoại phải đủ 10 chữ số")
    .max(10, "Số điện thoại phải đủ 10 chữ số")
    .required("Số điện thoại không để trống"),
  role: yup.string().required("Vai trò không để trống"),
});

const AddUser = () => {
  const { id } = useParams();
  const dispatch = useDispatch();
  const navigate = useNavigate();

  useEffect(() => {
    if (id !== undefined) {
      dispatch(getUser(id));
    } else {
      dispatch(resetState());
    }
  }, [id, dispatch]);

  const AUser = useSelector((state) => state?.auth?.getUser?.getUser);

  const formik = useFormik({
    enableReinitialize: true,
    initialValues: {
      name: AUser?.name || "",
      email: AUser?.email || "",
      password: "", // Đặt mật khẩu là rỗng khi khởi tạo
      address: AUser?.address || "",
      mobile: AUser?.mobile || "",
      role: AUser?.role || "",
    },
    validationSchema: schema,
    onSubmit: (values) => {
      // Xóa mật khẩu khỏi giá trị gửi đi nếu nó không được thay đổi
      const data = { 
        _id: id, 
        values: {
          ...values,
          password: values.password.trim() === "" ? undefined : values.password // Nếu mật khẩu rỗng, không gửi nó
        } 
      };

      if (id !== undefined) {
        dispatch(updateUser(data))
          .unwrap()
          .then(() => {
            dispatch(resetState());
            toast.success("Cập nhật thành công");
            navigate("/admin/list-users");
          })
          .catch((error) => {
            toast.error("Có lỗi xảy ra khi cập nhật người dùng");
          });
      } else {
        dispatch(register(values))
          .unwrap()
          .then(() => {
            formik.resetForm();
            dispatch(resetState());
            toast.success("Thêm người dùng thành công");
            navigate("/admin/list-users");
          })
          .catch((error) => {
            toast.error("Có lỗi xảy ra, " + error.response.data?.message);
          });
      }
    },
  });

  return (
    <div className="box-table">
      <h3 className="mb-4 title">{id ? "Cập nhật " : "Thêm "} người dùng</h3>
      <div className="">
        <form onSubmit={formik.handleSubmit}>
          <CustomInput
            type="text"
            label="Nhập tên"
            onchange={formik.handleChange("name")}
            onBlur={formik.handleBlur("name")}
            val={formik.values.name}
          />
          <div className="error">
            {formik.touched.name && formik.errors.name}
          </div>

          <CustomInput
            type="email"
            label="Nhập Email"
            onchange={formik.handleChange("email")}
            onBlur={formik.handleBlur("email")}
            val={formik.values.email}
          />
          <div className="error">
            {formik.touched.email && formik.errors.email}
          </div>

          {/* Chỉ hiển thị trường mật khẩu khi không có id (khi thêm người dùng mới) */}
          {id === undefined && (
            <CustomInput
              type="password"
              label="Nhập mật khẩu"
              onchange={formik.handleChange("password")}
              onBlur={formik.handleBlur("password")}
              val={formik.values.password}
            />
          )}
          <div className="error">
            {formik.touched.password && formik.errors.password}
          </div>

          <CustomInput
            type="text"
            label="Nhập địa chỉ"
            onchange={formik.handleChange("address")}
            onBlur={formik.handleBlur("address")}
            val={formik.values.address}
          />
          <div className="error">
            {formik.touched.address && formik.errors.address}
          </div>

          <CustomInput
            type="text"
            label="Nhập số điện thoại"
            onchange={formik.handleChange("mobile")}
            onBlur={formik.handleBlur("mobile")}
            val={formik.values.mobile}
          />
          <div className="error">
            {formik.touched.mobile && formik.errors.mobile}
          </div>

          <select
            name="role"
            onChange={formik.handleChange("role")}
            onBlur={formik.handleBlur("role")}
            value={formik.values.role}
            className="form-control py-3 mb-3"
          >
            <option value="">Chọn vai trò</option>
            <option value="user">Người dùng</option>
            <option value="admin">Quản trị viên</option>
            <option value="nhanvien">Nhân viên</option>
          </select>
          <div className="error">
            {formik.touched.role && formik.errors.role}
          </div>

          <button
            type="submit"
            className="btn btn-success border-0 rounded-3 my-5"
          >
            {id !== undefined ? "Sửa" : "Thêm"}
          </button>
        </form>
      </div>
    </div>
  );
};

export default AddUser;
