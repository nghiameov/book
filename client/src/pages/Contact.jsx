import React from 'react'
import Breadcrumd from '../components/Breadcrumd'

export default function Contact() {
  return (
    <>
        <Breadcrumd title="Liên hệ"/> 
        <div className="container py-3">
                    <h3 style={{color:"#e44c2a"}}>LIÊN HỆ VỚI CHÚNG TÔI</h3>
            <div className="row d-flex align-items-center justify-content-end">
                <div className="col-12">
                <iframe src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3723.473788453536!2d105.73252651220471!3d21.053730980520868!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x31345457e292d5bf%3A0x20ac91c94d74439a!2zVHLGsOG7nW5nIMSQ4bqhaSBo4buNYyBDw7RuZyBuZ2hp4buHcCBIw6AgTuG7mWk!5e0!3m2!1svi!2s!4v1754454506929!5m2!1svi!2s" 
                        width="100%" 
                        height="450" 
                        style={{border:"0"}} allowfullscreen="" loading="lazy" referrerpolicy="no-referrer-when-downgrade"></iframe>
                </div>
            </div>
            <div className="row mt-4">
                <div className="col-6">
                    <p>Địa chỉ : <strong>Công Ty Cổ Phần Phát Hành Sách Đăng Nghĩa Bookstore</strong></p>
                    <p>Email : <strong>cskh@dangnghiabookstore.com.vn</strong></p>
                    <p>Số điện thoại : <strong>0797020032</strong></p>
                </div>
            </div>
        </div>
    </>
  )
}
