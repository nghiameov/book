const express = require('express')
const { isNhanvien, authMiddleware } = require('../middlewares/authMiddleware')
const { addCategory,deleteCategory,getAllCategory,getCategory,updateCategory } = require('../controllers/categoryController')

const route = express.Router()

route.post('/add-category',authMiddleware,isNhanvien,addCategory)
route.get('/get-category/:_id',getCategory)
route.get('/get-all-category',getAllCategory)
route.put('/update-category/:_id',authMiddleware,isNhanvien,updateCategory)
route.delete('/delete-category/:_id',authMiddleware,isNhanvien,deleteCategory)


module.exports = route