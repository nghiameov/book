import React, { useEffect, useState } from 'react';
import { Table, Input } from 'antd';
import moment from 'moment-timezone';
import { useDispatch, useSelector } from 'react-redux';
import { toast } from 'react-toastify'; 
import { Link } from 'react-router-dom';
import CustomModel from '../components/CustomModel';
import { deleteBlog, getBlogs } from '../feature/blog/blogSlice';

const { Search } = Input;

const columns = [
  {
    title: '#ID',
    dataIndex: 'key',
  },
  {
    title: 'Tên tin tức',
    dataIndex: 'title',
    sorter: (a, b) => a.title.length - b.title.length,
  },
  {
    title: 'Hình ảnh đại diện',
    dataIndex: 'image',
    render: (text, record) => (
      <div>
        {record?.image?.length > 0 && (
          <img
            key={record?.image[0]?._id}
            src={record?.image[0]?.url}
            alt={record?.title}
            style={{ width: '200px', height: '100px', objectFit: 'cover', marginRight: '5px' }}
          />
        )}
      </div>
    ),
  },
  {
    title: 'Danh mục',
    dataIndex: 'categoryBlog',
  },
  {
    title: 'Ngày tạo',
    dataIndex: 'createdAt',
  },
  {
    title: 'Hành động',
    dataIndex: 'action',
  },
];

const removeAccents = (str) => {
  return str.normalize("NFD").replace(/[\u0300-\u036f]/g, "");
};

const ListBlog = () => {
  const dispatch = useDispatch();
  useEffect(() => {
    dispatch(getBlogs());
  }, [dispatch]);

  const stateBlogs = useSelector(state => state?.blog?.blogs);
  const [searchText, setSearchText] = useState("");
  const [open, setOpen] = useState(false);
  const [userId, setUserId] = useState("");

  const showModal = (e) => {
    setOpen(true);
    setUserId(e);
  };

  const hideModal = () => {
    setOpen(false);
  };

  const filteredData = stateBlogs?.filter(item =>
    removeAccents(item?.title.toLowerCase()).includes(removeAccents(searchText.toLowerCase())) ||
    removeAccents(item?.categoryBlog.toLowerCase()).includes(removeAccents(searchText.toLowerCase()))
  );

  const deleteUs = (e) => {
    dispatch(deleteBlog(e));
    setOpen(false);
    toast.success("Đã xóa thành công");
    setTimeout(() => {
      dispatch(getBlogs());
    }, 100);
  };

  const data1 = filteredData?.map((item, index) => {
    if (item?.role === "admin") {
      return null;
    }
    return {
      key: index + 1,
      title: item?.title,
      image: item?.images,
      categoryBlog: item?.categoryBlog,
      createdAt: moment(item?.createdAt).tz("Asia/Ho_Chi_Minh").format("YYYY-MM-DD HH:mm:ss"),
      action: (
        <div className='d-flex align-items-center'>
          <Link to={`/admin/blog/${item?._id}`} className='btn-list text-decoration-none me-3'>
            <span className='btn-edit'>Sửa</span>
          </Link>
          <button className='btn-list text-decoration-none me-2'>
            <span className='btn-delete' onClick={() => showModal(item._id)}>
              Xóa
            </span>
          </button>
        </div>
      ),
    };
  }).filter(item => item !== null);

  return (
    <div className="box-table">
      <h3 className='mb-4 title'>
        Danh sách tin tức
      </h3>
      <div className="box-top-table">
        <div className="col-2">
          <Link to="/admin/add-blog" className="btn-add">
            Thêm tin tức
          </Link>
        </div>
        <div className="col-4">
          <Search
            placeholder="Tìm kiếm tin tức"
            allowClear
            onChange={(e) => setSearchText(e.target.value)}
            className="search-admin"
          />
        </div>
      </div>
      <div className="">
        <Table
          columns={columns}
          dataSource={data1}
          pagination={{ pageSize: 4 }}
        />
      </div>
      <CustomModel
        hideModal={hideModal}
        open={open}
        performAction={() => { deleteUs(userId) }}
        title="Bạn có muốn xóa tin tức này không ?" />
    </div>
  );
};

export default ListBlog;
