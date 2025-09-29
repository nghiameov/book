const { genarateToken } = require("../config/jwtToken.js");
const { genarateRefreshToken } = require("../config/refreshToken.js");
const userModel = require("../models/userModel.js");
const asyncHandle = require("express-async-handler");
const jwt = require("jsonwebtoken");
const crypto = require("crypto");
const cartModel = require("../models/cartModel.js");
const productModel = require("../models/productModel.js");
const orderModel = require("../models/orderModel.js");
const bcrypt = require("bcrypt");
const packageProductModel = require("../models/packageProduct.js");
const nodemailer = require("nodemailer");
const generateOTP = require("../utils/generateOTP.js");
require("dotenv").config();

// XÁC NHẬN MÃ OTP
let transporter = nodemailer.createTransport({
  host: process.env.SMTP_HOST,
  port: 587,
  secure: false, // Use `true` for port 465, `false` for all other ports
  auth: {
    user: "tuan_2051220002@dau.edu.vn",
    pass: "ikbtmqhjdxhahznd",
  },
  tls: {
    rejectUnauthorized: false,
  },
});

const sendEmail = async (req, res) => {
  const { email } = req.params;
  console.log(email);

  const otp = generateOTP();

  var mailOptions = {
    from: process.env.SMTP_MAIL,
    to: email,
    subject: "NHẬN MÃ XÁC THỰC OTP",
    text: `Mã xác thục OTP của bạn là: ${otp}`,
  };

  transporter.sendMail(mailOptions, function (error, info) {
    if (error) {
      console.log(error);
      res.status(500).send("Error sending email");
    } else {
      console.log("Email sent successfully!");
      res.status(200).json({
        OTP: otp,
      });
    }
  });
};

// create user
const addUser = async (req, res) => {
  const { email } = req.body;
  const exisitingUser = await userModel.findOne({ email }); // kiểm tra có email nào chưa
  if (exisitingUser) {
    return res.status(500).send({
      success: true,
      message: "Email này đã tồn tại", // nếu tìm thấy có tồn tại
    });
  }
  try {
    const newUser = new userModel(req.body).save();
    res.status(201).send({
      newUser: req.body,
      success: true,
      message: "Create new user successfully",
    });
  } catch (error) {
    console.log(error);
    res.status(500).send({
      message: "Create new User False",
      success: false,
      error: error,
    });
  }
};

// login user
const loginUser = asyncHandle(async (req, res) => {
  const { email, password } = req.body;

  const findUser = await userModel.findOne({ email });
  if (findUser && (await findUser.isPasswordMatched(password))) {
    const refreshToken = await genarateRefreshToken(findUser?._id); // tạo taoken trong 3 ngày
    const updateUser = await userModel.findByIdAndUpdate(
      findUser?._id,
      {
        refreshToken: refreshToken,
      },
      {
        new: true,
      }
    );
    res.cookie("refreshToken", refreshToken, {
      httpOnly: true,
      maxAge: 72 * 60 * 60 * 1000, // thơi gian sống của cookie và có tên là refreshtoken (72 giờ)
    });
    res.status(201).send({
      success: true,
      message: "Login successfully",
      _id: findUser?._id,
      name: findUser?.name,
      email: findUser?.email,
      address: findUser?.address,
      mobile: findUser?.mobile,
      password: findUser?.password,
      role: findUser?.role,
      token: genarateToken(findUser?._id), // hiển thị ra token
    });
  } else {
    return res.status(500).send({
      success: true,
      message: "please create new user, Invalid", // nếu tìm thấy có tồn tại
    });
  }
});

// login admin
const loginAdmin = asyncHandle(async (req, res) => {
  const { email, password } = req.body;

  const findAdmin = await userModel.findOne({ email });
  if (!findAdmin) {
    return res.status(404).send({
      success: false,
      message: "User not found",
    });
  }

  console.log("findAdmin", findAdmin);

  if (findAdmin.role !== "admin" && findAdmin.role !== "nhanvien") {
    return res.status(403).send({
      success: false,
      message: "Not authorised",
    });
  }

  if (await findAdmin.isPasswordMatched(password)) {
    const refreshToken = await genarateRefreshToken(findAdmin._id);
    await userModel.findByIdAndUpdate(
      findAdmin._id,
      { refreshToken: refreshToken },
      { new: true }
    );
    res.cookie("refreshToken", refreshToken, {
      httpOnly: true,
      maxAge: 72 * 60 * 60 * 1000,
    });
    res.status(200).send({
      success: true,
      message: "Login successfully",
      _id: findAdmin._id,
      name: findAdmin.name,
      email: findAdmin.email,
      mobile: findAdmin.mobile,
      role: findAdmin.role,
      token: genarateToken(findAdmin._id),
    });
  } else {
    return res.status(401).send({
      success: false,
      message: "Invalid credentials",
    });
  }
});

