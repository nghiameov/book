import React, { useEffect, useState } from "react";
import Breadcrumd from "../components/Breadcrumd";
import ReactStars from "react-rating-stars-component";
import Product from "../components/Product";
import { useDispatch, useSelector } from "react-redux";
import { Link, useNavigate, useParams } from "react-router-dom";
import {
  getAProduct,
  getAllProduct,
  ratingProduct,
} from "../features/products/productSlice";
import ProductDescription from "../components/ProductDescription";
import { getAllPackage } from "../features/packageProduct/packageProductSlice";
import { toast } from "react-toastify";
import { cart } from "../features/users/userSlice";
import ProductReviews from "../components/ProductReview";

export default function ProductDetail() {
  const dispatch = useDispatch();
  const { id } = useParams();

  const [quantity, setQuantity] = useState(1);
  const [comment, setComment] = useState("");
  const [count, setCount] = useState(1);
  const [packageQuantity, setPackageQuantity] = useState(0);
  const [warningMessage, setWarningMessage] = useState("");

  const [mainImageIndex, setMainImageIndex] = useState(0);
  const [brandProduct, setBrandProduct] = useState([]);

  useEffect(() => {
    dispatch(getAProduct(id));
    dispatch(getAllPackage());
    dispatch(getAllProduct());
    window.scroll(0, 0);
  }, [id, dispatch]);

  const aProduct = useSelector((state) => state.product?.AProduct?.findProduct);
  const packageProduct = useSelector(
    (state) => state.package.packages?.newPackageProduct
  );
  const allProduct = useSelector((state) => state.product?.products) || [];
  const user = useSelector((state) => state.auth?.user);

  useEffect(() => {
    setPackageQuantity(0);
    if (packageProduct && packageProduct.length > 0) {
      for (let i = 0; i < packageProduct.length; i++) {
        if (packageProduct[i].productId?._id === aProduct?._id) {
          setPackageQuantity(packageProduct[i].quantity);
          break;
        }
      }
    }
  }, [packageProduct, aProduct]);

  const mainImage = aProduct?.images?.[mainImageIndex]?.url || "";

  useEffect(() => {
    if (aProduct && allProduct.length > 0) {
      const filteredProducts = allProduct
        .filter(
          (product) =>
            product.category?._id === aProduct?.category?._id &&
            product._id !== aProduct._id
        )
        .slice(0, 4);
      setBrandProduct(filteredProducts);
    }
  }, [aProduct, allProduct]);

  const handleSubmit = (e) => {
    e.preventDefault();
    const data = { star: count, prodId: id, comment: comment };
    dispatch(ratingProduct(data)).then(() => {
      dispatch(getAProduct(id));
      setComment("");
      setCount(1);
    });
  };

  const handleAddToCart = () => {
    if (quantity > packageQuantity) {
      setWarningMessage(`Sản phẩm tồn kho tối đa là ${packageQuantity}`);
      return;
    }
    if (user !== null) {
      dispatch(
        cart({ productId: id, quantity: quantity, price: aProduct?.price })
      );
      setWarningMessage(""); // Clear the warning message on successful add to cart
    } else {
      setWarningMessage("Vui lòng đăng nhập");
    }
  };

  const handleQuantityChange = (e) => {
    const newQuantity = Number(e.target.value);
    if (newQuantity <= packageQuantity) {
      setQuantity(newQuantity);
      setWarningMessage(""); // Clear the warning message if input is valid
    } else {
      setWarningMessage(`Số lượng tối đa là: ${packageQuantity}`);
    }
  };

  const handleBlur = () => {
    // Loại bỏ số 0 đứng đầu nếu có
    if (quantity < 1) {
      setQuantity(1); // Đảm bảo số lượng tối thiểu là 1
    }
  };

  const incrementQuantity = () => {
    if (quantity < packageQuantity) {
      setQuantity((prevQuantity) => prevQuantity + 1);
      setWarningMessage(""); // Clear the warning message if input is valid
    } else {
      setWarningMessage(`Số lượng tối đa là: ${packageQuantity}`);
    }
  };

  const decrementQuantity = () => {
    setQuantity((prevQuantity) => Math.max(1, prevQuantity - 1));
    setWarningMessage(""); // Clear the warning message if input is valid
  };
  return (
    <>
      <Breadcrumd title={"Product"} />
      <div className="container py-3">
        <div className="row">
          {/* Product Images */}
          <div className="col-6 d-flex gap-20">
            <div className="" style={{ width: "76px" }}>
              {aProduct &&
                aProduct?.images.map((e, index) => (
                  <img
                    className="mb-2 thumbnail"
                    width="76px"
                    height="76px"
                    src={e?.url}
                    key={index}
                    alt=""
                    onClick={() => setMainImageIndex(index)}
                    style={{
                      cursor: "pointer",
                      border:
                        mainImageIndex === index ? "2px solid #007bff" : "none",
                    }}
                  />
                ))}
            </div>
            <div
              className="position-relative images-product"
              style={{ margin: "0 auto" }}
            >
              <img
                className="bg"
                src="https://cdn0.fahasa.com/media/wysiwyg/hieu_kd/2023-08-frame/frame-1.png"
                alt=""
              />
              <img width="100%" height="370px" src={mainImage} alt="" />
            </div>
          </div>

          {/* Product Details */}
          <div className="col-6">
            <div className="">
              <h5>{aProduct?.title}</h5>
            </div>
            <div className="">
              <ProductDescription
                description={aProduct && aProduct?.descriptionShort}
              />
            </div>
            <div className="d-flex align-items-center gap-10 py-3">
              {aProduct?.priceSale && aProduct?.price ? (
                <>
                  <h1 className="price">
                    {new Intl.NumberFormat("vi-VN", {
                      style: "currency",
                      currency: "VND",
                    }).format(aProduct.priceSale)}
                  </h1>
                  <h6 className="price-sale">
                    {new Intl.NumberFormat("vi-VN", {
                      style: "currency",
                      currency: "VND",
                    }).format(aProduct.price)}
                  </h6>
                  <p className="salee mb-0">
                    -
                    {Math.round(
                      ((aProduct.price - aProduct.priceSale) / aProduct.price) *
                        100
                    )}
                    %
                  </p>
                </>
              ) : (
                <h1 className="price">
                  {aProduct?.price
                    ? new Intl.NumberFormat("vi-VN", {
                        style: "currency",
                        currency: "VND",
                      }).format(aProduct.price)
                    : "Giá không có sẵn"}
                </h1>
              )}
            </div>
            <div className="">
              <p>
                Thời gian giao hàng: <strong>7-10 ngày</strong>
              </p>
              <p>
                Chính sách đổi trả:{" "}
                <strong>Đổi trả sản phẩm trong 30 ngày</strong>
              </p>
              <p>
                Số lượng tồn kho: <strong>{packageQuantity}</strong>
              </p>
            </div>
            <div className="quantity-selector my-4">
              <button className="button" onClick={decrementQuantity}>
                -
              </button>
              <input
                type="number"
                className="form-control d-inline"
                value={quantity}
                onChange={handleQuantityChange}
                style={{ width: "60px", textAlign: "center" }}
                onBlur={handleBlur}
                min="1"
              />
              <button className="button" onClick={incrementQuantity}>
                +
              </button>
              {warningMessage && (
                <p style={{ color: "red", marginTop: "5px" }}>
                  {warningMessage}
                </p>
              )}
            </div>
            {packageQuantity > 0 ? (
              <button className="button-rq" onClick={() => handleAddToCart()}>
                Thêm vào giỏ hàng
              </button>
            ) : (
              <button className="button-dis disabled">Hết hàng</button>
            )}
          </div>
        </div>

        {/* Product Information and Reviews */}
        <div className="row" style={{ marginTop: "100px" }}>
          <div className="infoProduct mb-5">
            <h5>THÔNG TIN MIÊU TẢ</h5>
            <div className="">
              <ProductDescription description={aProduct?.description} />
            </div>
          </div>
          <div className="infoProduct">
            <h5>ĐÁNH GIÁ SẢN PHẨM</h5>
            <div>
              <ProductReviews
                reviews={aProduct?.ratings || []}
                user={aProduct}
              />
            </div>
            <div className="">
              <div className="review-form py-4">
                <form
                  action=""
                  className="d-flex flex-column gap-20"
                  onSubmit={handleSubmit}
                >
                  <div className="m-2">
                    <textarea
                      placeholder="Comments"
                      name=""
                      id=""
                      className="w-100 form-control"
                      cols="30"
                      rows="4"
                      value={comment}
                      onChange={(e) => setComment(e.target.value)}
                    ></textarea>
                  </div>
                  <div className="d-flex justify-content-end mt-3">
                    {user !== null ? (
                      <button className="button-rq" type="submit">
                        Gửi
                      </button>
                    ) : (
                      <Link
                        className="text-primary"
                        style={{ fontWeight: "600" }}
                        to="/login"
                      >
                        Đăng nhập để bình luận
                      </Link>
                    )}
                  </div>
                </form>
              </div>
            </div>
          </div>
        </div>
        {/* Related Products */}
        <div className="row" style={{ marginTop: "80px" }}>
          <div className="col-12">
            <h5 className="mb-4">SẢN PHẨM KHÁC</h5>
          </div>
          {brandProduct.length > 0 ? (
            brandProduct.map((prod) => (
              <div key={prod._id} className="col-3">
                 <Product item={prod} col={5} />
              </div>
            ))
          ) : (
            <p className="text-muted">Không có sản phẩm.</p>
          )}
        </div>
      </div>
    </>
  );
}
