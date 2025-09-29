import React, { useEffect, useState } from 'react';
import Breadcrumd from '../components/Breadcrumd';
import { Link } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { getAllBlog } from '../features/blog/blogSlice';
import ProductDescription from '../components/ProductDescription';
import { getAllCategorylog } from '../features/CategoryBlog/categoryBlogSlice';
import moment from 'moment-timezone';

export default function BlogCategory() {
  const dispatch = useDispatch();
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 2; // Adjust this value based on how many items you want per page

  useEffect(() => {
    dispatch(getAllBlog());
    dispatch(getAllCategorylog());
  }, [dispatch]);

  const blogState = useSelector(state => state.blog?.blogs);
  const categoryBlogState = useSelector(state => state.categoryBlog?.categoryBlog);

  const handleCategorySelect = (category) => {
    setSelectedCategory(category);
    setCurrentPage(1); // Reset to first page when category changes
  };

  const filteredBlogs = selectedCategory === 'All'
    ? blogState
    : blogState.filter(blog => blog.categoryBlog === selectedCategory);

  // Calculate the current blogs to display based on pagination
  const indexOfLastBlog = currentPage * itemsPerPage;
  const indexOfFirstBlog = indexOfLastBlog - itemsPerPage;
  const currentBlogs = filteredBlogs.slice(indexOfFirstBlog, indexOfLastBlog);

  // Handle page change
  const paginate = (pageNumber) => setCurrentPage(pageNumber);

  return (
    <div>
      <Breadcrumd title="Blog" />
      <div className="container py-5">
        <div className="row">
          <div className="col-8">
            <div className="pb-4">
              <h5>Danh sách tin tức</h5>
            </div>
            <div>
              {Array.isArray(currentBlogs) && currentBlogs.map((e, index) => (
                <div className="blog-list d-flex mb-3" key={index} style={{ borderBottom: '1px solid #ccc', paddingBottom: '15px' }}>
                  <div>
                    <Link to={`/blog/${e?._id}`}>
                      <img src={e?.images[0]?.url}
                        width="247px"
                        height="185px"
                        alt="blog"
                        style={{ borderRadius: '5px' }}
                      />
                    </Link>
                  </div>
                  <div className="content-blog" style={{ padding: "0 0 0 20px" }}>
                    <Link to={`/blog/${e?._id}`}>
                      <h6 style={{ fontWeight: '600', fontSize: '18px' }}>{e?.title}</h6>
                    </Link>
                    <p className='mt-2 mb-0' style={{ fontSize: "12px", color: "#888" }}>
                      {moment(e?.createdAt).tz("Asia/Ho_Chi_Minh").format("YYYY-MM-DD HH:mm:ss")}
                    </p>
                    <p style={{ fontSize: '14px', color: '#555' }}>
                      <ProductDescription description={e?.description && e?.description?.length > 80 ? e?.description?.substring(0, 80) + '...' : e?.description} />
                    </p>
                  </div>
                </div>
              ))}
            </div>
            {/* Pagination */}
            <div className="pagination justify-content-center mt-4">
              <ul className="pagination">
                {[...Array(Math.ceil(filteredBlogs.length / itemsPerPage)).keys()].map(number => (
                  <li key={number + 1} className={`page-item ${currentPage === number + 1 ? 'active' : ''}`}>
                    <button onClick={() => paginate(number + 1)} className="page-link">
                      {number + 1}
                    </button>
                  </li>
                ))}
              </ul>
            </div>
          </div>
          <div className="col-4" style={{backgroundColor:"#333", color:"#fff", borderRadius:"5px"}}>
            <h4 className='title_blog'>Danh mục tin tức</h4>
            <ul className='m-0 p-0'>
              <li
                className={`mb-2 list-blogcategory ${selectedCategory === 'All' ? 'active' : ''}`}
                onClick={() => handleCategorySelect('All')}
                style={{ cursor: 'pointer', fontWeight: selectedCategory === 'All' ? 'bold' : 'normal' }}
              >
                Tất cả
              </li>
              {Array.isArray(categoryBlogState) && categoryBlogState.map((e, index) => (
                <li
                  className={`mb-2 list-blogcategory ${selectedCategory === e.title ? 'active' : ''}`}
                  key={index}
                  onClick={() => handleCategorySelect(e.title)}
                  style={{ cursor: 'pointer', fontWeight: selectedCategory === e.title ? 'bold' : 'normal' }}
                >
                  {e?.title}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}
