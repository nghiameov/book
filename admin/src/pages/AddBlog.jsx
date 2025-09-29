import React, { useEffect, useState } from "react";
import CustomInput from "../components/CustomInput";
import ReactQuill from "react-quill";
import { useNavigate } from "react-router-dom";
import "react-quill/dist/quill.snow.css";
import { toast } from "react-toastify";
import * as yup from "yup";
import { useFormik } from "formik";
import { useDispatch, useSelector } from "react-redux";
import Dropzone from "react-dropzone";
import { delImg, resetImages, uploadImg } from "../feature/upload/uploadSlice";
import { getCategoryBlog } from "../feature/blogCategory/categoryBlogSlice";
import { createBlog, resetState } from "../feature/blog/blogSlice";

let schema = yup.object().shape({
  title: yup.string().required("Tên không để trống"),
  description: yup.string().required("Mô tả không để trống"),
  categoryBlog: yup.string().required("Danh mục tin tức không để trông"),
  images: yup
    .array()
    .min(1, "Cần ít nhất một hình ảnh")
    .required("Hình ảnh là bắt buộc"),
});

const AddBlog = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  useEffect(() => {
    dispatch(getCategoryBlog());
  }, [dispatch]);

  const categoryBl = useSelector((state) => state.categoryBlog.categoryBlog);
  const imgState = useSelector((state) => state.upload.images);

  const [images, setImages] = useState([]);
  const [uploading, setUploading] = useState(false);

  useEffect(() => {
    setImages(
      imgState.map((i) => ({
        public_id: i.public_id,
        url: i.url,
      }))
    );
  }, [imgState]);

  useEffect(() => {
    formik.setFieldValue("images", images);
  }, [images]);

  const formik = useFormik({
    initialValues: {
      title: "",
      description: "",
      categoryBlog: "",
      images: [], // Đặt mảng rỗng để bắt đầu
    },
    validationSchema: schema,
    onSubmit: (values) => {
      dispatch(createBlog(values))
        .unwrap()
        .then(() => {
          formik.resetForm();
          dispatch(resetState());
          dispatch(resetImages());
          navigate("/admin/list-blogs");
        })
        .catch((error) => {
          toast.error("Có lỗi xảy ra, " + error.response.data.message);
        });
    },
  });

  return (
    <div className="box-table scroll-admin">
      <h3 className="mb-4 title">Thêm blog</h3>
      <div>
        <form
          onSubmit={formik.handleSubmit}
          className="d-flex gap-3 flex-column"
        >
          <CustomInput
            type="text"
            label="Nhập tên blog"
            name="title"
            onchange={formik.handleChange("title")}
            onBlur={formik.handleBlur("title")}
            val={formik.values.title}
          />
          <div className="error">
            {formik.touched.title && formik.errors.title}
          </div>
          <div className="">
            <ReactQuill
              theme="snow"
              name="description"
              onChange={(value) => formik.setFieldValue("description", value)}
              value={formik.values.description}
            />
          </div>
          <div className="error">
            {formik.touched.description && formik.errors.description}
          </div>

          <select
            name="categoryBlog"
            onChange={formik.handleChange("categoryBlog")}
            onBlur={formik.handleBlur("categoryBlog")}
            value={formik.values.categoryBlog}
            className="form-control py-3 mb-3"
          >
            <option value="">Chọn danh mục blog</option>
            {categoryBl.map((i) => (
              <option key={i._id} value={i._id}>
                {i.title}
              </option>
            ))}
          </select>
          <div className="error">
            {formik.touched.categoryBlog && formik.errors.categoryBlog}
          </div>

          <div style={{ maxWidth: "300px" }}>
            <Dropzone
              onDrop={(acceptedFiles) => {
                setUploading(true); // Bắt đầu tải lên
                dispatch(uploadImg(acceptedFiles)).finally(() => {
                  setUploading(false); // Kết thúc tải lên
                });
              }}
            >
              {({ getRootProps, getInputProps }) => (
                <section className="text-center">
                  <div {...getRootProps()}>
                    <input {...getInputProps()} />
                    <p
                      style={{
                        backgroundColor: "#333",
                        color: "#fff",
                        padding: "30px",
                        cursor: "pointer",
                      }}
                    >
                      Thêm hình ảnh
                    </p>
                  </div>
                </section>
              )}
            </Dropzone>
            <div className="error">
              {formik.touched.images && formik.errors.images}
            </div>
          </div>
          {uploading && (
            <div className="text-center">
              <p>Đang tải lên hình ảnh, vui lòng đợi...</p>
            </div>
          )}
          <div className="showimages d-flex flex-wrap gap-3">
            {images.map((i) => (
              <div className="position-relative" key={i.public_id}>
                <button
                  type="button"
                  onClick={() => dispatch(delImg(i.public_id))}
                  className="btn-close position-absolute"
                  style={{ top: "10px", right: "10px" }}
                ></button>
                <img src={i.url} alt="" width={200} height={200} />
              </div>
            ))}
          </div>
          <button
            className="btn btn-success border-0 rounded-3 my-5"
            type="submit"
          >
            Thêm
          </button>
        </form>
      </div>
    </div>
  );
};

export default AddBlog;
