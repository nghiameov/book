import React, { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { Table, Select } from "antd";
import { getAllOrder } from "../feature/auth/authSlice";
import "../App.css";

const { Option } = Select;

const columns = [
  {
    title: "STT",
    dataIndex: "key",
    width: "5%",
  },
  {
    title: "Tên người mua",
    dataIndex: "name",
    width: "15%",
  },
  {
    title: "Địa chỉ",
    dataIndex: "address",
    width: "20%",
  },
  {
    title: "Số điện thoại",
    dataIndex: "mobile",
    width: "15%",
  },
  {
    title: "Email",
    dataIndex: "email",
    width: "8%",
  },
  {
    title: "Tổng tiền",
    dataIndex: "totalprice",
    width: "10%",
  },
  {
    title: "Phương thức thanh toán",
    dataIndex: "statusPayment",
    width: "10%",
  },
  {
    title: "Trạng thái",
    dataIndex: "status",
    width: "15%",
  },
];

export default function ThongKeDoanhThu() {
  const dispatch = useDispatch();
  const [currentPage, setCurrentPage] = useState(1);
  const [pageSize, setPageSize] = useState(4);
  const [monthFilter, setMonthFilter] = useState("all");
  const [yearFilter, setYearFilter] = useState("all");

  useEffect(() => {
    dispatch(getAllOrder());
  }, [dispatch]);

  const orderState = useSelector((state) => state?.auth?.orders);

  const filteredOrders = orderState?.filter((order) => {
    const orderDate = new Date(order.createdAt);
    const orderMonth = orderDate.getMonth() + 1;
    const orderYear = orderDate.getFullYear();

    const monthMatch = monthFilter === "all" || orderMonth === parseInt(monthFilter);
    const yearMatch = yearFilter === "all" || orderYear === parseInt(yearFilter);
    const statusMatch = order.status === "Giao hàng thành công"; 
console.log("order", order)
    return monthMatch && yearMatch && statusMatch;
  });

  const data1 = filteredOrders?.map((order, index) => {
    return {
      key: index + 1,
      name: order?.shippingInfo?.name,
      address: order?.shippingInfo?.address,
      mobile: order?.user?.mobile,
      email: order?.shippingInfo?.email,
      statusPayment: <p className="mb-0">{order?.paymentMethod}</p>,
      status: order.status,
      totalprice: new Intl.NumberFormat("vi-VN", {
        style: "currency",
        currency: "VND",
      }).format(order?.totalPrice),
    };
  });

  const totalRevenue = filteredOrders?.reduce((total, order) => total + order?.totalPrice, 0);

  const handleTableChange = (pagination) => {
    setCurrentPage(pagination.current);
    setPageSize(pagination.pageSize);
  };

  const uniqueYears = [...new Set(orderState?.map(order => new Date(order.createdAt).getFullYear()))];

  return (
    <div className="box-table">
      <h3 className="mb-4 title">Thống kê doanh thu</h3>
      <div style={{ marginBottom: "20px", display: "flex", gap: "10px" }}>
        <Select
          value={monthFilter}
          onChange={(value) => setMonthFilter(value)}
        >
          <Option value="all">Tất cả các tháng</Option>
          <Option value="1">Tháng 1</Option>
          <Option value="2">Tháng 2</Option>
          <Option value="3">Tháng 3</Option>
          <Option value="4">Tháng 4</Option>
          <Option value="5">Tháng 5</Option>
          <Option value="6">Tháng 6</Option>
          <Option value="7">Tháng 7</Option>
          <Option value="8">Tháng 8</Option>
          <Option value="9">Tháng 9</Option>
          <Option value="10">Tháng 10</Option>
          <Option value="11">Tháng 11</Option>
          <Option value="12">Tháng 12</Option>
        </Select>

        <Select
          value={yearFilter}
          onChange={(value) => setYearFilter(value)}
        >
          <Option value="all">Tất cả các năm</Option>
          {uniqueYears.map((year) => (
            <Option key={year} value={year}>{year}</Option>
          ))}
        </Select>
      </div>
      <div className="total-revenue" style={{backgroundColor:"#F5F5F5", padding:"20px", borderRadius:"10px", marginBottom:"20px"}}>
        <h4>Tổng doanh thu: {new Intl.NumberFormat("vi-VN", {
          style: "currency",
          currency: "VND",
        }).format(totalRevenue)}</h4>
      </div>
      <Table
        columns={columns}
        dataSource={data1}
        pagination={{ pageSize: pageSize, current: currentPage }}
        onChange={handleTableChange}
      />
    </div>
  );
}
