const express = require('express')
const { isNhanvien, authMiddleware } = require('../middlewares/authMiddleware')
const { addSupplier, getSupplier, getAllSupplier, updateSupplier, deleteSupplier } = require('../controllers/supplierController')
const route = express.Router()

route.post('/add-supplier', authMiddleware, isNhanvien, addSupplier)
route.get('/get-supplier/:_id', getSupplier)
route.get('/get-all-supplier', getAllSupplier)
route.put('/update-supplier/:_id', authMiddleware, isNhanvien, updateSupplier)
route.delete('/delete-supplier/:_id', authMiddleware, isNhanvien, deleteSupplier)





module.exports = route