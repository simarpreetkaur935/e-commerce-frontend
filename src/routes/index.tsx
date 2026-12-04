import { createBrowserRouter } from "react-router-dom";
import MainLayout from "../components/layout/MainLayout.tsx";

import Home from "../pages/Home";
import Product from "../pages/Product";
import ProductDetails from "../pages/ProductDetails";
import Categories from "../pages/Categories";
import Wishlist from "../pages/Wishlist";
import Cart from "../pages/Cart";
import Order from "../pages/Order";
import Checkout from "../pages/Checkout";
import OrderSuccess from "../pages/OrderSuccess";
import Orders from "../pages/Orders";
import OrderTracking from "../pages/OrderTracking";

import Profile from "../pages/Profile";
import EditProfile from "../pages/EditProfile";
import ChangePassword from "../pages/ChangePassword.tsx";

import ShippingInformation from "../pages/support/ShippingInformation";
import ReturnsRefunds from "../pages/support/ReturnsRefunds";
import TrackOrder from "../pages/support/TrackOrder";

import AboutUs from "../pages/company/AboutUs";
import OurStory from "../pages/company/OurStory";
import Careers from "../pages/company/Careers";
import ContactUs from "../pages/company/ContactUs";
import PrivacyPolicy from "../pages/company/PrivacyPolicy";

// Admin and Seller components
import AdminLayout from "../components/business/Layout.tsx";
import AdminDashboard from "../pages/business/Dashboard.tsx";

// Loaders
import {
  homeLoader,
  allProductsLoader,
  productDetailsLoader,
  categoriesLoader,
  wishlistLoader,
  cartLoader,
  profileLoader,
  editProfileLoader,
  orderLoader,
  ordersListLoader,
  orderTrackingLoader,
  adminDashboardLoader,
} from "../utils/Loaders";

// Actions
import { createOrderAction, productReviewAction } from "../utils/Actions";

// Authentication routes
import authRoutes from "./auth";

const routes = createBrowserRouter([
  // =========================
  // CUSTOMER ROUTES
  // =========================
  {
    path: "/",
    Component: MainLayout,
    children: [
      {
        index: true,
        Component: Home,
        loader: homeLoader,
      },
      {
        path: "products",
        Component: Product,
        loader: allProductsLoader,
      },
      {
        path: "products/:id",
        Component: ProductDetails,
        loader: productDetailsLoader,
        action: productReviewAction,
      },
      {
        path: "categories",
        Component: Categories,
        loader: categoriesLoader,
      },
      {
        path: "categories/:categoryId",
        Component: Product,
        loader: allProductsLoader,
      },
      {
        path: "wishlist",
        Component: Wishlist,
        loader: wishlistLoader,
      },
      {
        path: "cart",
        Component: Cart,
        loader: cartLoader,
      },
      {
        path: "checkout",
        Component: Checkout,
        loader: cartLoader,
      },
      {
        path: "order-success/:orderId",
        Component: OrderSuccess,
      },
      {
        path: "order",
        Component: Order,
        loader: orderLoader,
        action: createOrderAction,
      },
      {
        path: "orders",
        Component: Orders,
        loader: ordersListLoader,
      },
      {
        path: "orders/:orderId",
        Component: OrderTracking,
        loader: orderTrackingLoader,
      },
      {
        path: "profile",
        Component: Profile,
        loader: profileLoader,
      },
      {
        path: "profile/edit",
        Component: EditProfile,
        loader: editProfileLoader,
      },
      {
        path: "change-password",
        Component: ChangePassword,
      },
      {
        path: "shipping-information",
        Component: ShippingInformation,
      },
      {
        path: "returns-refunds",
        Component: ReturnsRefunds,
      },
      {
        path: "track-order",
        Component: TrackOrder,
      },
      {
        path: "about-us",
        Component: AboutUs,
      },
      {
        path: "our-story",
        Component: OurStory,
      },
      {
        path: "careers",
        Component: Careers,
      },
      {
        path: "contact-us",
        Component: ContactUs,
      },
      {
        path: "privacy-policy",
        Component: PrivacyPolicy,
      },
    ],
  },

  // =========================
  // ADMIN ROUTES
  // =========================
  {
    path: "/:role",
    element: <AdminLayout />,
    children: [
      {
        path: "dashboard",
        element: <AdminDashboard />,
        loader: adminDashboardLoader,
      },
    ],
  },

  // =========================
  // AUTHENTICATION ROUTES
  // =========================
  ...authRoutes,
]);

export default routes;
