import React, { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { Table, Select, Modal } from "antd";
import { toast } from "react-toastify";
import { Link } from "react-router-dom";
import { getAllOrder, updateOrder } from "../feature/auth/authSlice";
import "../App.css";

const { Option } = Select;

const columns = (handleOnchangeOrder) => [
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
    width: "35%",
    filters: [
      { text: "Đang xác nhận", value: "Đang xác nhận" },
      { text: "Đang duyệt đơn", value: "Đang duyệt đơn" },
      { text: "Hủy đơn", value: "Hủy đơn" },
      { text: "Đơn đang được giao", value: "Đơn đang được giao" },
      { text: "Giao hàng thành công", value: "Giao hàng thành công" },
    ],
    onFilter: (value, record) => record.status.includes(value),
  },
  {
    title: "Hành động",
    dataIndex: "action",
    width: "20%",
  },
];

export default function Order() {
  const dispatch = useDispatch();
  const [isModalVisible, setIsModalVisible] = useState(false);
  const [currentOrderId, setCurrentOrderId] = useState(null);
  const [newStatus, setNewStatus] = useState("");
  const [currentPage, setCurrentPage] = useState(1);
  const [pageSize, setPageSize] = useState(4);

  useEffect(() => {
    dispatch(getAllOrder());
  }, [dispatch]);

  const orderState = useSelector((state) => state?.auth?.orders);

  const getNextStatuses = (currentStatus) => {
    const statusOrder = [
      "Đang xác nhận",
      "Đang duyệt đơn",
      "Hủy đơn",
      "Đơn đang được giao",
      "Giao hàng thành công",
    ];
    const currentIndex = statusOrder.indexOf(currentStatus);
    return statusOrder.slice(currentIndex + 1);
  };

  const handleOnchangeOrder = (id, newStatus) => {
    setCurrentOrderId(id);
    setNewStatus(newStatus);
    setIsModalVisible(true);
  };

  const handleOk = () => {
    const currentOrder = orderState.find(
      (order) => order._id === currentOrderId
    );
    const currentStatus = currentOrder?.status;

    const nextStatuses = getNextStatuses(currentStatus);

    if (!nextStatuses.includes(newStatus)) {
      toast.error("Không thể thay đổi trạng thái về trạng thái trước đó!");
      return;
    }

    if (currentStatus === "Giao hàng thành công") {
      toast.error(
        "Không thể thay đổi trạng thái khi đơn hàng đã giao thành công!"
      );
      return;
    }

    const data = { _id: currentOrderId, status: newStatus };
    dispatch(updateOrder(data));
    setTimeout(() => {
      toast.success("Cập nhật đơn hàng thành công");
      dispatch(getAllOrder());
      setIsModalVisible(false);
    }, 300);
  };

  const handleCancel = () => {
    setIsModalVisible(false);
  };

  const handleTableChange = (pagination) => {
    setCurrentPage(pagination.current);
    setPageSize(pagination.pageSize);
  };

  const data1 = orderState?.map((order, index) => {
    const isCancelled = order.status === "Hủy đơn";
    const isDelivered = order.status === "Giao hàng thành công";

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
      action: (
        <>
          <Select
            value={order.status}
            className="form-control form-select"
            onChange={(value) => handleOnchangeOrder(order._id, value)}
            disabled={isCancelled || isDelivered}
          >
            <Option value={order.status}>{order.status}</Option>
            {getNextStatuses(order.status).map((status) => (
              <Option
                key={status}
                value={status}
                disabled={status === "Hủy đơn" && isCancelled}
              >
                {status}
              </Option>
            ))}
          </Select>
          <Link
            to={`/admin/detail-order/${order._id}`}
            className="btn-list text-decoration-none mt-3"
            style={{ marginTop: "10px", display: "block" }}
          >
            {" "}
            <span className="btn-edit" style={{textAlign:"center"}}>Chi tiết đơn hàng</span>
          </Link>
        </>
      ),
    };
  });

  return (
    <div className="box-table">
      <h3 className="mb-4 title">Danh sách đơn hàng</h3>
      <Table
        columns={columns(handleOnchangeOrder)}
        dataSource={data1}
        pagination={{ pageSize: pageSize }}
        onChange={handleTableChange}
      />
      <Modal
        title="Xác nhận thay đổi trạng thái"
        visible={isModalVisible}
        onOk={handleOk}
        onCancel={handleCancel}
        okText="Xác nhận"
        cancelText="Hủy"
      >
        <p>Bạn có chắc chắn muốn thay đổi trạng thái đơn hàng này không?</p>
      </Modal>
    </div>
  );
}
