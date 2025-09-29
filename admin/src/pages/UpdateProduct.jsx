import React, { useEffect, useState } from "react";
import CustomInput from "../components/CustomInput";
import ReactQuill from "react-quill";
import { useNavigate, useParams } from "react-router-dom";
import "react-quill/dist/quill.snow.css";
import { toast } from "react-toastify";
import * as yup from "yup";
import { useFormik } from "formik";
import { useDispatch, useSelector } from "react-redux";
import { getBrands } from "../feature/brand/brandSlice";
import { getCategory } from "../feature/pcategory/pcategorySlice";
import Dropzone from "react-dropzone";
import { delImg, resetImages, uploadImg } from "../feature/upload/uploadSlice";
import {
  UdProducts,
  getaProduct,
  resetState,
} from "../feature/product/productSlice";

// Define validation schema with Yup
const schema = yup.object().shape({
  title: yup.string().required("Tiêu đề không để trống"),
  descriptionShort: yup.string().required("Miêu tả ngắn không để trống"),
  description: yup.string().required("Miêu tả dài không để trống"),
  price: yup.number().required("Giá không để trống"),
  priceSale: yup
    .number()
    .required("Giá khuyến mãi không để trống")
    .test(
      "is-less-than-or-equal",
      "Giá khuyến mãi phải nhỏ hơn hoặc bằng giá tiền",
      function (value) {
        return value === undefined || value <= this.parent.price;
      }
    ),
  brand: yup.string().required("Thương hiệu không để trống"),
  category: yup.string().required("Danh mục không để trống"),
  tags: yup.string().required("Tag không để trống"),
  images: yup.array().min(1, "Cần ít nhất một hình ảnh"),
});

