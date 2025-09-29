import React, { useEffect, useState } from "react";
import { Table, Input } from "antd";
import { useDispatch, useSelector } from "react-redux";
import { deletePr, getProducts } from "../feature/product/productSlice";
import { toast } from "react-toastify";
import { Link } from "react-router-dom";
import CustomModel from "../components/CustomModel";

const { Search } = Input;

// Hàm loại bỏ dấu tiếng Việt
const removeDiacritics = (str) => {
  const diacriticsMap = {
    a: /[\u00E0-\u00E5]/g,
    e: /[\u00E8-\u00EB]/g,
    i: /[\u00EC-\u00EF]/g,
    o: /[\u00F2-\u00F6]/g,
    u: /[\u00F9-\u00FC]/g,
    y: /[\u00FD\u00FF]/g,
    A: /[\u00C0-\u00C5]/g,
    E: /[\u00C8-\u00CB]/g,
    I: /[\u00CC-\u00CF]/g,
    O: /[\u00D2-\u00D6]/g,
    U: /[\u00D9-\u00DC]/g,
    Y: /[\u00DD]/g,
  };

  return str.replace(
    /[\u00C0-\u00C5\u00C8-\u00CB\u00CC-\u00CF\u00D2-\u00D6\u00D9-\u00DC\u00DD\u00E0-\u00E5\u00E8-\u00EB\u00EC-\u00EF\u00F2-\u00F6\u00F9-\u00FC\u00FD\u00FF]/g,
    (match) => {
      for (const [base, pattern] of Object.entries(diacriticsMap)) {
        if (pattern.test(match)) return base;
      }
      return match;
    }
  );
};

const columns = [
  {
    title: "#ID",
    dataIndex: "key",
  },
  {
    title: "Tên sản phẩm",
    dataIndex: "title",
  },
  {
    title: "Hình ảnh",
    dataIndex: "images",
    render: (images) => (
      images && images.length > 0 ? 
        <img src={images[0].url} alt="product" style={{ width: '130px', height: 'auto' }} /> :
        <div style={{ width: "130px", height: "100px", backgroundColor: "#f0f0f0", display: "flex", alignItems: "center", justifyContent: "center" }}>No Image</div>
    ),
  },
  {
    title: "Nhãn hàng",
    dataIndex: "brand",
  },
  {
    title: "Danh mục",
    dataIndex: "category",
  },
  {
    title: "Giá",
    dataIndex: "price",

  },
  {
    title: "Giá khuyến mãi",
    dataIndex: "priceSale",

  },
  {
    title: "Hành động",
    dataIndex: "action",
  },
];

const ProductList = () => {
  const dispatch = useDispatch();
  const [open, setOpen] = useState(false);
  const [userId, setUserId] = useState("");
  const [searchText, setSearchText] = useState("");
  const [pagination, setPagination] = useState({
    current: 1,
    pageSize: 3,
  });

  useEffect(() => {
    dispatch(getProducts());
  }, [dispatch]);

  const productState = useSelector((state) => state.product.products);

  const showModal = (id) => {
    setOpen(true);
    setUserId(id);
  };

  const hideModal = () => {
    setOpen(false);
  };

  const handleDeleteProduct = (id) => {
    dispatch(deletePr(id));
    setOpen(false);
    toast.success("Đã xóa sản phẩm thành công");
    setTimeout(() => {
      dispatch(getProducts());
    }, 100);
  };

  const filteredData = productState?.filter(
    (item) =>
      removeDiacritics(item.title.toLowerCase()).includes(
        removeDiacritics(searchText.toLowerCase())
      ) ||
      removeDiacritics(item.brand.toLowerCase()).includes(
        removeDiacritics(searchText.toLowerCase())
      ) ||
      removeDiacritics(item.category.toLowerCase()).includes(
        removeDiacritics(searchText.toLowerCase())
      )
  );
  const data1 = filteredData.map((item, index) => ({
    key: index + 1 + (pagination.current - 1) * pagination.pageSize,
    title:
      item.title.length > 30 ? item.title.slice(0, 20) + "..." : item.title,
    images: item.images,
    brand: item.brand,
    category: item.category,
    price: new Intl.NumberFormat("vi-VN", {
      style: "currency",
      currency: "VND",
    }).format(item.price),
    priceSale: new Intl.NumberFormat("vi-VN", {
      style: "currency",
      currency: "VND",
    }).format(item?.priceSale),
    action: (
      <div className="d-flex align-items-center">
        <Link
          to={`/admin/product/${item._id}`}
          className="btn-list text-decoration-none me-3"
        >
          <span className="btn-edit">Sửa</span>
        </Link>
        <button className="btn-list text-decoration-none me-2">
          <span className="btn-delete" onClick={() => showModal(item._id)}>
            Xóa
          </span>
        </button>
      </div>
    ),
  }));

  const handleTableChange = (pagination) => {
    setPagination(pagination);
  };

  return (
    <div className="box-table">
      <h3 className="mb-4 title">Danh sách sản phẩm</h3>
      <div className="box-top-table">
        <div className="col-2">
          <Link to="/admin/add-product" className="btn-add">
            Thêm sản phẩm
          </Link>
        </div>
        <div className="col-4">
          <Search
            placeholder="Tìm kiếm sản phẩm"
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
            pageSize: pagination.pageSize,
          }}
          onChange={handleTableChange}
        />
      </div>
      <CustomModel
        hideModal={hideModal}
        open={open}
        performAction={() => handleDeleteProduct(userId)}
        title="Bạn có muốn xóa sản phẩm này không ?"
      />
    </div>
  );
};

export default ProductList;
