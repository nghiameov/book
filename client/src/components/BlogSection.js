// src/components/BlogSection.js
import React, { useState } from "react";
import Blog from "../components/Blog";
import { useSelector } from "react-redux";

const BlogSection = () => {
  const blogState = useSelector((state) => state.blog?.blogs);
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 3; // Số bài blog mỗi trang

  console.log("blogState", blogState);
  // Tính toán số trang
  const totalPages = Math.ceil(blogState.length / itemsPerPage);

  // Xác định phạm vi bài blog cần hiển thị
  const currentBlogs = blogState.slice(
    (currentPage - 1) * itemsPerPage,
    currentPage * itemsPerPage
  );

  // Xử lý thay đổi trang
  const handlePageChange = (pageNumber) => {
    // Đảm bảo không thay đổi trang ngoài phạm vi
    if (pageNumber >= 1 && pageNumber <= totalPages) {
      setCurrentPage(pageNumber);
    }
  };

  return (
    <section className="container py-5">
      <div className="pb-4">
        <h3 className="title text-center">BLOG</h3>
      </div>
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "flex-start",
        }}
      >
        {Array.isArray(currentBlogs) &&
          currentBlogs.map((e, index) => <Blog key={index} col={6} item={e} />)}
      </div>

      {/* Phân trang */}
      <div className="d-flex justify-content-center py-3">
        <nav>
          <ul className="pagination">
            <li
              className={`page-item ${currentPage === 1 ? "disabled" : ""}`}
              onClick={() => handlePageChange(currentPage - 1)}
            >
              <span className="page-link">Previous</span>
            </li>
            {[...Array(totalPages).keys()].map((number) => (
              <li
                key={number + 1}
                className={`page-item ${
                  currentPage === number + 1 ? "active" : ""
                }`}
                onClick={() => handlePageChange(number + 1)}
              >
                <span className="page-link">{number + 1}</span>
              </li>
            ))}
            <li
              className={`page-item ${
                currentPage === totalPages ? "disabled" : ""
              }`}
              onClick={() => handlePageChange(currentPage + 1)}
            >
              <span className="page-link">Next</span>
            </li>
          </ul>
        </nav>
      </div>
    </section>
  );
};

export default BlogSection;
