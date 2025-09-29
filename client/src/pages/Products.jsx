import React, { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { getAllProduct } from '../features/products/productSlice';
import { getAllCategory } from '../features/Category/categorySlice';
import Product from '../components/Product';

const truncateString = (str, num) => {
  if (str.length <= num) {
    return str;
  }
  return str.slice(0, num) + '...';
};

export default function Products() {
  const dispatch = useDispatch();
  const [filter, setFilter] = useState({ priceRange: '', name: '', category: '' });
  const [selectedCategories, setSelectedCategories] = useState([]);
  const [sortOrder, setSortOrder] = useState('');
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 6; // Số sản phẩm trên mỗi trang

  useEffect(() => {
    dispatch(getAllProduct());
    dispatch(getAllCategory());
  }, [dispatch]);

  const productState = useSelector(state => state.product?.products);
  const categoryState = useSelector(state => state.category?.category);

  const handleFilterChange = (e) => {
    const { name, value } = e.target;
    setFilter(prevFilter => ({
      ...prevFilter,
      [name]: value
    }));
  };

  const handlePriceRangeChange = (e) => {
    setFilter(prevFilter => ({
      ...prevFilter,
      priceRange: e.target.value
    }));
  };

  const handleSortOrderChange = (e) => {
    setSortOrder(e.target.value);
  };

  const handleCategorySelect = (category) => {
    setSelectedCategories(prevSelectedCategories => {
      if (prevSelectedCategories.includes(category)) {
        return prevSelectedCategories.filter(c => c !== category);
      } else {
        return [...prevSelectedCategories, category];
      }
    });
  };

  const handlePageChange = (pageNumber) => {
    setCurrentPage(pageNumber);
  };

  const priceRanges = [
    { label: 'Tất cả', value: '' },
    { label: 'Dưới 100.000', value: '0-100000' },
    { label: 'Từ 100.000 - 300.000', value: '100000-300000' },
    { label: 'Từ 300.000 - 1.000.000', value: '300000-1000000' },
    { label: 'Trên 1.000.000', value: '1000000-' }
  ];

  const filterProducts = (products) => {
    let filtered = products && products?.filter(product => {
      const matchesName = product.title.toLowerCase().includes(filter.name.toLowerCase());
      const matchesCategory = selectedCategories.length === 0 || selectedCategories.includes(product.category);

      let matchesPrice = true;
      if (filter.priceRange) {
        const [minPrice, maxPrice] = filter.priceRange.split('-').map(p => parseFloat(p));
        matchesPrice = product.priceSale >= minPrice && (isNaN(maxPrice) || product.priceSale <= maxPrice);
      }

      return matchesPrice && matchesName && matchesCategory;
    });

    if (sortOrder === 'asc') {
      filtered = filtered.sort((a, b) => a.priceSale - b.priceSale);
    } else if (sortOrder === 'desc') {
      filtered = filtered.sort((a, b) => b.priceSale - a.priceSale);
    }

    return filtered;
  };

  const filteredProducts = filterProducts(productState);
  const totalPages = Math.ceil(filteredProducts.length / itemsPerPage);
  const currentProducts = filteredProducts.slice(
    (currentPage - 1) * itemsPerPage,
    currentPage * itemsPerPage
  );

  return (
    <div className='container py-5'>
      <div className="" style={{display:"flex", justifyContent:"space-between", alignItems:"flex-start"}}>
        <div className="col-md-3" style={{backgroundColor:"#333", color:"#fff", height:"100vh", padding:"20px"}}>
          {/* Filter Section */}
          <div>
            <h6 className="mb-2 title_pr">Tên sản phẩm</h6>
            <input 
              type="text" 
              name="name" 
              placeholder="Tìm kiếm theo tên" 
              value={filter.name} 
              onChange={handleFilterChange} 
              className="form-control mb-3"
            />
          </div>
          <div>
            <h6 className="mb-2 pt-3 title_pr">Giá tiền</h6>
            {priceRanges.map(range => (
              <div key={range.value} className="form-check">
                <input
                  className="form-check-input"
                  type="radio"
                  name="priceRange"
                  value={range.value}
                  checked={filter.priceRange === range.value}
                  onChange={handlePriceRangeChange}
                />
                <label className="form-check-label">
                  {range.label}
                </label>
              </div>
            ))}
          </div>
          <div>
            <h6 className="mb-2 pt-3 title_pr">Danh mục</h6>
            {Array.isArray(categoryState) && categoryState.map((category, index) => (
              <div key={category._id} className="form-check">
                <input
                  className="form-check-input"
                  type="checkbox"
                  name="category"
                  value={category.title}
                  checked={selectedCategories.includes(category.title)}
                  onChange={() => handleCategorySelect(category.title)}
                />
                <label className="form-check-label">
                  {category.title}
                </label>
              </div>
            ))}
          </div>
        </div>
        <div className="col-md-9">
          <div className="d-flex align-items-center justify-content-between mb-4" style={{backgroundColor:"#333", padding:"8px 15px 8px 25px", color:"#fff"}}>
            <h6>Danh sách sản phẩm</h6>
            <select 
              name="sortOrder" 
              value={sortOrder} 
              onChange={handleSortOrderChange} 
              className="form-control"
              style={{width:"200px"}}
            >
              <option value="">Chọn thứ tự</option>
              <option value="asc">Giá tăng dần</option>
              <option value="desc">Giá giảm dần</option>
            </select>
          </div>
          <div className="" style={{display:"flex", justifyContent:"start", flexWrap:"wrap", alignItems:"flex-start"}}>
            {currentProducts && currentProducts.map((e, index) => (
              <Product item={e} key={index} col={3}/>
            ))}
          </div>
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
                    className={`page-item ${currentPage === number + 1 ? "active" : ""}`}
                    onClick={() => handlePageChange(number + 1)}
                  >
                    <span className="page-link">{number + 1}</span>
                  </li>
                ))}
                <li
                  className={`page-item ${currentPage === totalPages ? "disabled" : ""}`}
                  onClick={() => handlePageChange(currentPage + 1)}
                >
                  <span className="page-link">Next</span>
                </li>
              </ul>
            </nav>
          </div>
        </div>
      </div>
    </div>
  );
}
