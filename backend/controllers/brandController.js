const BrandModel = require("../models/brandModel.js");

const addBrand = async (req, res) => {
  try {
    // Kiểm tra xem nhãn hàng với tên này đã tồn tại chưa
    const existingBrand = await BrandModel.findOne({ title: req.body.title });

    if (existingBrand) {
      return res.status(400).send({
        success: false,
        message: "Nhãn hàng với tên này đã tồn tại!",
      });
    }

    // Nếu không tồn tại, tạo nhãn hàng mới
    const newBrand = await BrandModel.create(req.body);
    await newBrand.save();

    res.status(200).send({
      success: true,
      message: "Tạo nhãn hàng thành công!",
      newBrand,
    });
  } catch (error) {
    console.log(error);
    res.status(500).send({
      success: false,
      message: "Đã xảy ra lỗi khi tạo nhãn hàng!",
    });
  }
};

const getBrand = async (req, res) => {
  const { _id } = req.params;
  try {
    const getBrand = await BrandModel.findById(_id);
    res.status(200).send({
      success: true,
      message: "get Brand successfully",
      getBrand,
    });
  } catch (error) {
    console.log(error);
    res.status(500).send({
      success: false,
      message: "get brand false!",
    });
  }
};

const getAllBrand = async (req, res) => {
  try {
    const getBrand = await BrandModel.find();
    res.json(getBrand);
  } catch (error) {
    console.log(error);
    res.status(500).send({
      success: false,
      message: "get all Brand false!",
    });
  }
};

const updateBrand = async (req, res) => {
  const { _id } = req.params;
  const { title } = req.body;

  try {
    // Kiểm tra xem nhãn hàng mới có bị trùng với nhãn hàng khác không
    const existingBrand = await BrandModel.findOne({
      title,
      _id: { $ne: _id },
    });

    if (existingBrand) {
      return res.status(400).send({
        success: false,
        message: "Nhãn hàng với tên này đã tồn tại!",
      });
    }

    // Nếu không có nhãn hàng trùng lặp, cập nhật nhãn hàng
    const udBrand = await BrandModel.findByIdAndUpdate(_id, req.body, {
      new: true,
    });

    if (!udBrand) {
      return res.status(404).send({
        success: false,
        message: "Nhãn hàng không tìm thấy!",
      });
    }

    res.status(200).send({
      success: true,
      message: "Cập nhật nhãn hàng thành công!",
      udBrand,
    });
  } catch (error) {
    console.log(error);
    res.status(500).send({
      success: false,
      message: "Đã xảy ra lỗi khi cập nhật nhãn hàng!",
    });
  }
};

const deleteBrand = async (req, res) => {
  const { _id } = req.params;
  try {
    const delBrand = await BrandModel.findByIdAndDelete(_id);
    res.status(200).send({
      success: true,
      message: "delete Brand successfully",
      delBrand,
    });
  } catch (error) {
    console.log(error);
    res.status(500).send({
      success: false,
      message: "delete Brand false!",
    });
  }
};

module.exports = { addBrand, getAllBrand, getBrand, updateBrand, deleteBrand };
