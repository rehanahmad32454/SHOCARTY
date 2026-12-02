import React, { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { Link, useNavigate, useParams } from "react-router-dom";
import { getProduct } from "../services/operations/productApi";
import { Spinner } from "../components/common/Spinner";
import { resetProductForm } from "../slices/productSlice";
import { FiChevronRight } from "react-icons/fi";
import { setCartLoading } from "../slices/cartSlice";
import { addToCart } from "../services/operations/cartApi";
import useAuth from "../hooks/useAuth";
import { ProductDetailsSkeleton } from "../components/common/skeletons/ProductDetailsSkeleton";
import { Footer } from "../components/common/Footer";

export const ProductDetails = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { user } = useAuth();
  const [selectedImage, setSelectedImage] = useState(null);
  const [allImages, setAllImages] = useState([]);
  const [readMore, setReadMore] = useState(false);
  const { product, productLoading } = useSelector((state) => state.product);
  const { cartLoading } = useSelector((state) => state.cart);

  let description = readMore
    ? product?.productDescription
    : product?.productDescription?.slice(0, 650);
  const { productId } = useParams();

  useEffect(() => {
    if (product) {
      setAllImages([product?.productThumbnail, ...product?.images]);
      setSelectedImage(product?.productThumbnail);
    }
  }, [product]);

  useEffect(() => {
    dispatch(resetProductForm());
  }, [dispatch]);

  useEffect(() => {
    if (productId) {
      dispatch(getProduct(productId));
    }
  }, [productId, dispatch]);

  async function AddtoCart(productId) {
    try {
      if (!user) {
        navigate("/login");
        return;
      }
      dispatch(setCartLoading(true));
      await addToCart(productId);
    } catch (error) {
    } finally {
      dispatch(setCartLoading(false));
    }
  }

  return (
    <div className="w-full p-4">
      <div className="flex-col gap-4 max-w-7xl flex mx-auto">
        {!productLoading ? (
          product ? (
            <div className="w-full flex flex-col gap-y-4">
              <div className="text-sm flex items-center font-bold">
                <button
                  className="cursor-pointer hover:text-violet-400 transition-colors ease-in duration-200"
                  onClick={() => navigate("/")}
                >
                  Home
                </button>
                <FiChevronRight size={16} className="text-gray-400" />
                <button
                  className="cursor-pointer hover:text-violet-400 transition-colors ease-in duration-200"
                  onClick={() => navigate(-1)}
                >
                  Product
                </button>
              </div>
              <div className="flex md:flex-row flex-col gap-8">
                <div className="flex-1 flex flex-col gap-4 h-full">
                  <div className="cursor-pointer group w-full p-2 rounded-lg lg:h-120 sm:h-100 h-80 bg-white min-w-0 md:border border border-gray-200 flex items-center justify-center">
                    <img
                      loading="lazy"
                      className="max-w-full max-h-full transition duration-200 ease-in group-hover:scale-105 p-2 object-contain rounded-lg"
                      src={selectedImage}
                      alt={product?.productName}
                    />
                  </div>
                  <div className="flex gap-2 flex-wrap">
                    {allImages?.map((image) => (
                      <div
                        loading="lazy"
                        className={`${selectedImage.includes(image) ? "outline-2 outline-violet-600" : "outline outline-gray-200"} bg-white cursor-pointer h-20 w-20 rounded-lg flex justify-center items-center`}
                        key={image}
                        onMouseEnter={() => setSelectedImage(image)}
                        onClick={() => setSelectedImage(image)}
                      >
                        <img
                          className="max-w-full max-h-full object-contain rounded-lg"
                          src={image}
                        ></img>
                      </div>
                    ))}
                  </div>
                </div>
                <div className="flex-1 bg-white h-fit p-4 rounded-lg border border-gray-200">
                  <div className="flex flex-col gap-y-4">
                    <div className="flex flex-col gap-y-2">
                      <div className="break-all text-2xl font-bold">
                        {product?.productName}
                      </div>
                      <div className="flex items-center font-bold text-lg">
                        &#8377;
                        {Number(product?.productPrice || 0).toLocaleString(
                          "en-IN",
                        )}
                      </div>
                      <div className="text-gray-400">
                        Incluside of all taxes
                      </div>
                    </div>
                    <div className="h-px border border-gray-200"></div>
                    <div>
                      <div className="font-bold text-lg">
                        Product Description
                      </div>
                      <div className="break-all text-gray-400">
                        {readMore
                          ? description
                          : product?.productDescription?.slice(0, 650)}
                        {product?.productDescription?.length > 900 && (
                          <span
                            className="cursor-pointer text-violet-700 hover:text-violet-800 transition-colors"
                            onClick={() => setReadMore(!readMore)}
                          >
                            {`${readMore ? `show less` : `...read more`}`}
                          </span>
                        )}
                      </div>
                    </div>
                    <button
                      disabled={cartLoading}
                      className="w-full active:scale-95 text-white cursor-pointer px-2 py-1 rounded-lg font-semibold transition duration-200 bg-violet-700 hover:bg-violet-800"
                      onClick={() => {
                        AddtoCart(productId);
                      }}
                    >
                      Add to Cart
                    </button>
                  </div>
                </div>
              </div>
            </div>
          ) : (
            <div className="font-bold text-2xl text-center">
              Product Not Found
            </div>
          )
        ) : (
          <ProductDetailsSkeleton />
        )}
        <Footer />
      </div>
    </div>
  );
};
