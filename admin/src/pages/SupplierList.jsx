import React, { useEffect, useState } from "react";
import { Table, Input } from "antd";
import { useDispatch, useSelector } from "react-redux";
import { FaEdit } from "react-icons/fa";
import { MdDelete } from "react-icons/md";
import { Link } from "react-router-dom";
import CustomModel from "../components/CustomModel";
import { deleteSupplier, getSupplier } from "../feature/supplier/supplierSlice";

const { Search } = Input;

const columns = [
  {
    title: "No.",
    dataIndex: "key",
  },
  {
    title: "Tên nhà cung cấp",
    dataIndex: "title",
    sorter: (a, b) => a.title.length - b.title.length,
  },
  {
    title: "Action",
    dataIndex: "action",
  },
];

const SupplierList = () => {
  const [open, setOpen] = useState(false);
  const [brandId, setBrandId] = useState("");
  const [searchText, setSearchText] = useState("");

  const showModal = (e) => {
    setOpen(true);
    setBrandId(e);
  };

  const hideModal = () => {
    setOpen(false);
  };

  const dispatch = useDispatch();
  useEffect(() => {
    dispatch(getSupplier());
  }, [dispatch]);

  const stateBrands = useSelector((state) => state.supplier.suppliers);
  const clonedBrands = [...stateBrands];
  const mapBrand = clonedBrands.slice().reverse();
  const removeAccents = (str) => {
    return str
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "")
      .replace(/đ/g, "d")
      .replace(/Đ/g, "D");
  };

  const filteredData = mapBrand.filter((item) =>
    removeAccents(item.title.toLowerCase()).includes(
      removeAccents(searchText.toLowerCase())
    )
  );

  const data1 = [];
  for (let i = 0; i < filteredData.length; i++) {
    data1.push({
      key: i + 1,
      title: filteredData[i].title,
      action: (
        <div className="d-flex align-items-center">
          <Link
            to={`/admin/supplier/${filteredData[i]._id}`}
            className="btn-list text-decoration-none me-3"
          >
            <span className="btn-edit">Sửa</span>
          </Link>
          <button className="btn-list text-decoration-none me-2">
            <span
              className="btn-delete"
              onClick={() => {
                showModal(filteredData[i]._id);
              }}
            >
              Xóa
            </span>
          </button>
        </div>
      ),
    });
  }

  const deleteBr = (e) => {
    dispatch(deleteSupplier(e));
    setOpen(false);
    setTimeout(() => {
      dispatch(getSupplier());
    }, 100);
  };

  return (
    <div className="box-table">
      <h3 className="mb-4 title">Danh sách nhà cung cấp</h3>
      <div className="box-top-table">
        <div className="col-2">
          <Link to="/admin/add-supplier" className="btn-add">
            Thêm nhà cung cấp
          </Link>
        </div>
        <div className="col-4">
          <Search
            placeholder="Tìm kiếm nhà cung cấp"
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
          pagination={{ pageSize: 7 }} // Chia trang, mỗi trang hiển thị 8 mục
        />
      </div>
      <CustomModel
        hideModal={hideModal}
        open={open}
        performAction={() => {
          deleteBr(brandId);
        }}
        title="Bạn có muốn xóa nhà cung cấp này ?"
      />
    </div>
  );
};

export default SupplierList;
