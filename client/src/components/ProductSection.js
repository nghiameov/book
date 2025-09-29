import React, { useState } from "react";
import Product from "./Product";

const ProductSection = ({ products = [] }) => {
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 4; // Số sản phẩm mỗi trang

  // Tính toán số trang
  const totalPages = Math.ceil(products.length / itemsPerPage);

  // Xác định phạm vi sản phẩm cần hiển thị
  const currentProducts = Array.isArray(products)
    ? products.slice(
        (currentPage - 1) * itemsPerPage,
        currentPage * itemsPerPage
      )
    : []; // Đảm bảo currentProducts là một mảng

  // Xử lý thay đổi trang
  const handlePageChange = (pageNumber) => {
    // Đảm bảo không thay đổi trang ngoài phạm vi
    if (pageNumber >= 1 && pageNumber <= totalPages) {
      setCurrentPage(pageNumber);
    }
  };

  return (
    <section className="container py-3">
      <h5 className="py-4">XU HƯỚNG MUA SẮM</h5>
      <div className="d-flex flex-wrap align-items-center justify-content-start row">
        {Array.isArray(currentProducts) &&
          currentProducts.map((e, index) => (
            <Product key={index} col={3} item={e} />
          ))}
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

export default ProductSection;
