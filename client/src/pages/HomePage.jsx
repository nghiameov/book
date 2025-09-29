import React, { useEffect } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Autoplay } from "swiper/modules";
import ProductSection from "../components/ProductSection";
import BlogSection from "../components/BlogSection";
import { useDispatch, useSelector } from "react-redux";
import { getAllSlide } from "../features/slide/slideSlice";
import { getAllProduct } from "../features/products/productSlice";
import { getAllBlog } from "../features/blog/blogSlice";

export default function HomePage() {
  const dispatch = useDispatch();

  useEffect(() => {
    dispatch(getAllSlide());
    dispatch(getAllProduct());
    dispatch(getAllBlog());
  }, []);
  const productState = useSelector((state) => state.product?.products);
  const blogState = useSelector((state) => state.blog?.blogs);
  const slideState = useSelector((state) => state.slide?.slides);

  return (
    <>
      <section className="container py-3">
        <div className="row">
          <div className="col-8">
            <div className="w-100">
              <Swiper
                slidesPerView={1}
                spaceBetween={40}
                loop={true}
                autoplay={{
                  delay: 3000,
                  disableOnInteraction: false,
                }}
                navigation={true}
                modules={[Navigation, Autoplay]}
                className="mySwiper"
              >
                {Array.isArray(slideState) &&
                  slideState.map((e, index) => (
                    <SwiperSlide key={index}>
                      <img
                        width="100%"
                        height="316px"
                        src={e?.images[0]?.url}
                        alt=""
                      />
                    </SwiperSlide>
                  ))}
              </Swiper>
            </div>
          </div>
          <div className="col-4">
            <div className="mb-1">
              <img
                style={{ borderRadius: "10px", overflow: "hidden" }}
                width="100%"
                height="156px"
                src="https://cdn0.fahasa.com/media/wysiwyg/Thang-06-2024/Doitac_0624_Sub_392x156.jpg"
                alt=""
              />
            </div>
            <div className="">
              <img
                style={{ borderRadius: "10px", overflow: "hidden" }}
                width="100%"
                height="156px"
                src="https://cdn0.fahasa.com/media/wysiwyg/Thang-06-2024/Doitac_0624_Sub_392x156.jpg"
                alt=""
              />
            </div>
          </div>
        </div>
        <div className="row py-3">
          <div className="col-3">
            <img
              width="100%"
              src="https://cdn0.fahasa.com/media/wysiwyg/Thang-06-2024/Gold_tanviet_smallbanner_t6_310x210.jpg"
              alt=""
            />
          </div>
          <div className="col-3">
            <img
              width="100%"
              src="https://cdn0.fahasa.com/media/wysiwyg/Thang-06-2024/Diamond_0524_Ver2_LeMaySmallBanner_310x210_2.jpg"
              alt=""
            />
          </div>
          <div className="col-3">
            <img
              width="100%"
              src="https://cdn0.fahasa.com/media/wysiwyg/Thang-06-2024/Hotwheels_Smallbanner_T6_310x210.png"
              alt=""
            />
          </div>
          <div className="col-3">
            <img
              width="100%"
              src="https://cdn0.fahasa.com/media/wysiwyg/Thang-06-2024/DiamondDeli_0624_SmallBanner_310x210.png"
              alt=""
            />
          </div>
        </div>
      </section>
      <section className="container py-3">
        <ProductSection products={productState} />
        <BlogSection blogs={blogState} />
      </section>
    </>
  );
}
