const express = require('express')
const { isNhanvien, authMiddleware } = require('../middlewares/authMiddleware')
const { addBrand, getBrand, getAllBrand, updateBrand, deleteBrand } = require('../controllers/brandController')
const route = express.Router()
route.post('/add-brand',authMiddleware,isNhanvien,addBrand)
route.get('/get-brand/:_id',getBrand)
route.get('/get-all-brand',getAllBrand)
route.put('/update-brand/:_id',authMiddleware,isNhanvien,updateBrand)
route.delete('/delete-brand/:_id',authMiddleware,isNhanvien,deleteBrand)





module.exports = route