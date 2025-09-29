const express = require('express')
    
const bodyParser = require('body-parser')
const app = express()
const PORT  = 5000
const crypto = require('crypto')
const packageProductModel = require('./models/packageProduct.js');

const authRoute =require('./routes/authRoute')
const slideRoute =require('./routes/slideRoute')
const brandRoute =require('./routes/brandRoute')
const categoryRoute =require('./routes/categoryRoute')
const categoryBlogRoute =require('./routes/categoryBlogRoute')
const uploadRoute =require('./routes/uploadRoute')
const productRoute =require('./routes/productRoute')
const supplierRoute =require('./routes/supplierRoute')
const blogRoute =require('./routes/blogRoute')
const packageProductRoute =require('./routes/packageProductRoute')
const voucherRoute =require('./routes/voucherRoute')
const dbConnect = require('./config/dbConnect')
const axios = require('axios')
const paymentModel = require('./models/paymenModel')
dbConnect()
const cors = require('cors')
const cookieParser = require('cookie-parser')
const morgan = require('morgan')
const orderModel = require('./models/orderModel')

app.use(cors())
app.use(morgan('dev'))
app.use(bodyParser.json())
app.use(bodyParser.urlencoded({extended : false}))
app.use(cookieParser())

app.use('/api/auth',authRoute)
app.use('/api/brand',brandRoute)
app.use('/api/supplier',supplierRoute)
app.use('/api/slide',slideRoute)
app.use('/api/category',categoryRoute)
app.use('/api/categoryblog',categoryBlogRoute)
app.use('/api/upload',uploadRoute)
app.use('/api/product',productRoute)
app.use('/api/blog',blogRoute)
app.use('/api/package',packageProductRoute)
app.use('/api/voucher',voucherRoute)

app.post("/check-status-transaction", async (req, res) => {
  const { orderId } = req.body;

  const rawSignature = `accessKey=${config.accessKey}&orderId=${orderId}&partnerCode=${config.partnerCode}&requestId=${orderId}`;
  const signature = crypto
    .createHmac("sha256", config.secretKey)
    .update(rawSignature)
    .digest("hex");

  const requestBody = {
    partnerCode: config.partnerCode,
    requestId: orderId,
    orderId,
    signature,
    lang: "vi", 
  };

  try {
    const response = await axios.post(
      "https://test-payment.momo.vn/v2/gateway/api/query",
      requestBody,
      {
        headers: {
          "Content-Type": "application/json",
        },
      }
    );

    return res.status(200).json(response.data);
  } catch (error) {
    return res.status(500).json({ statusCode: 500, message: error.message });
  }
});

app.post("/callback", async (req, res) => {
  console.log("callback:", req.body)})

app.post("/payment", async (req, res) => {
  const {
    accessKey,
    secretKey,
    orderInfo,
    partnerCode,
    redirectUrl,
    ipnUrl,
    requestType,
    extraData,
    orderGroupId,
    autoCapture,
    lang,
  } = config;

  const { totalPrice, user, shippingInfo, orderItems,paymentMethod } = req.body;
  if (!totalPrice) {
    return res
      .status(400)
      .json({ statusCode: 400, message: "Total price is required" });
  }

  const amount = totalPrice.toString();
  const orderId = partnerCode + new Date().getTime();
  const requestId = orderId;

  const rawSignature = `accessKey=${accessKey}&amount=${amount}&extraData=${extraData}&ipnUrl=${ipnUrl}&orderId=${orderId}&orderInfo=${orderInfo}&partnerCode=${partnerCode}&redirectUrl=${redirectUrl}&requestId=${requestId}&requestType=${requestType}`;

  const signature = crypto
    .createHmac("sha256", secretKey)
    .update(rawSignature)
    .digest("hex");

  const requestBody = {
    partnerCode,
    partnerName: "Test",
    storeId: "MomoTestStore",
    requestId,
    amount,
    orderId,
    orderInfo,
    redirectUrl,
    ipnUrl,
    lang,
    requestType,
    autoCapture,
    extraData,
    orderGroupId,
    signature,
  };

  try {
    const response = await axios.post(
      "https://test-payment.momo.vn/v2/gateway/api/create",
      requestBody,
      {
        headers: {
          "Content-Type": "application/json",
        },
      }
    );
    const payment = new orderModel({
      pay: [response.data],
      user: user,
      shippingInfo: shippingInfo,
      orderItems: orderItems,
      totalPrice:totalPrice,
      paymentMethod:paymentMethod
    });
    await payment.save();

    for (const item of orderItems) {
      const { productId, quantity } = item;
      
      const packageProduct = await packageProductModel.findOne({ productId });

      if (packageProduct) {
        packageProduct.quantity -= quantity;
        await packageProduct.save();
      }
    }
    return res.status(200).json(response.data);
    
  } catch (error) {
    return res.status(500).json({ statusCode: 500, message: error.message });
  }
});

const config = {
 accessKey: 'F8BBA842ECF85',
  secretKey: 'K951B6PE1waDMi640xX08PD3vg6EkVlz',
  orderInfo: 'pay with MoMo',
  partnerCode: 'MOMO',
  redirectUrl: 'http://localhost:3001/', // thanh toán xong nó trả về url của client
  ipnUrl: 'https://0778-14-178-58-205.ngrok-free.app/callback', //chú ý: cần dùng ngrok thì momo mới post đến url này được
  requestType: 'payWithMethod',
  extraData: '',
  orderGroupId: '',
  autoCapture: true,
  lang: 'vi',
};

app.listen(PORT,()=>{
    console.log(`Server is running at PORT ${PORT}`)
})