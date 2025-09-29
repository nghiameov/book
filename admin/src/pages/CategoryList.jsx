import React, { useEffect, useState } from "react";
import { Table, Input } from "antd";
import { useDispatch, useSelector } from "react-redux";
import {
  deleteCategory,
  getCategory,
} from "../feature/pcategory/pcategorySlice";
import { FaEdit } from "react-icons/fa";
import { MdDelete } from "react-icons/md";
import { Link } from "react-router-dom";
import CustomModel from "../components/CustomModel";

const { Search } = Input;

const columns = [
  {
    title: "#ID",
    dataIndex: "key",
  },
  {
    title: "Tên danh mục",
    dataIndex: "title",
    sorter: (a, b) => a.title.length - b.title.length,
  },
  {
    title: "Hành động",
    dataIndex: "action",
  },
];

const CategoryList = () => {
  const [open, setOpen] = useState(false);
  const [categoryId, setCategoryId] = useState("");
  const [searchText, setSearchText] = useState(""); // State lưu trữ từ khóa tìm kiếm
  const [currentPage, setCurrentPage] = useState(1); // State lưu trữ trang hiện tại
  const [pageSize, setPageSize] = useState(7); // Kích thước trang

  const showModal = (e) => {
    setOpen(true);
    setCategoryId(e);
  };

  const hideModal = () => {
    setOpen(false);
  };

  const dispatch = useDispatch();
  useEffect(() => {
    dispatch(getCategory());
  }, [dispatch]);

  const stateCategory = useSelector((state) => state.category.categories);
  const clonedCategory = [...stateCategory];
  const mapCategory = clonedCategory.slice().reverse();

  // Hàm loại bỏ dấu
  const removeDiacritics = (str) => {
    return str.normalize("NFD").replace(/[\u0300-\u036f]/g, "");
  };

  // Hàm lọc danh sách category dựa trên từ khóa tìm kiếm không phân biệt dấu
  const filteredData = mapCategory.filter((item) =>
    removeDiacritics(item.title)
      .toLowerCase()
      .includes(removeDiacritics(searchText).toLowerCase())
  );

  // Phân trang dữ liệu
  const paginatedData = filteredData.slice(
    (currentPage - 1) * pageSize,
    currentPage * pageSize
  );

  const data1 = [];
  for (let i = 0; i < paginatedData.length; i++) {
    data1.push({
      key: (currentPage - 1) * pageSize + i + 1,
      title: paginatedData[i].title,
      action: (
        <div className="d-flex align-items-center">
          <Link
            to={`/admin/category/${paginatedData[i]._id}`}
            className="btn-list text-decoration-none me-3"
          >
            {" "}
            <span className="btn-edit">Sửa</span>
          </Link>
          <button className="btn-list text-decoration-none me-2">
            <span
              className="btn-delete"
              onClick={() => {
                showModal(paginatedData[i]._id);
              }}
            >
              Xóa
            </span>
          </button>
        </div>
      ),
    });
  }

  const deleteCt = (e) => {
    dispatch(deleteCategory(e));
    setOpen(false);
    setTimeout(() => {
      dispatch(getCategory());
    }, 100);
  };

  return (
    <div className="box-table">
      <h3 className="mb-4 title">Danh sách danh mục sản phẩm</h3>
      <div className="box-top-table">
        <div className="col-2">
          <Link to="/admin/category" className="btn-add">
            Thêm danh mục
          </Link>
        </div>
        <div className="col-4">
          <Search
            placeholder="Tìm kiếm danh mục"
            allowClear
            onChange={(e) => setSearchText(e.target.value)}
            className="search-admin"
          />
        </div>
      </div>
      <div className="mt-3">
        <Table
          columns={columns}
          dataSource={data1}
          pagination={{
            current: currentPage,
            pageSize: pageSize,
            total: filteredData.length,
            onChange: (page, pageSize) => {
              setCurrentPage(page);
              setPageSize(pageSize);
            },
          }}
        />
      </div>
      <CustomModel
        hideModal={hideModal}
        open={open}
        performAction={() => {
          deleteCt(categoryId);
        }}
        title="Are you sure you want to delete this category ?"
      />
    </div>
  );
};

export default CategoryList;
