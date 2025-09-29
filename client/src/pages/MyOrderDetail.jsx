import React, { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { getMyorder } from "../features/users/userSlice";
import { Table } from "antd";
import Breadcrumd from "../components/Breadcrumd";
import { Link, useParams } from "react-router-dom";

export default function MyOrderDetail() {
  const dispatch = useDispatch();
  const { id } = useParams(); // Lấy ID từ URL

  useEffect(() => {
    dispatch(getMyorder());
  }, [dispatch]);

  const orderState = useSelector((state) => {
    const orders = state.auth.myOrder?.orders;
    return Array.isArray(orders) ? orders : [];
  });

  // Tìm đơn hàng dựa vào ID từ URL
  const orderDetail = orderState.find((order) => order._id === id);

  const columns = [
    {
      title: "STT",
      dataIndex: "key",
    },
    {
      title: "Tên sản phẩm",
      dataIndex: "productName",
    },
    {
      title: "Hình ảnh",
      dataIndex: "image",
    },
    {
      title: "Số lượng",
      dataIndex: "quantity",
    },
    {
      title: "Đơn giá",
      dataIndex: "price",
    },
    {
      title: "Tổng tiền",
      dataIndex: 'totalPrice',
  },
  ];

  // Map các sản phẩm trong orderDetail để hiển thị trong bảng
  const data1 =
    orderDetail?.orderItems.map((item, index) => ({
      key: index + 1,
      productName: item.productId?.title, // Tên sản phẩm
      image: (
        <img
          src={item.productId?.images[0]?.url} // Hình ảnh sản phẩm
          alt={item.productId?.title}
          style={{ width: "100px", height: "100px", objectFit: "cover" }}
        />
      ),
      quantity: item.quantity, // Số lượng đặt hàng
      price: new Intl.NumberFormat("vi-VN", {
        style: "currency",
        currency: "VND",
      }).format(item.productId?.priceSale), // Đơn giá
      totalPrice: new Intl.NumberFormat('vi-VN', { style: 'currency', currency: 'VND' }).format(item.quantity * item.productId?.priceSale), // Tổng tiền
    })) || [];

  return (
    <>
      <div className="container py-4">
        <nav aria-label="breadcrumb">
          <ol className="breadcrumb">
            <li className="breadcrumb-item">
              <Link to="/my-order">Đơn hàng của tôi</Link>
            </li>
            <li className="breadcrumb-item active" aria-current="page">
              Chi tiết đơn hàng
            </li>
          </ol>
        </nav>
      </div>
      <div className="container py-4">
        <h3 className="mb-4 title">CHI TIẾT ĐƠN HÀNG</h3>
        <Table
          columns={columns}
          dataSource={data1}
          pagination={{ pageSize: 2 }}
        />
        <div className="mt-4">
          <h4>Thông tin khách hàng</h4>
          <p><strong>Họ và tên:</strong> {orderDetail?.shippingInfo?.name}</p>
          <p><strong>Email:</strong> {orderDetail?.shippingInfo?.email}</p>
          <p><strong>Số điện thoại:</strong> {orderDetail?.shippingInfo?.mobile}</p>
          <p><strong>Địa chỉ:</strong> {orderDetail?.shippingInfo?.address}</p>
        </div>
        <div className="mt-4">
          <h4>
            Tổng đơn hàng:{" "}
            <span style={{ fontSize: "21px", fontWeight: 600, color: "red" }}>
              {orderDetail &&
                new Intl.NumberFormat("vi-VN", {
                  style: "currency",
                  currency: "VND",
                }).format(orderDetail.totalPrice)}
            </span>
          </h4>
          <p>
            Phương thức thanh toán: <span>{orderDetail?.paymentMethod}</span>
          </p>
          <p
            style={{
              fontSize: "16px",
              marginTop: "5px",
            }}
          >
            Trạng thái đơn hàng:{" "}
            <span
              style={{
                color:
                  orderDetail?.status === "Hủy đơn"
                    ? "red"
                    : orderDetail?.status === "Thành công"
                    ? "green"
                    : "#333",
              }}
            >
              {orderDetail?.status}
            </span>
          </p>
        </div>
      </div>
    </>
  );
}
