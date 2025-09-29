import React, { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useParams } from 'react-router-dom';
import { Table, Button, InputNumber, Modal } from 'antd';
import { getPackage, updateQuantity, deleteHistoryItem } from '../feature/packageProduct/packageProductSlice';
import moment from 'moment';

export default function CheckPack() {
  const { id } = useParams();
  const dispatch = useDispatch();
  const [isModalVisible, setIsModalVisible] = useState(false);
  const [selectedHistoryId, setSelectedHistoryId] = useState(null);

  useEffect(() => {
    dispatch(getPackage(id));
  }, [id]);

  const statePackage = useSelector((state) => state.package.history);
  const userRole = useSelector((state) => state.auth.user?.role);
console.log("statePackage", statePackage)
  const handleUpdateQuantity = (historyId, newQuantity) => {
    dispatch(updateQuantity({ packageId: id, historyId, newQuantity: Number(newQuantity) }));
  };

  const showDeleteConfirm = (historyId) => {
    setSelectedHistoryId(historyId);
    setIsModalVisible(true);
  };

  const handleDeleteHistoryItem = () => {
    dispatch(deleteHistoryItem({ packageId: id, historyId: selectedHistoryId })).then((value) => {
      dispatch(getPackage(id));
    });
    setIsModalVisible(false);
  };

  const handleCancel = () => {
    setIsModalVisible(false);
    setSelectedHistoryId(null);
  };

  const columns = [
    {
      title: 'No.',
      dataIndex: 'key',
    },
    {
      title: 'Tên sản phẩm',
      dataIndex: 'productName',
      sorter: (a, b) => a.productName?.length - b.productName?.length,
    },
    {
      title: 'Số lượng',
      dataIndex: 'quantity',
      render: (text, record) => (
        userRole === 'admin' ? (
          <InputNumber
            min={1}
            defaultValue={record.quantity}
            onBlur={(e) => handleUpdateQuantity(record.historyId, e.target.value)}
          />
        ) : (
          record.quantity
        )
      ),
    },
    {
      title: 'Đơn giá',
      dataIndex: 'unitPrice',
    },
    {
      title: 'Thời gian',
      dataIndex: 'date',
      sorter: (a, b) => new Date(a.date) - new Date(b.date),
    },
    {
      title: 'Hành động',
      render: (_, record) => (
        userRole === 'admin' && (
          <Button type="primary" danger style={{ marginLeft: '10px' }} onClick={() => showDeleteConfirm(record.historyId)}>
            Xóa
          </Button>
        )
      ),
    },
  ];

  const data1 = statePackage?.map((item, index) => ({
    key: index + 1,
    productName: item.productName,
    quantity: item.quantity,
    unitPrice: `${item.unitPrice.toLocaleString()}đ`,
    date: moment(item.date).format('MMMM Do YYYY, h:mm:ss a'),
    historyId: item._id,
  }));

  return (
    <div className="box-table">
      <h3 className="mb-4 title">Chi tiết nhập hàng</h3>
      <Table columns={columns} dataSource={data1}  pagination={{ pageSize: 5 }}/>

      <Modal
        title="Xác nhận xóa"
        visible={isModalVisible}
        onOk={handleDeleteHistoryItem}
        onCancel={handleCancel}
        okText="Xóa"
        cancelText="Hủy"
      >
        <p>Bạn có chắc chắn muốn xóa mục này?</p>
      </Modal>
    </div>
  );
}
