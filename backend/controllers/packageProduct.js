const packageProductModel = require("../models/packageProduct.js");
const mongoose = require("mongoose");
const addPackageProduct = async (req, res) => {
  const { id } = req.user;
  try {
    console.log("Request Body:", req.body); // Log the request body

    const { userId, ncc, productId, quantity } = req.body;
    if (!productId) {
      return res.status(400).send({
        success: false,
        message: "productId is required",
      });
    }
    // Fetch product details from Product model
    const product = await mongoose.model("Product").findById(productId);
    if (!product) {
      return res.status(404).send({
        success: false,
        message: "Product not found",
      });
    }

    const productName = product.title; // Assuming the product schema has a 'name' field
    const unitPrice = product.price; // Assuming the product schema has a 'price' field

    let existingPackageProduct = await packageProductModel.findOne({
      ncc,
      productId,
    });

    const historyEntry = {
      date: new Date(),
      productName,
      quantity,
      unitPrice,
      userId: id,
    };

    if (existingPackageProduct) {
      existingPackageProduct.quantity += quantity;
      existingPackageProduct.history.push(historyEntry);
      await existingPackageProduct.save();
      res.status(200).send({
        success: true,
        message: "Updated PackageProduct successfully",
        packageProduct: existingPackageProduct,
      });
    } else {
      const newPackageProduct = new packageProductModel({
        userId: id,
        ncc,
        productId,
        quantity,
        history: [historyEntry],
      });
      await newPackageProduct.save();
      res.status(200).send({
        success: true,
        message: "Created PackageProduct successfully",
        packageProduct: newPackageProduct,
      });
    }
  } catch (error) {
    console.log(error);
    res.status(500).send({
      success: false,
      message: "Failed to create or update PackageProduct!",
    });
  }
};

const getAllPackage = async (req, res) => {
  try {
    const newPackageProduct = await packageProductModel
      .find()
      .populate("productId")
      .populate("userId");
    res.status(200).send({
      success: true,
      message: "get all successfully",
      newPackageProduct,
    });
  } catch (error) {
    console.log(error);
    res.status(500).send({
      success: false,
      message: "get all PackageProduct false!",
    });
  }
};

const getPackage = async (req, res) => {
  const { _id } = req.params;

  try {
    // Kiểm tra tính hợp lệ của ID
    if (!_id) {
      return res.status(400).send({
        success: false,
        message: "Package ID is required",
      });
    }

    // Tìm tài liệu bằng ID và sử dụng populate để lấy thông tin chi tiết của các trường liên kết
    const packageProduct = await packageProductModel
      .findById(_id)
      .populate("productId") // Kiểm tra rằng productId tồn tại và được cấu hình đúng
      .populate("userId"); // Kiểm tra rằng userId tồn tại và được cấu hình đúng

    // Kiểm tra nếu tài liệu không được tìm thấy
    if (!packageProduct) {
      return res.status(404).send({
        success: false,
        message: "PackageProduct not found",
      });
    }

    // Trả về tài liệu nếu tìm thấy thành công
    res.status(200).send({
      success: true,
      message: "Get package product successfully",
      packageProduct,
    });
  } catch (error) {
    console.error("Error fetching package product:", error); // Ghi log lỗi để dễ dàng gỡ lỗi
    res.status(500).send({
      success: false,
      message: "Get package product failed!",
    });
  }
};

const updatePackage = async (req, res) => {
  const { id, historyId } = req.params;
  const { quantity } = req.body;

  try {
    const packageProduct = await packageProductModel.findById(id);
    if (!packageProduct) {
      return res
        .status(404)
        .json({ message: "Không tìm thấy thông tin nhập hàng" });
    }

    const historyItem = packageProduct.history.id(historyId);
    if (!historyItem) {
      return res.status(404).json({ message: "Không tìm thấy mục lịch sử" });
    }

    console.log("historyItem", historyItem);

    historyItem.quantity = quantity;
    await packageProduct.save();

    res
      .status(200)
      .json({ message: "Cập nhật số lượng thành công", packageProduct });
  } catch (error) {
    res.status(500).json({ message: "Có lỗi xảy ra", error });
  }
};

const removeDetailPackage = async (req, res) => {
  const { id, historyId } = req.params;

  try {
    const packageProduct = await packageProductModel.findById(id);
    if (!packageProduct) {
      return res
        .status(404)
        .json({ message: "Không tìm thấy thông tin nhập hàng" });
    }

    // Log to check values
    console.log("History ID to delete:", historyId);
    console.log(
      "Existing history IDs:",
      packageProduct.history.map((item) => item._id.toString())
    );

    // Tìm chỉ số của phần tử cần xóa
    const historyIndex = packageProduct.history.findIndex(
      (item) => item._id.toString() === historyId
    );

    if (historyIndex === -1) {
      return res.status(404).json({ message: "Không tìm thấy mục lịch sử" });
    }

    // Xóa phần tử tại vị trí `historyIndex`
    packageProduct.history.splice(historyIndex, 1);

    // Cập nhật tổng số lượng
    const updatedTotalQuantity = packageProduct.history.reduce(
      (total, item) => total + item.quantity,
      0
    );
    packageProduct.quantity = updatedTotalQuantity;

    await packageProduct.save();

    res
      .status(200)
      .json({ message: "Xóa mục lịch sử thành công", packageProduct });
  } catch (error) {
    console.error("Error during removing history item:", error);
    res.status(500).json({ message: "Có lỗi xảy ra", error });
  }
};

module.exports = {
  addPackageProduct,
  getAllPackage,
  getPackage,
  updatePackage,
  removeDetailPackage,
};
