import React, { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { toast } from "react-toastify";
import * as yup from "yup";
import { useFormik } from "formik";
import { useDispatch, useSelector } from "react-redux";
import Dropzone from "react-dropzone";
import { delImg, resetImages, uploadImg } from "../feature/upload/uploadSlice";
import { createSlide, getIdSlide, getSlides, resetState, updateSlide } from "../feature/slide/SlideSlice";

const schema = yup.object().shape({
  images: yup.array().of(
    yup.object().shape({
      public_id: yup.string().required("Mã công khai là bắt buộc"),
      url: yup.string().required("URL hình ảnh là bắt buộc"),
    })
  ).min(1, "Cần ít nhất một hình ảnh").required("Hình ảnh là bắt buộc"),
});

const AddSlide = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { id } = useParams();
  const imgState = useSelector((state) => state?.upload?.images);
  const imagesAslide = useSelector((state) => state?.slide?.aSlide?.images || []);
  const [uploadStatus, setUploadStatus] = useState({ message: "", error: false });

  useEffect(() => {
    if (id) {
      dispatch(getIdSlide(id));
    }
  }, [id, dispatch]);

  const formik = useFormik({
    initialValues: {
      images: [],
    },
    validationSchema: schema,
    onSubmit: (values) => {
      if (id) {
        const data = { _id: id, slideData: values };
        dispatch(updateSlide(data))
          .unwrap()
          .then(() => {
            dispatch(resetImages());
            toast.success("Cập nhật slide thành công");
            navigate("/admin/list-slide");
            setTimeout(() => {
              dispatch(getSlides());
            }, 300);
          })
          .catch(() => toast.error("Có lỗi xảy ra khi cập nhật slide"));
      } else {
        dispatch(createSlide(values))
          .unwrap()
          .then(() => {
            formik.resetForm();
            toast.success("Thêm slide thành công");
            setTimeout(() => {
              dispatch(resetState());
              dispatch(resetImages());
              navigate('/admin/list-slide');
              setTimeout(() => {
                dispatch(getSlides());
              }, 300);
            }, 100);
          })
          .catch(() => toast.error("Có lỗi xảy ra khi thêm slide"));
      }
    },
  });

  useEffect(() => {
    if (id && imagesAslide.length > 0) {
      formik.setFieldValue('images', imagesAslide);
    }
  }, [imagesAslide, id]);

  useEffect(() => {
    if (imgState.length > 0) {
      formik.setFieldValue('images', imgState);
    }
  }, [imgState]);

  const handleDeleteImage = (public_id) => {
    dispatch(delImg(public_id));
    const updatedImages = formik.values.images.filter(img => img.public_id !== public_id);
    formik.setFieldValue('images', updatedImages);
  };

  const handleDrop = (acceptedFiles) => {
    setUploadStatus({ message: "Đang tải lên...", error: false });
    dispatch(uploadImg(acceptedFiles))
      .unwrap()
      .then(() => {
        setUploadStatus({ message: "Hình ảnh đã được tải lên thành công", error: false });
      })
      .catch(() => {
        setUploadStatus({ message: "Có lỗi xảy ra khi tải lên hình ảnh", error: true });
      });
  };

  return (
    <div className="box-table">
      <h3 className="mb-4 title">{id ? "Sửa " : "Thêm "} Slide</h3>
      <div>
        <form onSubmit={formik.handleSubmit} className="d-flex gap-3 flex-column">
          <div className="">
            <Dropzone onDrop={handleDrop}>
              {({ getRootProps, getInputProps }) => (
                <section>
                  <div {...getRootProps()}>
                    <input {...getInputProps()} />
                    <p className="border-1 p-5 text-center" style={{backgroundColor:"#333", color:"#fff", borderRadius:"20px"}}>Kéo và thả một số tệp vào đây, hoặc nhấp để chọn tệp</p>
                  </div>
                </section>
              )}
            </Dropzone>
            {uploadStatus.message && (
              <div className={`mt-2 ${uploadStatus.error ? "text-danger" : "text-success"} text-center`}>
                {uploadStatus.message}
              </div>
            )}
          </div>
          <div className="showimages d-flex flex-wrap gap-3">
            {formik.values.images?.map((i, j) => (
              <div className="position-relative" key={j}>
                <button
                  type="button"
                  onClick={() => handleDeleteImage(i.public_id)}
                  className="btn-close position-absolute"
                  style={{ top: "10px", right: "10px" }}
                ></button>
                <img src={i.url} alt="" width={200} height={200} />
              </div>
            ))}
          </div>
          {formik.errors.images && formik.touched.images ? (
            <div className="text-danger">{formik.errors.images}</div>
          ) : null}
          <button className="btn btn-primary border-0 rounded-3 my-5" type="submit">
            {id ? "Cập nhật" : "Thêm"}
          </button>
        </form>
      </div>
    </div>
  );
};

export default AddSlide;
