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

export default function CategoryProduct() {
  const dispatch = useDispatch();
  const [filter, setFilter] = useState({ priceRange: '', name: '', category: '' });
  const [selectedCategory, setSelectedCategory] = useState('');
  const [sortOrder, setSortOrder] = useState('');

  useEffect(() => {
    dispatch(getAllProduct());
    dispatch(getAllCategory());
  }, [dispatch]);

  const productState = useSelector(state => state.product?.products || []);
  const categoryState = useSelector(state => state.category?.category || []);


  const filterProducts = (products) => {
    if (!Array.isArray(products)) {
      return [];
    }

    let filtered = products.filter(product => {
      const matchesName = product.title.toLowerCase().includes(filter.name.toLowerCase());
      const matchesCategory = product.category.toLowerCase().includes(filter.category.toLowerCase());

      let matchesPrice = true;
      if (filter.priceRange) {
        const [minPrice, maxPrice] = filter.priceRange.split('-').map(p => parseFloat(p));
        matchesPrice = product.price >= minPrice && (isNaN(maxPrice) || product.price <= maxPrice);
      }

      return matchesPrice && matchesName && matchesCategory;
    });

    if (sortOrder === 'asc') {
      filtered = filtered.sort((a, b) => a.price - b.price);
    } else if (sortOrder === 'desc') {
      filtered = filtered.sort((a, b) => b.price - a.price);
    }

    return filtered;
  };

  const filteredProducts = filterProducts(productState);

  const handleCategorySelect = (category) => {
    setSelectedCategory(category);
  };

  const filteredCategory = selectedCategory
    ? filteredProducts.filter(product => product.category === selectedCategory)
    : filteredProducts;

  return (
    <div className='container py-5'>
      <div className="row">
        <div className="col-md-4">
          <div className="mb-4">
            <h4 className='title_blog'>Danh mục sản phẩm</h4>
            <ul className='list-unstyled'>
              {/* <li 
                className={`mb-2 ${selectedCategory === '' ? 'active' : ''}`} 
                onClick={() => handleCategorySelect('')}
              >
                Tất cả
              </li> */}
              {
                Array.isArray(categoryState) && categoryState.map((e, index) => (
                  <li 
                    className={`mb-0 list-blogcategory ${selectedCategory === e.title ? 'active' : ''}`} 
                    key={index} 
                    onClick={() => handleCategorySelect(e.title)}
                  >
                    {e?.title}
                  </li>
                ))
              }
            </ul>
          </div>
        </div>
        <div className="col-md-8">
          <div className="d-flex align-items-center justify-content-between mb-4">
            <h6>Danh sách sản phẩm</h6>
          </div>
          <div className="row">
            {
              filteredCategory && filteredCategory.map((e, index) => (
                <Product item={e} key={index} col={4}/>
              ))
            }
          </div>
        </div>
      </div>
    </div>
  );
}
