
import { useEffect, useState } from "react";
import { useDispatch, useSelector} from "react-redux";
import { useNavigate } from "react-router-dom";
import { ChevronLeft, ChevronRight } from "lucide-react";
import {useRef} from "react";
import { addToCart, fetchCartItems } from "../../store/shop/cart-slice";

import bannerOne from "../../assets/banner-1.webp";
import bannerTwo from "../../assets/banner-2.webp";
import bannerThree from "../../assets/banner-3.webp";


// import { fetchAllFilteredProducts } from "@/store/shop/products-slice";
import {fetchAllFilteredProducts, fetchProductDetails} from "../../store/shop/products-slice/index.js";
import ShoppingProductTile from "@/components/Shopping-view/product-tile";

// Product Carousel Component
function ProductCarousel({ title, products, handleGetProductDetails, handleAddToCart, navigate }) {
  const scrollRef = useRef(null);
  const scroll = (direction) => {
  if (scrollRef.current) {
    scrollRef.current.scrollBy({
      left: direction === "left" ? -500 : 500,
      behavior: "smooth",
    });
  }
};
  return (
    <section className="py-10 px-6">
      <div className="flex gap-6 justify-between items-center mb-6">
        <h2 className="text-2xl font-bold mb-4">{title}</h2>

        <button
          onClick={() => navigate('/shop')}
          className="px-4 py-2 rounded-mg bg-black text-white font-semibold hover:bg-gray-800 transition"
        >
          view all
          </button>
      </div>

      <div className="relative ">
        <button
          onClick={() => scroll("left")}
          className="absolute left-2 top-1/2 -translate-y-1/2 z-10
             bg-black text-white w-10 h-10 rounded-full
             flex items-center justify-center
             hover:bg-gray-800 transition"
         >
      <ChevronLeft className="w-5 h-5" />
       </button>

       <div
       ref={scrollRef}
       className="flex gap-6 overflow-x-auto pb-4 scrollbar-hide scroll-smooth"
        >
        {products?.map((product) => (
          <div 
             key={product._id} 
             className="min-w-[260px] max-w-[260px] flex-shrink-0"
             >
          <ShoppingProductTile
            product={product}
            handleAddToCart={handleAddToCart}
            handleGetProductDetails={handleGetProductDetails}
            />
          </div>
        ))}
        </div>

          <button
            onClick={() => scroll("right")}
            className="absolute right-2 top-1/2 -translate-y-1/2 z-10 bg-black text-white w-10 h-10 rounded-full flex items-center justify-center hover:bg-gray-800 transition"
              >
          <ChevronRight className="w-5 h-5" />
          </button>
        
      </div>
    </section>
  );
}


function ShoppingHome() {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const user = useSelector((state) => state.auth.user);
  const slides = [bannerOne, bannerTwo, bannerThree];
  const handleGetProductDetails = (productId) => {
    dispatch(fetchProductDetails(productId));
  };
  const handleAddToCart = (productId, totalStock) => {
    console.log("Adding to cart:", productId, totalStock, user?.id);

    dispatch(
      addToCart({
        userId: user?.id,
        productId,
        quantity: 1,
        totalStock,
      })
    ).then((data) => {
      console.log("ADD TO CART RESPONSE:", data);
      console.log("CART ITEMS FROM RESPONSE:", data?.payload?.data);

      if (data?.payload?.success) {
        dispatch(fetchCartItems(user?.id));
      }
    });
  };

  const { productList } = useSelector(
    (state) => state.shopProducts
  );
  console.log("Home product List", productList);

  const [currentSlide, setCurrentSlide] = useState(0);
  const [categoryProducts, setCategoryProducts] = useState({
    men: [],
    women: [],
    kids: []
  });

  useEffect(() => {
    // console.log("HOME PAGE: fetching products");
    dispatch(
      fetchAllFilteredProducts({
        filterParams: {},
        sortParams: "price-lowtohigh",
      })
    ).then((result) => {
      console.log("Product Fetch Result:",result);
    });
  }, [dispatch]);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length);
    }, 4000);

    return () => clearInterval(interval);
  }, [slides.length]);

  return (
    <div className="flex flex-col min-h-screen bg-white">

      {/* Hero Banner */}
      <div className="relative w-full h-[600px] overflow-hidden">

        <img
          src={slides[currentSlide]}
          alt={`SuperStyles Banner ${currentSlide + 1}`}
          className="w-full h-full object-cover"
        />

        {/* Left Button */}
        <button
          onClick={() =>
            setCurrentSlide(
              (currentSlide - 1 + slides.length) % slides.length
            )
          }
          className="absolute left-5 top-1/2 -translate-y-1/2
                     bg-black/60 text-white w-12 h-12 rounded-full
                     flex items-center justify-center
                     text-2xl hover:bg-black/80 transition"
        >
          ‹
        </button>

        {/* Right Button */}
        <button
          onClick={() =>
            setCurrentSlide((currentSlide + 1) % slides.length)
          }
          className="absolute right-5 top-1/2 -translate-y-1/2
                     bg-black/60 text-white w-12 h-12 rounded-full
                     flex items-center justify-center
                     text-2xl hover:bg-black/80 transition"
        >
          ›
        </button>

        {/* Slide Indicators */}
        <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex gap-2">
          {slides.map((_, index) => (
            <button
              key={index}
              onClick={() => setCurrentSlide(index)}
              className={`h-2 rounded-full transition-all ${
                currentSlide === index
                  ? "w-8 bg-white"
                  : "w-2 bg-white/50"
              }`}
            />
          ))}
        </div>

      </div>

      <ProductCarousel
        title="Featured Products"
        products={productList}
        navigate={navigate}
        handleAddToCart={handleAddToCart}
        handleGetProductDetails={handleGetProductDetails}
      />

      {/* Welcome Section */}
      <section className="py-16 px-6 text-center">
        <h1 className="text-4xl md:text-5xl font-extrabold tracking-tight">
          Welcome to SuperStyles
        </h1>

        <p className="mt-4 text-gray-600 text-lg">
          Discover the latest styles, trends and collections.
        </p>

        <button
          className="mt-8 px-8 py-3 rounded-md
                     bg-black text-white font-semibold
                     hover:bg-gray-800 transition"
        >
          Shop Now
        </button>
      </section>

    </div>
  );
}

export default ShoppingHome;