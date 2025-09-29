import React, { useState, useEffect } from 'react';
import { Line } from '@ant-design/charts';
import DateMoney from '../components/DateMoney';
import { useDispatch, useSelector } from 'react-redux';
import { getAllOrder, getAllUser } from '../feature/auth/authSlice';
import { getBlogs } from '../feature/blog/blogSlice';
import { getProducts } from '../feature/product/productSlice';
import moment from 'moment';

const HomePage = () => {
    const dispatch = useDispatch();
    const [monthlyData, setMonthlyData] = useState([]);
    const [selectedMonth, setSelectedMonth] = useState(moment().format('YYYY-MM'));
    const [yearlyData, setYearlyData] = useState([]);
    const [selectedYear, setSelectedYear] = useState(moment().format('YYYY'));

    useEffect(() => {
        dispatch(getAllUser());
        dispatch(getProducts());
        dispatch(getBlogs());
        dispatch(getAllOrder());
    }, [dispatch]);

    const userState = useSelector(state => state.auth?.getAllUser);
    const orderState = useSelector(state => state.auth?.orders);
    const productState = useSelector(state => state.product?.products);
    const blogState = useSelector(state => state.blog?.blogs);

    useEffect(() => {
        if (orderState) {
            calculateMonthlyRevenue(orderState, selectedMonth);
            calculateYearlyRevenue(orderState, selectedYear);
        }
    }, [orderState, selectedMonth, selectedYear]);

    const calculateMonthlyRevenue = (orders, selectedMonth) => {
        const [year, month] = selectedMonth.split('-');
        const startOfMonth = moment(`${year}-${month}-01`).startOf('month');
        const endOfMonth = startOfMonth.clone().endOf('month');

        const revenue = Array(endOfMonth.date()).fill(0);
        orders.forEach(order => {
            const orderDate = moment(order.createdAt);
            if (order.status === "Giao hàng thành công" && orderDate.isBetween(startOfMonth, endOfMonth, null, '[]')) {
                const day = orderDate.date() - 1;
                revenue[day] += order.totalPrice;
            }
        });

        const data = revenue.map((sales, index) => ({
            type: moment(startOfMonth).startOf('month').add(index, 'days').format('DD'),
            sales
        }));

        setMonthlyData(data);
    };

    const calculateYearlyRevenue = (orders, selectedYear) => {
        const revenue = Array(12).fill(0);
        orders.forEach(order => {
            const orderYear = moment(order.createdAt).year();
            if (order.status === "Giao hàng thành công" && orderYear === parseInt(selectedYear)) {
                const month = moment(order.createdAt).month();
                revenue[month] += order.totalPrice;
            }
        });

        const data = revenue.map((sales, index) => ({
            type: (index + 1).toString(),
            sales
        }));

        setYearlyData(data);
    };

    const handleMonthChange = (event) => {
        setSelectedMonth(event.target.value);
    };

    const handleYearChange = (event) => {
        setSelectedYear(event.target.value);
    };

    const unconfirmedOrders = orderState ? orderState.filter(order => order.status === "Đang xác nhận").length : 0;

    const configMonthly = {
        data: monthlyData,
        xField: 'type',
        yField: 'sales',
        color: '#FFA500',
        label: {
            position: 'top',
            style: {
                fill: '#FFFFFF',
                opacity: 1,
            },
        },
        xAxis: {
            label: {
                autoRotate: false,
            },
        },
        yAxis: {
            label: {
                formatter: (v) => `${v.toLocaleString()} VNĐ`,
            },
        },
        meta: {
            type: { alias: 'Date' },
            sales: { alias: 'Revenue (VND)' },
        },
        height: 400
    };

    return (
        <div className="box-table" style={{overflow:"hidden"}}>
            <h3 className='mb-4 title'>Trang chủ</h3>
            <div style={{display:"flex", justifyContent:"space-between", alignItems:"center"}}>
                <div className="p-3 rounded-3" style={{backgroundColor:"#008AC9", width:"100%", maxWidth:"23%", color:"#fff"}}>
                    <div className="" >
                        <p className='desc' >Tổng sản phẩm</p>
                        <h4 className='mb-0 sub-title'>{productState?.length}</h4>
                    </div>
                </div>
                <div className="p-3 rounded-3" style={{backgroundColor:"#DA5A79", width:"100%", maxWidth:"23%", color:"#fff"}}>
                    <div className="">
                        <p className='desc'>Tổng Blogs</p>
                        <h4 className='mb-0 sub-title'>{blogState?.length}</h4>
                    </div>
                </div>
                <div className="p-3 rounded-3" style={{backgroundColor:"#43BFE3", width:"100%", maxWidth:"23%", color:"#fff"}}>
                    <div className="">
                        <p className='desc'>Tổng người dùng</p>
                        <h4 className='mb-0 sub-title'>{userState?.length}</h4>
                    </div>
                </div>
                <div className="p-3 rounded-3" style={{backgroundColor:"#D12026", width:"100%", maxWidth:"23%", color:"#fff"}}>
                    <div className="">
                        <p className='desc'>Tổng đơn hàng chưa duyệt</p>
                        <h4 className='mb-0 sub-title'>{unconfirmedOrders}</h4>
                    </div>
                </div>
            </div>
            <div className="mt-2" style={{backgroundColor:"#F5F5F5", padding:"20px"}}>
                <div className="d-flex bg-white">
                    <div className="d-flex flex-grow-1 bg-white p-3 rounded-3">
                        <input type="month" value={selectedMonth} onChange={handleMonthChange} />
                    </div>
                    <div className="p-3">
                        <p className='mb-0'>Biểu đồ doanh thu theo tháng</p>
                        <span className='show-nen'></span> <span>Doanh thu</span>
                    </div>
                </div>
                <div className='mt-3 'style={{background:"#fff", padding:"10px", overflow:"hidden"}}>
                <h3 className='mb-4 title'>Doanh thu theo tháng</h3>
                <Line {...configMonthly} /> 
                </div>
            </div>
        </div>
    );
}

export default HomePage;
