import React, { useEffect, useState } from 'react'
import { CiSearch } from "react-icons/ci";
import { IoCartOutline } from "react-icons/io5";
import { FaRegUser } from "react-icons/fa";
import { useDispatch, useSelector } from 'react-redux';
import { Link, useNavigate } from 'react-router-dom';
import { getCart } from '../features/users/userSlice';
import { searchInput } from '../features/products/productSlice';
import "../App.css"
export default function Header() {
  const dispatch = useDispatch();
  const navigate = useNavigate();
	const [values, setValues] = useState();

  const userState = useSelector(state => state.auth.user);
  const cartUser = useSelector(state => state.auth.cartUser);
  useEffect(()=>{
    if(userState !== null){
      dispatch(getCart())
    }
  },[])
  const handleSubmit = async (e) => {
		e.preventDefault();
		dispatch(searchInput(values.keyword))
		navigate('/search')
	};
  return (
    <>
    <header>
      <div className="top-header">
        <span>Sinh nhật cực vui - siêu sale cực chất</span>
      </div>
    </header>
    <header className='container'>
      <div className="container">
        <div className="py-3 d-flex align-items-center justify-content-between">
          <div className="">
            <Link to='/'>
              <img width="216px" src={`${process.env.PUBLIC_URL}/logo.png`} alt="" />
            </Link>
          </div>
          <div className="">
            <div className="">
              <form action="" className='search' onSubmit={handleSubmit}>
                <input 
                  type="text" 
                  onChange={(e) => setValues({ ...values, keyword: e.target.value })}
                  placeholder='Bạn cần tìm gì hôm nay...'/>
                <button 
                  className='btn-search d-flex align-items-center justify-content-center '
                  type='submit'>
                  <CiSearch className='fs-5 text-white'/>
                </button>
              </form>
            </div>
          </div>
          <div className="d-flex gap-10 align-items-center justify-content-center">
            <div className="text-center">
              <Link to='/cart' className='link-hover position-relative'>
                <IoCartOutline className='fs-5'/>
                <span className='cart-count'>{cartUser?.length}</span>
                <p className='mb-0'>Giỏ hàng</p>
              </Link>
            </div>
            {userState !== null ? (
                <div className="dropdown" style={{ padding: "12px" }}>
                  <button
                    className="dropdown-toggle bg-white d-flex align-items-center"
                    type="button"
                    style={{ border: "none", fontWeight: "600" }}
                    data-bs-toggle="dropdown"
                    aria-expanded="false">
                    <p className='mb-0 d-flex align-items-center'>
                      <FaRegUser className='fs-5 me-2' />
                      {userState?.name}
                    </p>
                  </button>
                  <ul className="dropdown-menu">
                    <li><Link className="dropdown-item" to="/account">Tài khoản</Link></li>
                    <li><Link className="dropdown-item" to="/my-order">Đơn hàng của tôi</Link></li>
                    <li><Link className="dropdown-item" to="/update-account">Cập nhật tài khoản</Link></li>
                    <li><a
                      className="dropdown-item"
                      onClick={() => {
                        sessionStorage.clear();
                        localStorage.clear();
                        window.location.reload();
                        navigate('/');
                      }}>
                      Đăng xuất
                  </a></li>
                  </ul>
                </div>
              ) : (
                <>
                    <div className="text-center">
                      <Link to='/login' className='link-hover'>
                        <FaRegUser className='fs-5'/>
                        <p className='mb-0'>Tài khoản</p>
                      </Link>
                    </div>
                </>
              )}
          </div>
        </div>
      </div>
    </header>
    <header className=' header-bottom'>
        <div className="container py-4" style={{width:"800px",margin:"0 auto",fontWeight:"600"}}>
          <ul className='m-0 p-0 d-flex align-items-center justify-content-between'>
            <li className='menu-li'>
              <Link to="/" className='menu text-white'>TRANG CHỦ</Link>
            </li>
            <li className='menu-li'>
              <Link to="/product" className='menu text-white'>SẢN PHẨM</Link>
            </li>
            <li className='menu-li'>
              <Link to="/blog" className='menu text-white'>BLOG</Link>
            </li>
            <li className='menu-li'>
              <Link to="/contact" className='menu text-white'>LIÊN HỆ</Link>
            </li>
            <li className='menu-li'>
              <Link to="/review" className='menu text-white'>GIỚI THIỆU</Link>
            </li>
          </ul>
        </div>
    </header>
    </>
  )
}