// handle refresh token
const handleRefreshToken = asyncHandle(async (req, res) => {
  const cookie = req.cookies;
  console.log(cookie);
  if (!cookie?.refreshToken) {
    res.send({
      success: false,
      message: "No refresh token in cookies",
    });
  }
  const refreshToken = cookie?.refreshToken;
  console.log(refreshToken);
  const user = await userModel.findOne({ refreshToken });
  if (!user) {
    res.status(401).send({
      success: false,
      message: "No refresh token present in db or not matched",
      user,
    });
  }
  jwt.verify(refreshToken, "SECRET", (err, decoded) => {
    if (err || user.id !== decoded.id) {
      res.status(401).send({
        success: false,
        message: "there is something wrong with refresh token",
      });
    }
    const accessToken = genarateToken(user.id);
    res.status(200).send({
      success: true,
      message: "refresh token success",
      accessToken,
    });
  });
});

// logout func
const logout = asyncHandle(async (req, res) => {
  const cookie = req.cookies;
  if (!cookie?.refreshToken) throw new Error("No Refresh Token in Cookies");
  const refreshToken = cookie.refreshToken;
  const user = await userModel.findOne({ refreshToken });
  if (!user) {
    res.clearCookie("refreshToken", {
      httpOnly: true,
      secure: true,
    });
    return res.status(200).send({
      success: true,
      message: "clear cookies success",
    }); // forbidden
  }
  await userModel.findOneAndUpdate(
    { refreshToken },
    {
      $set: { refreshToken: "" },
    }
  );
  res.clearCookie("refreshToken", {
    httpOnly: true,
    secure: true,
  });
  res.status(200).send({
    success: true,
    message: "clear cookies success",
  }); // forbidden
});

// get all users
const getAllUsers = async (req, res) => {
  try {
    const user = await userModel.find({});
    res.json(user);
  } catch (error) {
    console.log(error);
    res.status(500).send({
      success: false,
      message: "Get all users error !",
    });
  }
};

// get a user
const getsignUser = async (req, res) => {
  const { _id } = req.params;
  try {
    const getUser = await userModel.findById(_id);
    res.status(200).json({
      success: true,
      message: "Get user successfully !",
      getUser,
    });
  } catch (error) {
    console.log(error);
    res.status(500).send({
      success: false,
      message: "Get user error !",
    });
  }
};

// update user
const updateUser = asyncHandle(async (req, res) => {
  const { _id } = req.params;
  try {
    // Hash lại mật khẩu mới nếu có
    if (req.body.password) {
      const salt = await bcrypt.genSaltSync(10);
      req.body.password = await bcrypt.hash(req.body.password, salt);
    }

    const user = await userModel.findByIdAndUpdate(
      _id,
      {
        name: req?.body?.name,
        email: req?.body?.email,
        mobile: req?.body?.mobile,
        password: req?.body?.password,
        role: req?.body?.role,
      },
      {
        new: true,
      }
    );
    res.json(user);
  } catch (error) {
    console.log(error);
    res.status(500).send({
      success: false,
      message: "Update user error !",
    });
  }
});

// delete a user
const deletesignUser = async (req, res) => {
  const { _id } = req.params;
  try {
    const user = await userModel.findByIdAndDelete(_id);
    res.status(200).json({
      success: true,
      message: "delete user successfully !",
    });
  } catch (error) {
    console.log(error);
    res.status(500).send({
      success: false,
      message: "delete user error !",
    });
  }
};
const updatePassword = asyncHandle(async (req, res) => {
  const { _id } = req.user;
  const password = req.body.password;
  validateMongooseDbId(_id);
  const user = await userModel.findById(_id);
  console.log(password);
  if (password) {
    user.password = password;
    const updatedPassword = await user.save();
    res.status(200).send({
      success: true,
      message: "Update password success",
      updatedPassword,
    });
  } else {
    res.status(200).send({
      success: true,
      message: "Update password ...",
      user,
    });
  }
});

