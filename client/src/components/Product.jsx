import React from 'react';
import { Link } from 'react-router-dom';
import './Product.css';

export default function Product({ col, item }) {
  const originalPrice = item?.price || 0;
  const salePrice = item?.priceSale || 0;
  const discountPercentage = originalPrice > 0 ? ((originalPrice - salePrice) / originalPrice) * 100 : 0;

  const formatCurrency = (value) =>
    new Intl.NumberFormat('vi-VN', { style: 'currency', currency: 'VND' }).format(value);

  const randomViews = Math.floor(Math.random() * 10000) + 1; // Random số lượt xem từ 1 đến 1000

  return (
    <div className={`product mb-4 p-2 py-2`} style={{marginLeft:"20px", maxWidth:"300px", width:"100%"}}>
      <Link to={`/product/${item?._id}`} className="product-link">
        <img
          style={{ borderRadius: '10px' }}
          width="100%"
          height="300px"
          src={item?.images[0]?.url}
          alt={item?.title}
          className="product-image"
        />
        <div className="content p-3">
          <h6 className="product-title mb-2">
            <Link to={`/product/${item?._id}`} className="product-title-link">
              {item?.title}
            </Link>
          </h6>
          <div className="product-views">
            Lượt xem: {randomViews}
          </div>
          <div className="product-pricing">
            {salePrice > 0 ? (
              <>
                <div>
                  <p className="sale-price mb-0">{formatCurrency(salePrice)}</p>
                  <p className="mb-0 text-decoration">{formatCurrency(originalPrice)}</p>
                </div>
                <p className="discount mb-0">-{Math.round(discountPercentage)}%</p>
              </>
            ) : (
              <p className="sale-price mb-0">{formatCurrency(originalPrice)}</p>
            )}
          </div>

          <div className="bg-buy">Chi tiết sản phẩm</div>

          
        </div>
      </Link>
    </div>
  );
}
