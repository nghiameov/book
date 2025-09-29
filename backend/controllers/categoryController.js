const categoryModel = require("../models/categoryModel.js");

const addCategory = async (req, res) => {
  try {
    // Kiểm tra xem tên danh mục có bị trùng lặp không
    const existingCategory = await categoryModel.findOne({
      title: req.body.title,
    });
    if (existingCategory) {
      return res.status(400).send({
        success: false,
        message: "Danh mục đã tồn tại!",
      });
    }

    // Tạo danh mục mới
    const newCategory = await categoryModel.create(req.body);
    await newCategory.save();

    res.status(200).send({
      success: true,
      message: "Tạo danh mục thành công!",
      newCategory,
    });
  } catch (error) {
    console.log(error);
    res.status(500).send({
      success: false,
      message: "Có lỗi xảy ra khi tạo danh mục!",
    });
  }
};

const getCategory = async (req, res) => {
  const { _id } = req.params;
  try {
    const getCategory = await categoryModel.findById(_id);
    res.status(200).send({
      success: true,
      message: "get Category successfully",
      getCategory,
    });
  } catch (error) {
    console.log(error);
    res.status(500).send({
      success: false,
      message: "get brand false!",
    });
  }
};

const getAllCategory = async (req, res) => {
  try {
    const getCategory = await categoryModel.find();
    res.json(getCategory);
  } catch (error) {
    console.log(error);
    res.status(500).send({
      success: false,
      message: "get all Category false!",
    });
  }
};

const updateCategory = async (req, res) => {
  const { _id } = req.params;
  const { title } = req.body; // Giả sử tên danh mục được truyền trong req.body

  try {
    // Kiểm tra xem danh mục có tồn tại không
    const existingCategory = await categoryModel.findById(_id);
    if (!existingCategory) {
      return res.status(404).send({
        success: false,
        message: "Danh mục không tồn tại!",
      });
    }

    // Kiểm tra trùng tên với danh mục khác
    const duplicateCategory = await categoryModel.findOne({
      title: title,
      _id: { $ne: _id }, // Loại trừ danh mục hiện tại
    });

    if (duplicateCategory) {
      return res.status(400).send({
        success: false,
        message: "Danh mục với tên này đã tồn tại!",
      });
    }

    // Cập nhật danh mục
    const updatedCategory = await categoryModel.findByIdAndUpdate(
      _id,
      req.body,
      {
        new: true,
      }
    );

    res.status(200).send({
      success: true,
      message: "Cập nhật danh mục thành công!",
      updatedCategory,
    });
  } catch (error) {
    console.log(error);
    res.status(500).send({
      success: false,
      message: "Có lỗi xảy ra khi cập nhật danh mục!",
    });
  }
};

const deleteCategory = async (req, res) => {
  const { _id } = req.params;
  try {
    const delCategory = await categoryModel.findByIdAndDelete(_id);
    res.status(200).send({
      success: true,
      message: "delete Category successfully",
      delCategory,
    });
  } catch (error) {
    console.log(error);
    res.status(500).send({
      success: false,
      message: "delete Category false!",
    });
  }
};

module.exports = {
  addCategory,
  getAllCategory,
  getCategory,
  updateCategory,
  deleteCategory,
};
