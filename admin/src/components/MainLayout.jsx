import React, { useEffect, useState } from "react";
import { Link, Outlet } from "react-router-dom";
import { SiBrandfolder } from "react-icons/si";
import { FiArrowLeftCircle, FiArrowRightCircle } from "react-icons/fi";
import { AiOutlineDashboard } from "react-icons/ai";
import { CiShoppingCart, CiUser } from "react-icons/ci";
import { FaClipboardList } from "react-icons/fa";
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import { RiFileListFill } from "react-icons/ri";
import { Layout, Menu, Button, theme } from "antd";
import { useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import {
  DashboardOutlined,
  UserOutlined,
  ReadOutlined,
  ShoppingCartOutlined,
  TagsOutlined,
  FileTextOutlined,
  TeamOutlined,
  ShopOutlined,
  OrderedListOutlined,
  BarChartOutlined,
  StockOutlined,
} from "@ant-design/icons";
import { logout } from "../feature/auth/authSlice";
const { Header, Sider, Content } = Layout;
const MainLayout = () => {
  const [collapsed, setCollapsed] = useState(false);
  const {
    token: { colorBgContainer, borderRadiusLG },
  } = theme.useToken();
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const user = useSelector((state) => state.auth?.user);
  const isAdmin = user.role === "admin";

  const handleLogout = () => {
    sessionStorage.removeItem("user");
    dispatch(logout());
    navigate('/');
  };
  return (
    <Layout>
      <Sider trigger={null} collapsible collapsed={collapsed} theme="light">
        <div className="logo">
          <h2 className="mb-0 w-100">
            <span className="sm-logo">AD</span>
            <span className="lg-logo">ADMIN</span>
          </h2>
        </div>
        <Menu
          theme="light"
          mode="inline"
          style={{ color: "#333", fontSize: "16px", fontWeight: 600 }}
          defaultSelectedKeys={["1"]}
          onClick={({ key }) => {
            if (key === "signout") {
              // Handle signout
            } else {
              navigate(key);
            }
          }}
          items={[
            {
              key: "",
              icon: <DashboardOutlined className="fs-4" />,
              label: "Trang chủ",
            },
            isAdmin && {
              key: "list-users",
              icon: <UserOutlined className="fs-4" />,
              label: "Quản lý người dùng",
            },
            {
              key: "blog",
              icon: <ReadOutlined className="fs-4" />,
              label: "Blog",
              children: [
                {
                  key: "list-categoryblog",
                  icon: <TagsOutlined className="fs-4" />,
                  label: "Danh mục blog",
                },
                {
                  key: "list-blogs",
                  icon: <FileTextOutlined className="fs-4" />,
                  label: "Quản lý blog",
                },
              ],
            },
            {
              key: "Product",
              icon: <ShoppingCartOutlined className="fs-4" />,
              label: "Product",
              children: [
                {
                  key: "list-product",
                  icon: <ShoppingCartOutlined className="fs-4" />,
                  label: "Danh sách sản phẩm",
                },
                {
                  key: "list-brand",
                  icon: <TagsOutlined className="fs-4" />,
                  label: "Danh sách nhãn hàng",
                },
                {
                  key: "list-category",
                  icon: <TagsOutlined className="fs-4" />,
                  label: "Danh sách danh mục",
                },
                {
                  key: "list-slide",
                  icon: <FileTextOutlined className="fs-4" />,
                  label: "Danh sách Slide",
                },
              ],
            },
            {
              key: "supplier",
              icon: <TeamOutlined className="fs-4" />,
              label: "Quản lý NSX",
            },
            {
              key: "package",
              icon: <ShopOutlined className="fs-4" />,
              label: "Quản lý nhập hàng",
            },
            {
              key: "orders",
              icon: <OrderedListOutlined className="fs-4" />,
              label: "Đơn đặt hàng",
            },
            isAdmin && {
              key: "Thống kê",
              icon: <BarChartOutlined className="fs-4" />,
              label: "Thống kê",
              children: [
                {
                  key: "thongkedoanhthu",
                  icon: <BarChartOutlined className="fs-4" />,
                  label: "Thống kê doanh thu",
                },
              ],
            },
          ]}
        />
      </Sider>
      <Layout>
        <Header
          className="d-flex justify-content-between px-3 pe-5"
          style={{
            padding: 0,
            background: colorBgContainer,
          }}
        >
          <div></div>
          <div className="d-flex  align-items-center">
            <div className="d-flex gap-3 align-items-center dropdown">
              <div
                className=""
                type="button"
                data-bs-toggle="dropdown"
                aria-expanded="false"
              >
                <img
                  style={{
                    width: "45px",
                    height: "45px",
                    objectFit: "cover",
                    borderRadius: "50%",
                  }}
                  src="https://us.123rf.com/450wm/anatolir/anatolir2011/anatolir201105528/159470802-jurist-avatar-icon-flat-style.jpg?ver\u003d6"
                  alt=""
                />
              </div>
              <div>
                <h5 className="mb-0">{user?.name}</h5>
              </div>
              <div className="dropdown-menu">
                <li>
                  <button
                    className="dropdown-item py-1 mb-1"
                    style={{ height: "auto", lineHeight: "20px" }}
                    onClick={handleLogout}
                  >
                    Đăng xuất
                  </button>
                </li>
              </div>
            </div>
          </div>
        </Header>
        <Content
          style={{
            margin: "24px 16px",
            padding: 24,
            minHeight: 280,
            background: colorBgContainer,
            borderRadius: borderRadiusLG,
          }}
        >
          <ToastContainer
            position="top-right"
            autoClose={250}
            hideProgressBar={false}
            newestOnTop={true}
            closeOnClick
            rtl={false}
            pauseOnFocusLoss
            draggable
            theme="light"
          />
          <Outlet />
        </Content>
      </Layout>
    </Layout>
  );
};
export default MainLayout;
