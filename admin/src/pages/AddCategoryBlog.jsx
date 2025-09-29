import React, { useEffect } from 'react';
import CustomInput from '../components/CustomInput';
import { useDispatch, useSelector } from "react-redux";
import { useNavigate, useParams } from "react-router-dom";
import { toast } from "react-toastify";
import * as yup from "yup";
import { useFormik } from "formik";
import { createCategoryBlog, getIdCategoryBlog, updateCategoryBlog, resetState } from '../feature/blogCategory/categoryBlogSlice';

let schema = yup.object().shape({
  title: yup.string().required("Tên không để trống")
});

const AddCategoryBlog = () => {
    const dispatch = useDispatch();
    const navigate = useNavigate();
    const { id } = useParams();
    const categoryBlog = useSelector((state) => state.categoryBlog);
    const { categoryBlogName } = categoryBlog;

    useEffect(() => {
        if (id) {
            dispatch(getIdCategoryBlog(id));
        } else {
            dispatch(resetState());
        }
    }, [id, dispatch]);

    const formik = useFormik({
        enableReinitialize: true,
        initialValues: {
            title: categoryBlogName || "",
        },
        validationSchema: schema,
        onSubmit: (values) => {
            if (id) {
                const data = { _id: id, categoryData: values };
                dispatch(updateCategoryBlog(data))
                    .unwrap()
                    .then(() => {
                        dispatch(resetState());
                        toast.success("Cập nhật thành công!");
                        navigate("/admin/list-categoryblog");
                    })
                    .catch((error) => {
                        toast.error("Có lỗi xảy ra, " + error.response.data.message);
                    });
            } else {
                dispatch(createCategoryBlog(values))
                    .unwrap()
                    .then(() => {
                        formik.resetForm();
                        dispatch(resetState());
                        toast.success("Thêm vào danh sách thành công");
                        navigate('/admin/list-categoryblog');
                    })
                    .catch((error) => {
                        console.log("rể", error.response.data)

                        toast.error("Có lỗi xảy ra, " + error.response.data.message);
                    });
            }
        },
    });

    return (
        <div className="box-table">
            <h3 className='mb-4 title'>{id ? "Sửa" : "Thêm"} danh mục Blog</h3>
            <div className="">
                <form onSubmit={formik.handleSubmit}>
                    <CustomInput 
                        type="text" 
                        label="Nhập danh mục blog"
                        onchange={formik.handleChange("title")}
                        onBlur={formik.handleBlur("title")}
                        val={formik.values.title}
                    />
                    <div className="error">
                        {formik.touched.title && formik.errors.title}
                    </div>
                    <button type='submit' className='btn btn-success border-0 rounded-3 my-5'>
                        {id ? "Sửa" : "Thêm"}
                    </button>
                </form>
            </div>
        </div>
    );
};

export default AddCategoryBlog;
