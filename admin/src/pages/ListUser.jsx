import React, { useEffect, useState } from "react";
import { Table, Input } from "antd";
import { useDispatch, useSelector } from "react-redux";
import { deleteUser, getAllUser } from "../feature/auth/authSlice";
import { toast } from "react-toastify";
import { Link } from "react-router-dom";
import CustomModel from "../components/CustomModel";
const { Search } = Input;

const columns = [
  {
    title: "#ID",
    dataIndex: "key",
  },
  {
    title: "Tên",
    dataIndex: "name",
    sorter: (a, b) => a.name.length - b.name.length,
  },
  {
    title: "Email",
    dataIndex: "email",
    sorter: (a, b) => a.email.length - b.email.length,
  },
  {
    title: "Số điện thoại",
    dataIndex: "mobile",
  },
  {
    title: "Quyền hạn",
    dataIndex: "role",
    sorter: (a, b) => a.role.length - b.role.length,
  },
  {
    title: "Hành động",
    dataIndex: "action",
  },
];

const ListUsers = () => {
  const dispatch = useDispatch();
  useEffect(() => {
    dispatch(getAllUser());
  }, [dispatch]);

  const stateUsers = useSelector((state) => state?.auth?.getAllUser);
  const [searchText, setSearchText] = useState("");
  const [open, setOpen] = useState(false);
  const [userId, setUserId] = useState("");

  const showModal = (e) => {
    setOpen(true);
    setUserId(e);
  };

  const hideModal = () => {
    setOpen(false);
  };

  // Cập nhật hàm lọc để bao gồm số điện thoại và email
  const filteredData = stateUsers?.filter(
    (item) =>
      item?.name?.toLowerCase().includes(searchText.toLowerCase()) ||
      item?.email?.toLowerCase().includes(searchText.toLowerCase()) ||
      item?.mobile?.toLowerCase().includes(searchText.toLowerCase()) // Thêm điều kiện lọc số điện thoại
  );

  const deleteUs = (e) => {
    dispatch(deleteUser(e));
    setOpen(false);
    toast.success("Đã xóa thành công");
    setTimeout(() => {
      dispatch(getAllUser());
    }, 100);
  };

  const data1 = filteredData?.map((item, index) => ({
    key: index + 1,
    name: item?.name,
    email: item?.email,
    mobile: item?.mobile,
    role: item?.role,
    action: (
      <div className="d-flex align-items-center">
        <Link
          to={`/admin/user/${item?._id}`}
          className="btn-list text-decoration-none me-3"
        >
          <span className="btn-edit">Edit</span>
        </Link>
        <button className="btn-list text-decoration-none me-2">
          <span
            className="btn-delete"
            onClick={() => showModal(item._id)}
          >
            Delete
          </span>
        </button>
      </div>
    ),
  }));

  return (
    <div className="box-table">
      <h3 className="mb-4 title">Danh sách người dùng</h3>
      <div className="box-top-table">
        <div className="col-2">
          <Link to="/admin/add-user" className="btn-add">
            Thêm người dùng
          </Link>
        </div>
        <div className="col-4">
          <Search
            placeholder="Tìm kiếm người dùng theo email hoặc số điện thoại"
            allowClear
            onChange={(e) => setSearchText(e.target.value)}
            className="search-admin"
          />
        </div>
      </div>
      <div className="mt-3">
        <Table columns={columns} dataSource={data1} />
      </div>
      <CustomModel
        hideModal={hideModal}
        open={open}
        performAction={() => {
          deleteUs(userId);
        }}
        title="Bạn có muốn xóa người dùng này không ?"
      />
    </div>
  );
};

export default ListUsers;