// cart
const userCart = asyncHandle(async (req, res) => {
  const { productId, quantity, price } = req.body;
  console.log(req.body);
  const { _id } = req.user;
  try {
    const existingCartItem = await cartModel.findOne({
      userId: _id,
      productId: productId,
    });

    if (existingCartItem) {
      const newQuantity =
        parseInt(existingCartItem.quantity) + parseInt(quantity);
      existingCartItem.quantity = newQuantity;
      existingCartItem.price = price;
      await existingCartItem.save();

      res.json({
        success: true,
        message: "Cart updated successfully",
        updatedCart: existingCartItem,
      });
    } else {
      let newCart = await new cartModel({
        userId: _id,
        productId,
        quantity,
        price,
      }).save();
      res.json({
        success: true,
        message: "Cart created successfully",
        newCart,
      });
    }
  } catch (error) {
    console.log(error);
    res.status(500).send({
      success: false,
      message: "Cart user error!",
    });
  }
});

// get user cart
const getUserCart = asyncHandle(async (req, res) => {
  const { _id } = req.user;
  try {
    const cart = await cartModel.find({ userId: _id }).populate("productId");
    res.json(cart);
  } catch (error) {
    console.log(error);
    res.status(500).send({
      success: false,
      message: "get cart user error !",
    });
  }
});

const removeProductCart = asyncHandle(async (req, res) => {
  const { _id } = req.user;
  const { cartItemId } = req.params;
  try {
    const deleteProductCart = await cartModel.deleteOne({
      userId: _id,
      _id: cartItemId,
    });
    res.json(deleteProductCart);
  } catch (error) {
    console.log(error);
    res.status(500).send({
      success: false,
      message: "delete product cart user error !",
    });
  }
});

const updateProductQuantityCart = asyncHandle(async (req, res) => {
  const { _id } = req.user;
  const { cartItemId, newQuantity } = req.params;
  try {
    const cartItem = await cartModel.findOne({ userId: _id, _id: cartItemId });
    cartItem.quantity = newQuantity;
    cartItem.save();
    res.json(cartItem);
  } catch (error) {
    console.log(error);
    res.status(500).send({
      success: false,
      message: "delete product cart user error !",
    });
  }
});

const createOrder = asyncHandle(async (req, res) => {
  const { shippingInfo, orderItems, totalPrice, paymentMethod } = req.body;
  const { _id } = req.user;
  console.log(shippingInfo, orderItems, totalPrice, _id, paymentMethod);

  try {
    // Create the order
    const order = await orderModel.create({
      shippingInfo,
      orderItems,
      totalPrice,
      orderStatus: "COMPLETED",
      paymentMethod: paymentMethod,
      user: _id,
    });

    // Update the package product quantities
    for (const item of orderItems) {
      const { productId, quantity } = item;

      const packageProduct = await packageProductModel.findOne({ productId });

      if (packageProduct) {
        packageProduct.quantity -= quantity;
        await packageProduct.save();
      }
    }

    res.json({
      order,
      success: true,
    });
  } catch (error) {
    console.log(error);
    res.status(500).send({
      success: false,
      message: "create order user error!",
    });
  }
});

const getMyOrder = asyncHandle(async (req, res) => {
  const { _id } = req.user;
  try {
    // Tìm các đơn hàng của người dùng và sắp xếp theo thời gian tạo, mới nhất lên đầu
    const orders = await orderModel
      .find({ user: _id })
      .populate("orderItems.productId")
      .sort({ createdAt: -1 });

    res.json({
      orders,
    });
  } catch (error) {
    console.log(error);
    res.status(500).send({
      success: false,
      message: "create order user error!",
    });
  }
});
const getAllOrder = async (req, res) => {
  try {
    // Tìm tất cả đơn hàng và sắp xếp theo thời gian tạo, từ mới nhất đến cũ nhất
    const orderUser = await orderModel
      .find()
      .populate("user")
      .populate("orderItems.productId")
      .sort({ createdAt: -1 }); // Sắp xếp theo trường createdAt, -1 là giảm dần (mới nhất trước)

    res.json(orderUser);
  } catch (error) {
    console.log(error);
    res.status(500).send({
      success: false,
      message: "Get all order user error!",
    });
  }
};

