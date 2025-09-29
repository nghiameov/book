import React, { useEffect, useState } from 'react'
import {useDispatch,useSelector} from 'react-redux'
import {Link, useNavigate } from 'react-router-dom';
import { useFormik } from 'formik';
import * as Yup from 'yup';
import { login } from '../features/users/userSlice';


export default function Login() {
    const dispatch = useDispatch()
    const navigate = useNavigate()
    const userState = useSelector(state => state.auth.user);
    
    let userSchema = Yup.object().shape({
        email: Yup.string().email('Email should be valid').required('Yêu cầu nhập Email'), //required là hiển thị dòng lỗi phía dưới của input khi dữ liệu trống
        password: Yup.string().required('Yêu cầu nhập mật khẩu')
    });
    const formik = useFormik({
        initialValues: {
            email: "",
            password:""
        },
        validationSchema:userSchema,
        onSubmit: values => {
            dispatch(login(values))
            navigate('/')
        },
    });
    useEffect(()=>{
        if(userState !== null){
            navigate('/')
        }
    },[userState])
    return (
    <>
    <section className='bg-register'>
        <section className='container-xxl py-5 d-flex align-items-center justify-content-end'>
            <form onSubmit={formik.handleSubmit} className='bg-white p-5' style={{borderRadius:"10px",width:"500px"}}>
            <h5 className='mb-3 text-center'>Đăng nhập</h5>
                <div className="">
                    <label htmlFor="exampleInputPassword1" className="form-label">
                        Nhập email
                    </label>
                    <input 
                        type="email" 
                        name="email"
                        value={formik.values.email}
                        onChange={formik.handleChange('email')}
                        onBlur={formik.handleBlur('email')}
                        placeholder="Nhập địa chỉ email"
                        className="form-control" />
                </div>
                <div className="error mb-3">
                    {formik.touched.email && formik.errors.email ? (
                        <div>{formik.errors.email}</div>
                    ) : null}
                </div>
    
                <div className="">
                    <label htmlFor="exampleInputPassword1" className="form-label">
                        Nhập mật khẩu
                    </label>
                    <input 
                        type="password" 
                        name="password"
                        value={formik.values.password}
                        onChange={formik.handleChange('password')}
                        onBlur={formik.handleBlur('password')}
                        placeholder="Nhập mật khẩu"
                        className="form-control" />
                </div>
                <div className="error mb-3">
                    {formik.touched.password && formik.errors.password ? (
                        <div>{formik.errors.password}</div>
                    ) : null}
                </div>
                <p>Bạn chưa có tài khoản ? <Link to='/register'>Tại đây</Link></p>
                <button type="submit" className="button-res w-100">Đăng nhập</button>
                </form>
        </section>
    </section>
    </>
  )
}
