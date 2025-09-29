import React, { useEffect, useState } from "react";
import { Table } from "antd";
import { FaEdit } from "react-icons/fa";
import { MdDelete } from "react-icons/md";
import { Link } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { toast } from "react-toastify";
import { deleteSlide, getSlides } from "../feature/slide/SlideSlice";
import CustomModel from "../components/CustomModel";

const columns = [
  {
    title: "#ID",
    dataIndex: "key",
  },
  {
    title: "Hình ảnh",
    dataIndex: "image",
    render: (text, record) => (
      <div>
        {record?.image?.length > 0 && (
          <img
            key={record?.image[0]?._id}
            src={record?.image[0]?.url}
            alt={record?.title}
            style={{
              width: "800px",
              height: "180px",
              objectFit: "cover",
              marginRight: "5px",
            }}
          />
        )}
      </div>
    ),
  },
  {
    title: "Hành Động",
    dataIndex: "action",
  },
];

const ListSlide = () => {
  const dispatch = useDispatch();
  const [open, setOpen] = useState(false);
  const [userId, setUserId] = useState("");
  const [currentPage, setCurrentPage] = useState(1);
  const [pageSize, setPageSize] = useState(2); // Số bản ghi trên mỗi trang

  const showModal = (e) => {
    setOpen(true);
    setUserId(e);
  };

  const hideModal = () => {
    setOpen(false);
  };

  useEffect(() => {
    dispatch(getSlides());
  }, [dispatch]);

  const slides = useSelector((state) => state.slide.Slides);

  const handleDeleteProduct = (id) => {
    dispatch(deleteSlide(id));
    toast.success("Xóa slide thành công");
    setOpen(false);
    setTimeout(() => {
      dispatch(getSlides());
    }, 100);
  };

  const data1 = slides.map((slide, index) => ({
    key: index + 1,
    image: slide.images, // Correctly accessing the images field
    action: (
      <div className="d-flex align-items-center">
        <Link
          to={`/admin/update-slide/${slide._id}`}
          className="btn-list text-decoration-none me-3"
        >
          <span className="btn-edit">Sửa</span>
        </Link>
        <button className="btn-list text-decoration-none me-2">
          <span className="btn-delete" onClick={() => showModal(slide._id)}>
            Xóa
          </span>
        </button>
      </div>
    ),
  }));

  const paginatedData = data1.slice((currentPage - 1) * pageSize, currentPage * pageSize);

  return (
    <div className="box-table">
      <h3 className="mb-4 title">Danh sách slide</h3>
      <div className="box-top-table">
        <div className="col-2">
          <Link to="/admin/add-slide" className="btn-add">
            Thêm slide
          </Link>
        </div>
      </div>
      <div className="">
        <Table
          columns={columns}
          dataSource={paginatedData}
          pagination={{
            current: currentPage,
            pageSize: pageSize,
            total: data1.length,
            onChange: (page, pageSize) => {
              setCurrentPage(page);
              setPageSize(pageSize);
            },
          }}
        />
      </div>
      <CustomModel
        hideModal={hideModal}
        open={open}
        performAction={() => {
          handleDeleteProduct(userId);
        }}
        title="Bạn có muốn xóa Slide này không ?"
      />
    </div>
  );
};

export default ListSlide;
