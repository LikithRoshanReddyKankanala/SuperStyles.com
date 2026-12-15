import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useSearchParams } from "react-router-dom";
import { Input } from "../ui/input";
import { toast } from "sonner";
import { addToCart, fetchCartItems } from "@/store/shop/cart-slice";
import axios from "axios";

function PackageSearch() {
  const [keyword, setKeyword] = useState("");
  const [searchResults, setSearchResults] = useState([]);
  const [searchParams, setSearchParams] = useSearchParams();
  const { user } = useSelector((state) => state.auth);
  const dispatch = useDispatch();

  useEffect(() => {
    if (keyword && keyword.trim().length > 2) {
      const timer = setTimeout(() => {
        handleSearch();
      }, 1000);

      return () => clearTimeout(timer);
    } else {
      setSearchResults([]);
    }
  }, [keyword]);

  async function handleSearch() {
    try {
      const response = await axios.get(
        `http://localhost:5000/api/shop/search/${keyword}`
      );
      if (response?.data?.success) {
        setSearchResults(response?.data?.data);
      }
    } catch (error) {
      console.error(error);
      toast.error("Failed to fetch search results");
    }
  }

  function handleAddToCart(getCurrentProductId) {
    if (!user) {
      toast.error("Please login to add items to cart");
      return;
    }
    dispatch(
      addToCart({
        userId: user?.id,
        productId: getCurrentProductId,
        quantity: 1,
      })
    ).then((data) => {
      if (data?.payload?.success) {
        dispatch(fetchCartItems(user?.id));
        toast.success("Product added to cart");
      }
    });
  }

  return (
    <div className="container mx-auto md:px-6 px-4 py-8">
      <div className="flex justify-center mb-8">
        <div className="w-full flex items-center">
          <Input
            value={keyword}
            name="keyword"
            onChange={(event) => setKeyword(event.target.value)}
            className="py-6"
            placeholder="Search for your favorite products..."
          />
        </div>
      </div>
      {!searchResults.length && keyword.trim().length > 2 ? (
        <h1 className="text-5xl font-extrabold text-center mt-10">No results found!</h1>
      ) : null}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-5">
        {searchResults.map((item) => (
          <div key={item?._id} className="border p-4 rounded-lg flex flex-col justify-between">
            <div>
              <img src={item?.image} alt={item?.title} className="w-full h-[200px] object-cover mb-4 rounded" />
              <h2 className="text-xl font-bold mb-2">{item?.title}</h2>
              <p className="text-gray-600 mb-4">${item?.price}</p>
            </div>
            <button
              onClick={() => handleAddToCart(item?._id)}
              className="w-full bg-black text-white py-2 rounded hover:bg-gray-800 transition"
            >
              Add To Cart
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}

export default PackageSearch;
