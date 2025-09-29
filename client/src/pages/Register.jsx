import React, { useEffect, useState } from 'react'
import {useDispatch,useSelector} from 'react-redux'
import {Link, useNavigate } from 'react-router-dom';
import { useFormik } from 'formik';
import * as Yup from 'yup';
import {toast} from 'react-toastify'
import { EmailOTP, register } from '../features/users/userSlice';


export default function Register() {
    const dispatch = useDispatch()
    // lưu dữ liệu OTP gửi về 
    const [OTP,setOTP] = useState("")
    const [OTPValue,setOTPValue] = useState("")
    const OTPState = useSelector(state=>state.auth.OTP?.OTP)
    const registerState = useSelector(state=>state.auth.regis)
    const navigate = useNavigate()
    const userState = useSelector(state => state.auth.user);

    useEffect(()=>{
        setOTP(OTPState)
    },[OTPState,registerState?.success])
    let userSchema = Yup.object().shape({
        email: Yup.string().email('Email should be valid').required('Yêu cầu nhập Email'), //required là hiển thị dòng lỗi phía dưới của input khi dữ liệu trống
        name: Yup.string().required('Yêu cầu nhập tên'),
        password: Yup.string().required('Yêu cầu nhập mật khẩu'),
        address: Yup.string().required('Yêu cầu nhập địa chỉ'),
        mobile: Yup.string().required('Yêu cầu nhập số điện thoại')
    });
    const formik = useFormik({
        initialValues: {
            email: "",
            name: "",
            password:"",
            address:"",
            mobile:""
        },
        validationSchema:userSchema,
        onSubmit: values => {
            if(OTPValue === OTP){
                dispatch(register(values))
                if(registerState!==null){
                    navigate('/login')
                }
            }else if(OTPValue==""){
                toast.error("Yêu cầu nhập mã OTP")
            }
            else{
                toast.error("Mã OTP sai. Vui lòng nhập lại")
            }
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
                <div className="">
                    <label htmlFor="exampleInputPassword1" className="form-label">
                        Nhập Email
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
                        Nhập tên
                    </label>
                    <input 
                        type="text" 
                        name="name"
                        value={formik.values.name}
                        onChange={formik.handleChange('name')}
                        onBlur={formik.handleBlur('name')}
                        placeholder="Nhập tên"
                        className="form-control" />
                </div>
                <div className="error mb-3">
                    {formik.touched.name && formik.errors.name ? (
                        <div>{formik.errors.name}</div>
                    ) : null}
                </div>
                <div className="">
                    <label htmlFor="exampleInputPassword1" className="form-label">
                        Nhập mật khẩu
                    </label>
                    <input 
                        type="password" 
                        name="name"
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

                <div className="">
                    <label htmlFor="exampleInputPassword1" className="form-label">
                        Nhập địa chỉ
                    </label>
                    <input 
                        type="text" 
                        name="address"
                        value={formik.values.address}
                        onChange={formik.handleChange('address')}
                        onBlur={formik.handleBlur('address')}
                        placeholder="Nhập địa chỉ"
                        className="form-control" />
                </div>
                <div className="error mb-3">
                    {formik.touched.address && formik.errors.address ? (
                        <div>{formik.errors.address}</div>
                    ) : null}
                </div>
                <div className="">
                    <label htmlFor="exampleInputPassword1" className="form-label">
                        Nhập số điện thoại
                    </label>
                    <input 
                        type="text" 
                        name="mobile"
                        value={formik.values.mobile}
                        onChange={formik.handleChange('mobile')}
                        onBlur={formik.handleBlur('mobile')}
                        placeholder="Nhập số điện thoại"
                        className="form-control" />
                </div>
                <div className="error mb-3">
                    {formik.touched.mobile && formik.errors.mobile ? (
                        <div>{formik.errors.mobile}</div>
                    ) : null}
                </div>
                <div className="mb-3 d-flex align-items-center justify-content-between">
                    <input 
                        type="text" 
                        placeholder='Nhập OTP ...' 
                        className='p-2' 
                        style={{fontSize:"12px"}}
                        onChange={(e)=>{
                            setOTPValue(e.target.value)
                        }}
                        />
                    <p className='button-res mb-0' style={{cursor:"pointer"}}
                        onClick={()=>{
                            dispatch(EmailOTP(formik.values.email))
                        }}
                        >Xác nhận OTP</p>
                </div>
                <p>Bạn đã có tài khoản ? <Link to='/login'>Tại đây</Link></p>
                <button type="submit" className="button-res w-100">Đăng ký</button>
                </form>
        </section>
    </section>
    </>
  )
}
