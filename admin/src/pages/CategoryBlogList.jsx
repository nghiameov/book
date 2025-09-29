import React, { useEffect, useState } from "react";
import { Table, Input } from "antd";
import { useDispatch, useSelector } from "react-redux";
import { FaEdit } from "react-icons/fa";
import { MdDelete } from "react-icons/md";
import { Link } from "react-router-dom";
import CustomModel from "../components/CustomModel";
import {
  deleteCategoryBlog,
  getCategoryBlog,
} from "../feature/blogCategory/categoryBlogSlice";

// Hàm để chuẩn hóa chuỗi văn bản không dấu
const normalizeString = (str) => {
  return str.normalize("NFD").replace(/[\u0300-\u036f]/g, "");
};

const { Search } = Input;

const columns = [
  {
    title: "#ID",
    dataIndex: "key",
  },
  {
    title: "Tên danh mục tin tức",
    dataIndex: "title",
    sorter: (a, b) => a.title.length - b.title.length,
  },
  {
    title: "Hành động",
    dataIndex: "action",
  },
];

const CategoryBlogList = () => {
  const [open, setOpen] = useState(false);
  const [categoryId, setCategoryId] = useState("");
  const [searchText, setSearchText] = useState("");

  const showModal = (e) => {
    setOpen(true);
    setCategoryId(e);
  };

  const hideModal = () => {
    setOpen(false);
  };

  const dispatch = useDispatch();
  useEffect(() => {
    dispatch(getCategoryBlog());
  }, [dispatch]);

  const stateCategory = useSelector((state) => state.categoryBlog.categoryBlog);
  const clonedCategory = [...stateCategory];
  const mapCategory = clonedCategory.slice().reverse();

  // Lọc dữ liệu dựa trên từ khóa tìm kiếm không phân biệt dấu
  const filteredData = mapCategory.filter((item) =>
    normalizeString(item.title).toLowerCase().includes(normalizeString(searchText).toLowerCase())
  );

  const data1 = filteredData.map((item, index) => ({
    key: index + 1,
    title: item.title,
    action: (
      <div className="d-flex align-items-center">
        <Link
          to={`/admin/categoryblog/${item._id}`}
          className="btn-list text-decoration-none me-3"
        >
          <span className="btn-edit">Sửa</span>
        </Link>
        <button className="btn-list text-decoration-none me-2">
          <span
            className="btn-delete"
            onClick={() => {
              showModal(item._id);
            }}
          >
            Xóa
          </span>
        </button>
      </div>
    ),
  }));

  const deleteCt = (e) => {
    dispatch(deleteCategoryBlog(e));
    setOpen(false);
    setTimeout(() => {
      dispatch(getCategoryBlog());
    }, 100);
  };

  return (
    <div className="box-table">
      <h3 className="mb-4 title">Danh sách danh mục tin tức</h3>
      <div className="box-top-table">
        <div className="col-2">
          <Link to="/admin/category-blog" className="btn-add">
            Thêm danh mục tin tức
          </Link>
        </div>
        <div className="col-4">
          <Search
            placeholder="Tìm kiếm danh mục tin tức"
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
          pagination={{
            pageSize: 8,
          }}
        />
      </div>
      <CustomModel
        hideModal={hideModal}
        open={open}
        performAction={() => {
          deleteCt(categoryId);
        }}
        title="Bạn có chắc chắn muốn xóa danh mục tin tức này không?"
      />
    </div>
  );
};

export default CategoryBlogList;