const UpdateProduct = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { id } = useParams();

  useEffect(() => {
    dispatch(getaProduct(id));
    dispatch(getBrands());
    dispatch(getCategory());
  }, [id, dispatch]);

  const aProduct = useSelector((state) => state.product.aPr.findProduct);
  const brandState = useSelector((state) => state.brand.brands);
  const catState = useSelector((state) => state.category.categories);
  const imgState = useSelector((state) => state.upload.images);
  const newProduct = useSelector((state) => state.product);

  const [initialValues, setInitialValues] = useState({
    title: "",
    descriptionShort: "",
    description: "",
    price: "",
    priceSale: "",
    brand: "",
    category: "",
    tags: "",
    images: [],
  });

  useEffect(() => {
    if (aProduct) {
      setInitialValues({
        title: aProduct.title || "",
        descriptionShort: aProduct.descriptionShort || "",
        description: aProduct.description || "",
        price: aProduct.price || "",
        priceSale: aProduct.priceSale || 0,
        brand: aProduct.brand || "",
        category: aProduct.category || "",
        tags: aProduct.hidden ? "true" : "false",
        images: aProduct.images || [],
      });
    }
  }, [aProduct]);

  const formik = useFormik({
    enableReinitialize: true,
    initialValues,
    validationSchema: schema,
    onSubmit: (values) => {
        dispatch(UdProducts({ id, values }))
            .then((response) => {
                console.log("response", response);
                // Kiểm tra xem response.payload có tồn tại không
                if (response && response.payload) {
                    const { success, message } = response.payload;

                    if (success) {
                        // Xử lý thông tin phản hồi
                        console.log("message", message);

                        formik.resetForm();
                        dispatch(resetState());
                        dispatch(resetImages());
                        toast.success("Cập nhật sản phẩm thành công!");
                        navigate("/admin/list-product");
                    } else {
                        toast.error(`Có lỗi xảy ra 1, tên sản phẩm đã tồn tại`);
                    }
                } else {
                    toast.error("Có lỗi xảy ra, không nhận được dữ liệu từ server");
                }
            })
            .catch((error) => {
                console.log("error", error);
                toast.error("Có lỗi xảy ra: " + (error.message || "Lỗi không xác định"));
            });
    },
});


  useEffect(() => {
    if (imgState.length > 0) {
      formik.setFieldValue(
        "images",
        imgState.map((i) => ({
          public_id: i.public_id,
          url: i.url,
        }))
      );
    }
  }, [imgState, formik]);

  return (
    <div className="box-table scroll-admin">
      <h3 className="mb-4 title">Cập nhật sản phẩm</h3>
      <form onSubmit={formik.handleSubmit} className="d-flex gap-3 flex-column">
        <CustomInput
          type="text"
          label="Nhập tiêu đề sản phẩm"
          name="title"
          onchange={formik.handleChange("title")}
          onBlur={formik.handleBlur("title")}
          val={formik.values.title}
        />
        <div className="error">
          {formik.touched.title && formik.errors.title}
        </div>
        <div>
          <label htmlFor="descriptionShort" className="pb-2">
            Miêu tả ngắn
          </label>
          <ReactQuill
            theme="snow"
            name="descriptionShort"
            onChange={formik.handleChange("descriptionShort")}
            value={formik.values.descriptionShort}
          />
        </div>
        <div className="error">
          {formik.touched.descriptionShort && formik.errors.descriptionShort}
        </div>
        <div>
          <label htmlFor="description" className="pb-2">
            Miêu tả dài
          </label>
          <ReactQuill
            theme="snow"
            name="description"
            onChange={formik.handleChange("description")}
            value={formik.values.description}
          />
        </div>
        <div className="error">
          {formik.touched.description && formik.errors.description}
        </div>
        <CustomInput
          type="number"
          label="Nhập giá sản phẩm"
          name="price"
          onchange={formik.handleChange("price")}
          onBlur={formik.handleBlur("price")}
          val={formik.values.price}
        />
        <div className="error">
          {formik.touched.price && formik.errors.price}
        </div>
        <CustomInput
          type="number"
          label="Nhập giá khuyến mãi"
          name="priceSale"
          onchange={formik.handleChange("priceSale")}
          onBlur={formik.handleBlur("priceSale")}
          val={formik.values.priceSale}
        />
        <div className="error">
          {formik.touched.priceSale && formik.errors.priceSale}
        </div>
        <select
          name="brand"
          onChange={formik.handleChange("brand")}
          onBlur={formik.handleBlur("brand")}
          value={formik.values.brand}
          className="form-control py-3 mb-3"
        >
          <option value="">Chọn thương hiệu</option>
          {brandState.map((i, j) => (
            <option key={j} value={i.title}>
              {i.title}
            </option>
          ))}
        </select>
        <div className="error">
          {formik.touched.brand && formik.errors.brand}
        </div>
        <select
          name="category"
          onChange={formik.handleChange("category")}
          onBlur={formik.handleBlur("category")}
          value={formik.values.category}
          className="form-control py-3 mb-3"
        >
          <option value="">Chọn danh mục</option>
          {catState.map((i, j) => (
            <option key={j} value={i.title}>
              {i.title}
            </option>
          ))}
        </select>
        <div className="error">
          {formik.touched.category && formik.errors.category}
        </div>
        <select
          name="tags"
          onChange={formik.handleChange("tags")}
          onBlur={formik.handleBlur("tags")}
          value={formik.values.tags}
          className="form-control py-3 mb-3"
        >
          <option value="" disabled>
            Chọn trạng thái
          </option>
          <option value="true">Ẩn</option>
          <option value="false">Hiện</option>
        </select>
        <div className="error">{formik.touched.tags && formik.errors.tags}</div>
        <div className="bg-white border-1 p-5 text-center">
          <Dropzone
            onDrop={(acceptedFiles) => dispatch(uploadImg(acceptedFiles))}
          >
            {({ getRootProps, getInputProps }) => (
              <section>
                <div {...getRootProps()}>
                  <input {...getInputProps()} />
                  <p>Kéo và thả các tệp vào đây, hoặc nhấp để chọn tệp</p>
                </div>
              </section>
            )}
          </Dropzone>
        </div>
        <div className="showimages d-flex flex-wrap gap-3">
          {imgState.length > 0
            ? imgState.map((i, j) => (
                <div className="position-relative" key={j}>
                  <button
                    type="button"
                    onClick={() => dispatch(delImg(i.public_id))}
                    className="btn-close position-absolute"
                    style={{ top: "10px", right: "10px" }}
                  ></button>
                  <img src={i.url} alt="Product" width={200} height={200} />
                </div>
              ))
            : aProduct?.images?.map((i, j) => (
                <div className="position-relative" key={j}>
                  <button
                    type="button"
                    onClick={() => dispatch(delImg(i.public_id))}
                    className="btn-close position-absolute"
                    style={{ top: "10px", right: "10px" }}
                  ></button>
                  <img src={i.url} alt="Product" width={200} height={200} />
                </div>
              ))}
        </div>
        <button
          className="btn btn-success border-0 rounded-3 my-5"
          type="submit"
        >
          Cập nhật sản phẩm
        </button>
      </form>
    </div>
  );
};

export default UpdateProduct;
