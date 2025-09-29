import React, { useEffect, useState } from "react";
import { Table, Input } from "antd";
import { useDispatch, useSelector } from "react-redux";
import { Link } from "react-router-dom";
import { getAllPackage } from "../feature/packageProduct/packageProductSlice";
import moment from "moment";

const { Search } = Input;

const removeAccents = (str) => {
  return str
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/đ/g, "d")
    .replace(/Đ/g, "D");
};

const truncateText = (text, maxLength) => {
  if (text.length > maxLength) {
    return text.slice(0, maxLength) + '...';
  }
  return text;
};

const columns = [
  {
    title: "#ID",
    dataIndex: "key",
  },
  {
    title: "Tên sản phẩm",
    dataIndex: "product",
    render: (text) => truncateText(text, 40), 
  },
  {
    title: "Ngày nhập hàng",
    dataIndex: "createdAt",
  },
  {
    title: "Tên nhà cung cấp",
    dataIndex: "ncc",
  },
  {
    title: "Số điện thoại",
    dataIndex: "mobile",
  },
  {
    title: "Tên nhân viên",
    dataIndex: "name",
  },
  {
    title: "Tổng số lượng",
    dataIndex: "quantity",
  },
  {
    title: "Action",
    dataIndex: "action",
  },
];

const ListPackage = () => {
  const [searchText, setSearchText] = useState("");

  const dispatch = useDispatch();
  useEffect(() => {
    dispatch(getAllPackage());
  }, [dispatch]);

  const statePackage = useSelector(
    (state) => state.package.packages?.newPackageProduct
  );

  const filteredData = statePackage?.filter(
    (item) =>
      (item?.productId?.title && removeAccents(item.productId.title.toLowerCase()).includes(
        removeAccents(searchText.toLowerCase())
      )) || (item?.userId?.mobile && item.userId.mobile.includes(searchText))
  );

  const data1 = [];
  for (let i = 0; i < filteredData?.length; i++) {
    data1.push({
      key: i + 1,
      product: filteredData[i]?.productId?.title || "N/A",
      createdAt: moment(filteredData[i]?.createdAt)
        .tz("Asia/Ho_Chi_Minh")
        .format("HH:mm:ss DD-MM-YYYY"),
      ncc: filteredData[i]?.ncc,
      mobile: filteredData[i]?.userId?.mobile,
      name: filteredData[i]?.userId?.name,
      quantity: filteredData[i]?.quantity,
      action: (
        <Link to={`/admin/package-history/${filteredData[i]?._id}`}>
          Xem chi tiết
        </Link>
      ),
    });
  }

  return (
    <div className="box-table">
      <h3 className="mb-4 title">QUẢN LÝ NHẬP HÀNG</h3>
      <div className="box-top-table">
        <div className="col-2">
          <Link to="/admin/package-product" className="btn-add">
            Nhập hàng
          </Link>
        </div>
        <div className="col-4">
          <Search
            placeholder="Tìm kiếm nhập hàng"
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
          pagination={{ pageSize: 7 }}
        />
      </div>
    </div>
  );
};

export default ListPackage;
