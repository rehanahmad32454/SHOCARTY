import "./App.css";
import { useEffect, useState } from "react";
import { Route, Routes } from "react-router-dom";
import { Navbar } from "./components/common/Navbar";
import { Login } from "./pages/Login";
import { Signup } from "./pages/Signup";
import { VerifyEmail } from "./pages/VerifyEmail";
import { ForgetPassword } from "./pages/ForgetPassword";
import { UpdatePassword } from "./pages/UpdatePassword";
import { OpenRoute } from "../src/components/core/Auth/OpenRoute";
import { PrivateRoute } from "./components/core/Auth/PrivateRoute";
import { Dashboard } from "./pages/Dashboard";
import { Dashboard as AdminDashboard } from "../src/components/core/dashboard/AdminDashboard/Dashboard";
import { AddProduct } from "./components/core/dashboard/AddProduct";
import { Products } from "./components/core/dashboard/Products/Products";
import { EditProduct } from "./components/core/dashboard/EditProduct";
import { Users } from "./components/core/dashboard/Users/Users";
import { Profile } from "./components/core/dashboard/Settings/Profile";
import { MyProfile } from "./components/core/dashboard/MyProfile";
import { initializeCsrf } from "./services/axios";
import { Orders } from "./components/core/dashboard/Orders/Orders";
import { OrderDetails } from "./components/core/dashboard/Orders/OrderDetails";
import { ACCOUNT_TYPE } from "./utils/constants";
import { AddCategory } from "./components/core/dashboard/AddCategory";
import { Categories } from "./components/core/dashboard/Categories/Categories";
import { EditCategory } from "./components/core/dashboard/EditCategory";
import { Cart } from "./components/core/dashboard/Cart/Cart";
import { Checkout } from "./components/core/dashboard/Checkout/Checkout";
import { Home } from "./pages/Home";
import { ProductListing } from "./pages/ProductListing";
import { ProductDetails } from "./pages/ProductDetails";
import { Unauthrized } from "./components/common/Unauthrized";
import { PageNotFound } from "./components/common/PageNotFound";
import { ContactUs } from "./pages/ContactUs";
function App() {
  useEffect(() => {
    initializeCsrf();
  }, []);
  const [showDemoNotice, setShowDemoNotice] = useState(true);
  return (
    <div className="mx-auto w-full min-h-screen bg-violet-50">
      <Navbar />
      {showDemoNotice && (
        <div className="flex items-center justify-between gap-3 border-b border-violet-200 bg-violet-50 px-4 py-2">
          <p className="text-sm text-violet-900">
            This is a demo project. No real orders or deliveries will be made.
          </p>

          <button
            onClick={() => setShowDemoNotice(false)}
            className="cursor-pointer shrink-0 text-lg font-semibold text-violet-700 hover:text-violet-950"
          >
            &times;
          </button>
        </div>
      )}
      <Routes>
        <Route path="/" element={<Home />}></Route>
        <Route path="products" element={<ProductListing />}></Route>
        <Route path="contact" element={<ContactUs />}></Route>
        <Route path="product/:productId" element={<ProductDetails />}></Route>
        <Route
          path="login"
          element={
            <OpenRoute>
              <Login />
            </OpenRoute>
          }
        ></Route>
        <Route
          path="signup"
          element={
            <OpenRoute>
              <Signup />
            </OpenRoute>
          }
        ></Route>
        <Route
          path="verify-email"
          element={
            <OpenRoute>
              <VerifyEmail />
            </OpenRoute>
          }
        ></Route>
        <Route
          path="forget-password"
          element={
            <OpenRoute>
              <ForgetPassword />
            </OpenRoute>
          }
        ></Route>
        <Route
          path="update-password/:token?"
          element={
            <OpenRoute>
              <UpdatePassword />
            </OpenRoute>
          }
        ></Route>
        <Route
          path="orders"
          element={
            <PrivateRoute roles={[ACCOUNT_TYPE.ADMIN, ACCOUNT_TYPE.CUSTOMER]}>
              <Orders />
            </PrivateRoute>
          }
        ></Route>
        <Route
          path="order/:orderId"
          element={
            <PrivateRoute roles={[ACCOUNT_TYPE.ADMIN, ACCOUNT_TYPE.CUSTOMER]}>
              <OrderDetails />
            </PrivateRoute>
          }
        ></Route>
        <Route
          path="cart"
          element={
            <PrivateRoute roles={[ACCOUNT_TYPE.CUSTOMER]}>
              <Cart />
            </PrivateRoute>
          }
        ></Route>
        <Route
          path="checkout"
          element={
            <PrivateRoute roles={[ACCOUNT_TYPE.CUSTOMER]}>
              <Checkout />
            </PrivateRoute>
          }
        ></Route>
        <Route
          element={
            <PrivateRoute>
              <Dashboard />
            </PrivateRoute>
          }
        >
          <Route
            path="dashboard/overview"
            element={
              <PrivateRoute roles={[ACCOUNT_TYPE.ADMIN]}>
                <AdminDashboard />
              </PrivateRoute>
            }
          ></Route>
          <Route
            path="dashboard/myprofile"
            element={
              <PrivateRoute roles={[ACCOUNT_TYPE.ADMIN, ACCOUNT_TYPE.CUSTOMER]}>
                <MyProfile />
              </PrivateRoute>
            }
          ></Route>
          <Route
            path="dashboard/addproduct"
            element={
              <PrivateRoute roles={[ACCOUNT_TYPE.ADMIN]}>
                <AddProduct />
              </PrivateRoute>
            }
          ></Route>
          <Route
            path="dashboard/products"
            element={
              <PrivateRoute roles={[ACCOUNT_TYPE.ADMIN]}>
                <Products />
              </PrivateRoute>
            }
          ></Route>
          <Route
            path="dashboard/editproduct/:productId"
            element={
              <PrivateRoute roles={[ACCOUNT_TYPE.ADMIN]}>
                <EditProduct />
              </PrivateRoute>
            }
          ></Route>
          <Route
            path="dashboard/addcategory"
            element={
              <PrivateRoute roles={[ACCOUNT_TYPE.ADMIN]}>
                <AddCategory />
              </PrivateRoute>
            }
          ></Route>
          <Route
            path="dashboard/categories"
            element={
              <PrivateRoute roles={[ACCOUNT_TYPE.ADMIN]}>
                <Categories />
              </PrivateRoute>
            }
          ></Route>
          <Route
            path="dashboard/editcategory/:categoryId"
            element={
              <PrivateRoute roles={[ACCOUNT_TYPE.ADMIN]}>
                <EditCategory />
              </PrivateRoute>
            }
          ></Route>
          <Route
            path="dashboard/users"
            element={
              <PrivateRoute roles={[ACCOUNT_TYPE.ADMIN]}>
                <Users />
              </PrivateRoute>
            }
          ></Route>
          <Route
            path="dashboard/setting"
            element={
              <PrivateRoute roles={[ACCOUNT_TYPE.ADMIN, ACCOUNT_TYPE.CUSTOMER]}>
                <Profile />
              </PrivateRoute>
            }
          ></Route>
        </Route>
        <Route path="/unauthorized" element={<Unauthrized />} />
        <Route path="*" element={<PageNotFound />} />
      </Routes>
    </div>
  );
}

export default App;
