import React, { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { Table, Modal } from "antd";
import { toast } from "react-toastify";
import { useParams } from "react-router-dom";
import { getAllOrder, updateOrder } from "../feature/auth/authSlice";
import "../App.css";

const columns = [
  {
    title: "#ID",
    dataIndex: "key",
    width: "5%",
  },
  {
    title: "Tên sản phẩm",
    dataIndex: "name",
    width: "15%",
  },
  {
    title: "Hình ảnh",
    dataIndex: "images",
    width: "20%",
  },
  {
    title: "Số lượng",
    dataIndex: "quantity",
    width: "15%",
  },
  {
    title: "Giá",
    dataIndex: "price",
    width: "10%",
  },
];

export default function OrderDetail() {
  const dispatch = useDispatch();
  const [isModalVisible, setIsModalVisible] = useState(false);
  const [currentOrder, setCurrentOrder] = useState(null);
  const { id } = useParams(); // Lấy ID từ URL

  useEffect(() => {
    dispatch(getAllOrder());
  }, [dispatch]);

  const orderState = useSelector((state) => state?.auth?.orders);

  useEffect(() => {
    if (id) {
      const order = orderState.find((order) => order._id === id);
      setCurrentOrder(order);
    }
  }, [id, orderState]);

  console.log("currentOrder",currentOrder)
  if (!currentOrder) return <p>Loading...</p>;

  const data1 = currentOrder?.orderItems?.map((item, index) => ({
    key: index + 1,
    images: item?.productId?.images?.[0]?.url ? 
      <img src={item.productId.images[0].url} alt={item?.productId?.title || 'Product'} style={{ width: "150px" }} /> : 
      <div style={{ width: "150px", height: "150px", backgroundColor: "#f0f0f0", display: "flex", alignItems: "center", justifyContent: "center" }}>No Image</div>,
    name: item?.productId?.title || "N/A",
    quantity: item?.quantity || 0,
    price: new Intl.NumberFormat("vi-VN", {
        style: "currency",
        currency: "VND",
      }).format(item?.productId?.salePrice || item?.productId?.price || 0),
  }));

  return (
    <div className="box-table">
      <h3 className="mb-4 title">Chi tiết đơn hàng #{currentOrder._id}</h3>
      <Table
        columns={columns}
        dataSource={data1}
        pagination={{ pageSize: 3 }}
      />
    </div>
  );
}
