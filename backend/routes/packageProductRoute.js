const express = require("express");

const {
  isNhanvien,
  authMiddleware,
  isAdmin,
} = require("../middlewares/authMiddleware");
const {
  addPackageProduct,
  getAllPackage,
  getPackage,
  removeDetailPackage,
  updatePackage,
} = require("../controllers/packageProduct");
const route = express.Router();

route.post(
  "/add-package-product",
  authMiddleware,
  isNhanvien,
  addPackageProduct
);
route.get("/all-package", getAllPackage);
route.get("/get-package/:_id", authMiddleware, isNhanvien, getPackage);
route.put("/:id/history/:historyId", authMiddleware, isAdmin, updatePackage);
route.delete(
  "/:id/history/:historyId",
  authMiddleware,
  isAdmin,
  removeDetailPackage
);

module.exports = route;
