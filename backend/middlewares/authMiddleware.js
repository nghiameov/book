const userModel = require('../models/userModel.js')
const jwt = require('jsonwebtoken')
const passport = require('passport');
const { genarateToken } = require('../config/jwtToken.js')


//  day la phan quyen 
// tạo user
const authMiddleware = async (req, res, next) => {
    let token;
    if (req?.headers?.authorization?.startsWith('Bearer')) { // Kiểm tra token có bắt đầu với "Bearer"
        token = req.headers.authorization.split(" ")[1];
        console.log('Token:', token)
        try {
            if (token) {
                const decoded = jwt.verify(token, "SECRET"); // Sử dụng biến môi trường cho "SECRET"
                console.log(decoded); // In ra thông tin giải mã của token

                const user = await userModel.findById(decoded?.id); // Tìm người dùng trong cơ sở dữ liệu theo ID
                if (!user) {
                    return res.status(404).send("User not found");
                }

                req.user = user; // Gán thông tin người dùng vào request
                next(); // Chuyển tiếp đến middleware tiếp theo
            }
        } catch (error) {
            console.error(error); // Ghi lại lỗi cho mục đích debug
            res.status(401).send("Not authorized, token expired, please login again");
        }
    } else {
        res.status(401).send("There is no token attached to the header");
    }
};
const isAdmin =async (req, res, next) => {
    const {email} = req.user
    const adminUser = await userModel.findOne({email})
    if(adminUser.role !=='admin'){ // nếu khác admin thì ko được qua
        res.send({message:"you are not an admin"})
    }else{
        next()
    }
    // console.log(email)
}
const isNhanvien =async (req, res, next) => {
    const {email} = req.user
    const adminUser = await userModel.findOne({email})
    if(adminUser.role !=='nhanvien' && adminUser.role !=='admin'){ // nếu khác nhanvien thì ko được qua
        res.send({message:"you are not an admin"})
    }else{
        next()
    }
    // console.log(email)
}


module.exports = {authMiddleware,isAdmin, isNhanvien}