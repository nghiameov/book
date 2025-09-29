import React from 'react';
import Breadcrumd from '../components/Breadcrumd';
import './Review.css'; // Import file CSS

export default function Review() {
  return (
    <>
      <Breadcrumd title="Giới thiệu" />
      <div className="review-container">
        <h1 className="title">Giới thiệu Đăng Nghĩa Bookstore</h1>
        <p className="intro-text">
          Thông tin giới thiệu Công Ty Cổ Phần Phát Hành Sách Đăng Nghĩa Bookstore
        </p>
        <h2 className="section-title">Nguồn nhân lực</h2>
        <p className="content">
          Để xây dựng Thương hiệu mạnh, một trong những định hướng quan trọng hàng đầu của Đăng Nghĩa Bookstore là chiến lược phát triển nguồn nhân lực - mấu chốt của mọi sự thành công.
        </p>
        <h2 className="section-title">Công ty FAHASA</h2>
        <p className="content">
          Công ty FAHASA chuyên kinh doanh: sách quốc văn, ngoại văn, văn hóa phẩm, văn phòng phẩm, dụng cụ học tập, quà lưu niệm, đồ chơi dành cho trẻ em… Một số Nhà sách trực thuộc Công ty FAHASA còn kinh doanh các mặt hàng siêu thị như: hàng tiêu dùng, hàng gia dụng, hóa mỹ phẩm…
        </p>
        {/* Add more sections here following the same structure */}
      </div>
    </>
  );
}
