
import { Route, Routes } from "react-router-dom";
import AuthLayout from "./components/auth/layout";
import AuthLogin from "./pages/auth/login";
import AuthRegister from "./pages/auth/register";
import AdminLayout from "./components/Admin-view/layout";
import AdminDashboard from "./pages/Admin-view/dashboard";
import AdminProducts from "./pages/Admin-view/products";
import AdminOrders from "./pages/Admin-view/orders";
import AdminFeatures from "./pages/Admin-view/features";
import ShoppingLayout from "./components/Shopping-view/layout";
import NotFound from "./pages/not-found";
import ShoppingHome from "./pages/Shopping-view/home";
import ShoppingListing from "./pages/Shopping-view/listing";
import ShoppingCheckout from "./pages/Shopping-view/checkout";
import ShoppingAccount from "./pages/Shopping-view/account";
import CheckAuth from "./components/Common/check-auth";
import UnauthPage from "./pages/unauth-page";
import { useDispatch, useSelector } from "react-redux";
import { useEffect } from "react";
import { checkAuth } from "./store/auth-slice";
import { Skeleton } from "@/components/ui/skeleton";
import PaypalReturnPage from "./pages/Shopping-view/paypal-return";
import PaymentSuccessPage from "./pages/shopping-view/payment-success";
import SearchProducts from "./pages/Shopping-view/search";
import { GoogleOAuthProvider } from "@react-oauth/google";
import ProfilePage from "./pages/Shopping-view/Profile-Page";
import WishlistPage from "./pages/Shopping-view/Wishlist";
import Footer from "./components/Shopping-view/Footer";

function App() {
  const { user, isAuthenticated, isLoading } = useSelector(
    (state) => state.auth
  );
  const dispatch = useDispatch();

  useEffect(() => {
    dispatch(checkAuth());
  }, [dispatch]);

  if (isLoading) return <Skeleton className="w-[800px] bg-black h-[600px]" />;

  return (
    <GoogleOAuthProvider clientId="307515511379-e3a0avj35mv6qulh07j2p7g5l09d17t9.apps.googleusercontent.com">
      <div className="flex flex-col overflow-hidden bg-white">
        <Routes>
          <Route
            path="/"
            element={
              <CheckAuth isAuthenticated={isAuthenticated} user={user} />
            }
          />
          <Route
            path="/auth"
            element={
              <CheckAuth isAuthenticated={isAuthenticated} user={user}>
                <AuthLayout />
              </CheckAuth>
            }
          >
            <Route path="login" element={<AuthLogin />} />
            <Route path="register" element={<AuthRegister />} />
          </Route>
          <Route
            path="/admin"
            element={
              <CheckAuth isAuthenticated={isAuthenticated} user={user}>
                <AdminLayout />
              </CheckAuth>
            }
          >
            <Route path="dashboard" element={<AdminDashboard />} />
            <Route path="products" element={<AdminProducts />} />
            <Route path="orders" element={<AdminOrders />} />
            <Route path="features" element={<AdminFeatures />} />
          </Route>
          <Route
            path="/shop"
            element={
              <CheckAuth isAuthenticated={isAuthenticated} user={user}>
                <ShoppingLayout />
              </CheckAuth>
            }
          >
            <Route path="home" element={<ShoppingHome />} />
            <Route path="listing" element={<ShoppingListing />} />
            <Route path="checkout" element={<ShoppingCheckout />} />
            <Route path="account" element={<ShoppingAccount />} />
            <Route path="paypal-return" element={<PaypalReturnPage />} />
            <Route path="payment-success" element={<PaymentSuccessPage />} />
            <Route path="search" element={<SearchProducts />} />
          </Route>
          <Route path="/unauth-page" element={<UnauthPage />} />
          <Route path="*" element={<NotFound />} />
          <Route
            path="/profile"
            element={
              <CheckAuth isAuthenticated={isAuthenticated} user={user}>
                <ProfilePage />
              </CheckAuth>
            }
          />
          <Route path="/Wishlist" 
          element={
              <CheckAuth isAuthenticated={isAuthenticated} user={user}>
                <WishlistPage />
              </CheckAuth> 
            }
            />

        </Routes>
      </div>
      <Footer />

    </GoogleOAuthProvider>
    

  );
}

export default App;
