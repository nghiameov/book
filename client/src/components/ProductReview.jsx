import React from 'react';
import './ProductReviews.css'; // Import the CSS file for styling

const ProductReviews = ({ reviews }) => {
  return (
    <div className="product-reviews" style={{ margin: "0 10px" }}>
      {reviews.length === 0 ? (
        <p className="no-reviews">Chưa có đánh giá nào cho sản phẩm này.</p>
      ) : (
        <ul className="reviews-list">
          {reviews.map((review) => (
            <li key={review._id} className="review-item">
              <small className="review-author">
                Đánh giá bởi: {review.postedby?.name || "Người dùng"}
              </small>
              <div className="review-content">
                <p className="review-comment">Nội dung: {review.comment}</p>
              </div>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
};

export default ProductReviews;
