import React, { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { getMyorder, cancelOrder } from '../features/users/userSlice';
import { Table, Button, Popconfirm } from 'antd';
import Breadcrumd from '../components/Breadcrumd';
import { toast } from 'react-toastify';
import { Link } from 'react-router-dom';

export default function MyOrder() {
    const dispatch = useDispatch();

    useEffect(() => {
        dispatch(getMyorder());
    }, [dispatch]);

    const orderState = useSelector(state => {
        const orders = state.auth.myOrder?.orders;
        return Array.isArray(orders) ? orders : [];
    });

    const handleCancelOrder = (id) => {
        dispatch(cancelOrder(id))
            .then(response => {
                if (response.meta.requestStatus === 'fulfilled') {
                    toast.success("Đơn hàng đã được hủy thành công!");
                    dispatch(getMyorder());
                } else {
                    toast.error("Có lỗi xảy ra khi hủy đơn hàng.");
                }
            });
    };

    const columns = [
        {
            title: 'STT',
            dataIndex: 'key',
        },
        {
            title: 'Ngày đặt',
            dataIndex: 'createdAt',
        },
        {
            title: 'Tổng tiền',
            dataIndex: 'totalprice',
        },
        {
            title: "Phương thức đặt hàng",
            dataIndex: 'paymentMethod',
        },
        {
            title: "Trạng thái",
            dataIndex: 'status',
        },
        {
            title: 'Hành động',
            dataIndex: 'action',
            render: (text, record) => {
                const isDisabled =
                    record.status.props.children.toLowerCase() === 'giao hàng thành công'.toLowerCase() ||
                    record.status.props.children.toLowerCase() === 'hủy đơn'.toLowerCase() ||
                    record.status.props.children.toLowerCase() === 'đơn đang được giao'.toLowerCase();


                return (
                    <>
                    <div style={{marginBottom:"20px"}}>
                        <Popconfirm
                            title="Bạn có chắc chắn muốn hủy đơn hàng này?"
                            onConfirm={() => handleCancelOrder(record._id)}
                            okText="Có"
                            cancelText="Không"
                        >
                            <Button
                                type="danger"
                                className="cancel-order-btn"
                                disabled={isDisabled}
                                style={{
                                    backgroundColor: isDisabled ? '#d9d9d9' : '#ff4d4f', // Màu nền khi disabled là xám
                                    borderColor: isDisabled ? '#d9d9d9' : '#ff4d4f', // Màu viền khi disabled là xám
                                    color: isDisabled ? '#a0a0a0' : '#fff', // Màu chữ khi disabled là xám nhạt
                                    borderRadius: '5px', // Bo góc
                                    padding: '5px 10px', // Khoảng cách padding
                                    fontWeight: 'bold' // Chữ đậm
                                }}
                            >
                                Hủy đơn
                            </Button>
                        </Popconfirm>
                    </div>
                    <Link to={`order-detail/${record._id}`}>Chi tiết đơn hàng</Link>
                    </>
                );
            },
        }
    ];


    console.log("orderState", orderState[0])
    const data1 = Array.isArray(orderState) ? orderState.map((order, index) => ({
        key: index + 1,
        _id: order._id,
        createdAt:new Date(order.createdAt).toLocaleDateString('vi-VN', {
            day: '2-digit',
            month: '2-digit',
            year: 'numeric',
          }),
        totalprice: new Intl.NumberFormat('vi-VN', { style: 'currency', currency: 'VND' }).format(order?.totalPrice),
        paymentMethod: <p className='mb-0'>{order?.paymentMethod}</p>,
        status: <p className='mb-0'>{order?.status}</p>,
    })) : [];
    return (
        <>
            <Breadcrumd title="Đơn hàng của bạn" />
            <div className='container py-4'>
                <h3 className='mb-4 title'>
                    ĐƠN HÀNG CỦA TÔI
                </h3>
                <Table className='d-flex flex-column gap-3' columns={columns} dataSource={data1} />
            </div>
        </>
    );
}