const cancelOrder = async (req, res) => {
  const { orderId } = req.params;
  console.log("orderId", orderId);

  try {
    // Tìm đơn hàng cần cập nhật bằng orderId
    const order = await orderModel.findById(orderId);

    if (!order) {
      return res.status(404).json({
        success: false,
        message: "Order not found",
      });
    }

    // Kiểm tra nếu đơn hàng đã ở trạng thái "Giao hàng thành công" hoặc "Đơn đang được giao"
    if (
      order.status === "Giao hàng thành công" ||
      order.status === "Đơn đang được giao"
    ) {
      return res.status(400).json({
        success: false,
        message: "Cannot cancel a delivered or in-transit order",
      });
    }

    // Cập nhật trạng thái đơn hàng thành "Hủy đơn"
    order.status = "Hủy đơn";
    await order.save();

    res.json({
      success: true,
      message: "Order canceled successfully",
      data: order,
    });
  } catch (error) {
    console.log(error);
    res.status(500).send({
      success: false,
      message: "Cancel order error!",
    });
  }
};

const emptyCart = async (req, res) => {
  const { _id } = req.user;
  try {
    //tìm kiếm id mà người dùng login
    const user = await userModel.findOne({ _id });
    const cart = await cartModel.deleteMany({ userId: user._id });
    res.json(cart);
  } catch (error) {
    console.log(error);
    res.status(500).send({
      success: false,
      message: "emptyCart user error !",
    });
  }
};

const updateStatusOrder = async (req, res) => {
  const { _id } = req.params; // _id từ URL params
  const { status } = req.body; // Trạng thái mới từ phần thân yêu cầu

  try {
    // Tìm đơn hàng cần cập nhật bằng _id
    const updateOrder = await orderModel.findById(_id);

    if (!updateOrder) {
      return res.status(404).json({
        success: false,
        message: "Order not found",
      });
    }

    // Kiểm tra nếu đơn hàng đã ở trạng thái "Hủy đơn" thì không thể cập nhật nữa
    if (updateOrder.status === "Hủy đơn") {
      return res.status(400).json({
        success: false,
        message: "Cannot update a cancelled order",
      });
    }

    // Danh sách trạng thái hợp lệ và thứ tự của chúng
    const allowedStatuses = [
      "Đang xác nhận",
      "Đang duyệt đơn",
      "Hủy đơn",
      "Đơn đang được giao",
      "Giao hàng thành công",
    ];
    const currentStatusIndex = allowedStatuses.indexOf(updateOrder.status);
    const newStatusIndex = allowedStatuses.indexOf(status);

    // Nếu trạng thái mới không nằm trong danh sách trạng thái hợp lệ, trả về lỗi
    if (newStatusIndex < 0) {
      return res.status(400).json({
        success: false,
        message: "Invalid status",
      });
    }

    // Nếu trạng thái mới nằm sau trạng thái hiện tại, cập nhật trạng thái đơn hàng
    if (newStatusIndex >= currentStatusIndex) {
      updateOrder.status = status;
      await updateOrder.save();

      res.json({
        success: true,
        message: "Order status updated successfully",
        data: updateOrder,
      });
    } else {
      return res.status(400).json({
        success: false,
        message: "Cannot revert to a previous status",
      });
    }
  } catch (error) {
    console.error("Error details:", error); // In thông tin lỗi chi tiết
    res.status(500).send({
      success: false,
      message: "Update order error!",
    });
  }
};

module.exports = {
  addUser,
  loginUser,
  getAllUsers,
  getsignUser,
  deletesignUser,
  updateUser,
  handleRefreshToken,
  logout,
  updatePassword,
  loginAdmin,
  userCart,
  sendEmail,
  getUserCart,
  removeProductCart,
  updateProductQuantityCart,
  createOrder,
  getMyOrder,
  getAllOrder,
  emptyCart,
  updateStatusOrder,
  cancelOrder,
};
