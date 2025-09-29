import React, { useEffect, useState } from "react";
import { Table, Input } from "antd";
import { useDispatch, useSelector } from "react-redux";
import { deleteBrand, getBrands } from "../feature/brand/brandSlice";
import { FaEdit } from "react-icons/fa";
import { MdDelete } from "react-icons/md";
import { Link } from "react-router-dom";
import CustomModel from "../components/CustomModel";

const { Search } = Input;

const columns = [
  {
    title: "#ID",
    dataIndex: "key",
  },
  {
    title: "Tên nhãn hàng",
    dataIndex: "title",
    sorter: (a, b) => a.title.length - b.title.length,
  },
  {
    title: "Hành động",
    dataIndex: "action",
  },
];

const removeAccents = (str) => {
  return str.normalize("NFD").replace(/[\u0300-\u036f]/g, "");
};

const BrandList = () => {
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
    dispatch(getBrands());
  }, [dispatch]);

  const stateBrands = useSelector((state) => state.brand.brands);
  const clonedBrands = [...stateBrands];
  const mapBrand = clonedBrands.slice().reverse();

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
            to={`/admin/brand/${filteredData[i]._id}`}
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
    dispatch(deleteBrand(e));
    setOpen(false);
    setTimeout(() => {
      dispatch(getBrands());
    }, 100);
  };

  return (
    <div className="box-table">
      <h3 className="mb-4 title">Danh sách nhãn hàng</h3>
      <div className="box-top-table">
        <div className="col-2">
          <Link to="/admin/brand" className="btn-add">
            Thêm nhãn hàng
          </Link>
        </div>
        <div className="col-4">
          <Search
            placeholder="Tìm kiếm nhãn hàng"
            allowClear
            onChange={(e) => setSearchText(e.target.value)}
            className="search-admin"
          />
        </div>
      </div>
      <div className="mt-3">
        <Table
          columns={columns}
          dataSource={data1}
          pagination={{ pageSize: 8 }}
        />
      </div>
      <CustomModel
        hideModal={hideModal}
        open={open}
        performAction={() => {
          deleteBr(brandId);
        }}
        title="Bạn muốn xóa nhãn hàng này ?"
      />
    </div>
  );
};

export default BrandList;
