import React, { useEffect, useState } from "react";
import { banner } from "../assets/Images/banner";
import { Link } from "react-router-dom";
import { MdSecurity } from "react-icons/md";
import { FaArrowRight, FaMoneyBill, FaTruck } from "react-icons/fa";
import { getHomePageData } from "../services/operations/productApi";
import { Footer } from "../components/common/Footer";
import { HomeCategoriesSkeleton } from "../components/common/skeletons/HomeCategoriesSkeleton";
import { HomeFeaturedProductsSkeleton } from "../components/common/skeletons/HomeFeaturedProductsSkeleton";
export const Home = () => {
  const [homePageData, setHomePageData] = useState(null);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    async function fetchHomePageData() {
      try {
        setLoading(true);
        const res = await getHomePageData();
        setHomePageData(res?.data?.data);
      } catch (error) {
      } finally {
        setLoading(false);
      }
    }
    fetchHomePageData();
  }, []);

  return (
    <div className="w-full">
      <div className="max-w-7xl mx-auto flex flex-col gap-y-10 p-4">
        <div
          className="rounded-xl h-64 w-full bg-cover bg-center"
          style={{ backgroundImage: `url(${banner})` }}
        >
          <div className="flex h-full sm:pl-16 pl-8 gap-y-4 flex-col rounded-xl justify-center text-white bg-black/20">
            <div className="sm:text-lg text-base text-violet-900 border border-violet-700 font-bold w-fit px-2 py-1 rounded-full bg-violet-300">
              Welcome to Shocarty
            </div>
            <div className="font-bold leading-tight lg:text-5xl md:text-4xl sm:text-3xl min-[300px]:text-2xl text-xl">
              <div>Shop your favorite</div>
              <div>Products at great prices</div>
            </div>
            <Link
              className="w-fit px-4 py-2 font-bold bg-violet-600 hover:bg-violet-700 rounded-4xl transition-colors duration-200"
              to={"/products"}
            >
              Shop Now
            </Link>
          </div>
        </div>
        <div className="w-full flex flex-col gap-y-10">
          {loading ? (
            <HomeCategoriesSkeleton />
          ) : homePageData && homePageData?.categories?.length > 0 ? (
            <div className="flex flex-col gap-y-4">
              <div className="sm:text-2xl text-xl font-bold text-gray-900">
                Shop by Category
              </div>
              <div className="grid rounded-xl gap-4 lg:grid-cols-6 md:grid-cols-3 min-[300px]:grid-cols-2 grid-cols-1 place-items-center border-gray-100">
                {homePageData?.categories.map((cat) => (
                  <Link
                    className="w-full flex flex-col"
                    key={cat?._id}
                    to={`/products?categoryId=${cat?._id}`}
                  >
                    <div className="flex flex-col">
                      <div className="w-full p-2 h-40 bg-white flex shrink-0 justify-center items-center rounded-lg border border-gray-100">
                        <img
                          loading="lazy"
                          className="max-h-full max-w-full cursor-pointer rounded-lg transition duration-300 hover:scale-105"
                          src={cat?.categoryImage}
                          alt={cat?.categoryName}
                        />
                      </div>
                      <div className="text-base text-center font-semibold text-gray-900 mt-2">
                        {cat?.categoryName}
                      </div>
                    </div>
                  </Link>
                ))}
              </div>
            </div>
          ) : (
            <div className="font-bold text-2xl text-center">
              No Categories found
            </div>
          )}
          {loading ? (
            <HomeFeaturedProductsSkeleton />
          ) : homePageData && homePageData?.featuredProducts?.length > 0 ? (
            <div className="flex flex-col gap-y-4 text-gray-900">
              <div className="flex justify-between">
                <div className="sm:text-2xl text-xl font-bold">
                  Featured Products
                </div>
                <Link
                  className="flex gap-1 items-center text-violet-800 hover:underline"
                  to={"/products"}
                >
                  <span>View All</span>
                  <FaArrowRight />
                </Link>
              </div>
              <div className="grid lg:grid-cols-4 md:grid-cols-3 min-[500px]:grid-cols-2 grid-cols-1 gap-4">
                {homePageData?.featuredProducts.map((product) => (
                  <div key={product?._id}>
                    <div className="flex flex-col">
                      <Link
                        to={`product/${product?._id}`}
                        className="w-full p-2 h-52 border border-gray-100 bg-white flex shrink-0 justify-center items-center rounded-xl"
                      >
                        <img
                          loading="lazy"
                          className="max-h-full max-w-full cursor-pointer rounded-lg transition duration-300 hover:scale-105"
                          src={product?.productThumbnail}
                          alt={product?.productName}
                        />
                      </Link>
                      <div className="text-base font-semibold text-gray-900 mt-2 truncate">
                        {product?.productName}
                      </div>
                      <div className="text-sm text-gray-500 truncate">
                        {product?.productDescription}
                      </div>
                      <div className="flex items-center font-bold text-lg">
                        &#8377;
                        {Number(product?.productPrice || 0).toLocaleString(
                          "en-IN",
                        )}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ) : (
            <div className="font-bold text-2xl text-center">
              Products not found
            </div>
          )}
        </div>
        <div className="w-full flex flex-wrap rounded-lg p-1 gap-2 sm:flex-row flex-col bg-violet-100">
          <div className="p-2 sm:border-r-2 border-r-0 border-b-2 sm:border-b-0 border-gray-500 md:flex-row flex-col flex-1 flex gap-2 items-center justify-center">
            <MdSecurity className="text-violet-600" size={24} />
            <div className="text-sm font-semibold text-violet-900">
              Secure Checkout
            </div>
          </div>
          <div className="p-2 sm:border-r-2 border-r-0 border-b-2 sm:border-b-0 border-gray-500 md:flex-row flex-col flex-1 flex gap-2 items-center justify-center">
            <FaMoneyBill className="text-emerald-600" size={24} />
            <div className="text-sm text-center font-semibold text-violet-900">
              Flexible Payment Options
            </div>
          </div>
          <div className="p-2 flex-1 flex gap-2 md:flex-row flex-col items-center justify-center">
            <FaTruck className="text-violet-900" size={24} />
            <div className="text-sm font-semibold text-violet-900">
              Track Your Orders
            </div>
          </div>
        </div>
        <Footer />
      </div>
    </div>
  );
};
