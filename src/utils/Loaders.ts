import api from "../api/axios";
import type {
  ProductReviewsResponse,
  ReviewData,
} from "../components/layout/Review";
import { redirect } from "react-router-dom";

export const products = async (
  search?: string,
  cursor?: {
    cursorCreatedAt?: string;
    cursorId: string;
    cursorPrice?: number;
  },
  type?: string,
  category?: string,
  sort?: string,
) => {
  try {
    const response = await api.get("/products", {
      params: {
        limit: 8,
        ...(search ? { search } : {}),
        ...(cursor ?? {}),
        ...(type ? { type } : {}),
        ...(category ? { category } : {}),

        ...(sort
          ? {
              sortType: "price",
              sortOrder: sort === "price-asc" ? 1 : -1,
            }
          : {}),
      },
    });

    if (response.data.success) {
      return {
        success: true,
        products: response.data.products,
        pagination: response.data.pagination,
      };
    }

    return {
      success: false,
      products: [],
      pagination: null,
      message: "Unable to fetch products",
    };
  } catch (error: any) {
    console.error(
      "Get Products Error:",
      error.response?.data?.message || error.message,
    );

    return {
      success: false,
      products: [],
      pagination: null,
      message: error.response?.data?.message || "Unable to fetch products",
    };
  }
};

export const allProductsLoader = async ({
  request,
  params,
}: {
  request: Request;
  params: { categoryId?: string };
}) => {
  const url = new URL(request.url);

  const search = url.searchParams.get("search") || undefined;
  const type = url.searchParams.get("type") || undefined;

  // Read category ID from route first, then query string
  const category =
    params.categoryId || url.searchParams.get("category") || undefined;

  const sort = url.searchParams.get("sort") || undefined;

  const productsData = await products(search, undefined, type, category, sort);

  return {
    products: productsData,
    search: search || "",
    type: type || "",
    category: category || "",
    sort: sort || "",
  };
};

export const homeLoader = async ({ request }: { request: Request }) => {
  const url = new URL(request.url);
  const search = url.searchParams.get("search")?.trim() || "";

  if (search) {
    return {
      products: Promise.resolve(await products(search)),
      categories: [],
      newArrivals: [],
      bestSellers: [],
      todaysDeals: [],
      offers: [],
    };
  }

  const [productsData, categoriesData, newArrivalsData, bestSellersData] =
    await Promise.all([
      products(),
      categories(),
      products(undefined, undefined, "new-arrivals"),
      products(undefined, undefined, "best-sellers"),
    ]);

  const discountedProducts = productsData.products.filter(
    (product: any) =>
      product.discountPrice != null && product.discountPrice < product.price,
  );

  return {
    products: Promise.resolve(productsData),
    categories: Array.isArray(categoriesData) ? categoriesData : [],
    newArrivals: newArrivalsData.products,
    bestSellers: bestSellersData.products,
    todaysDeals: discountedProducts,
    offers: discountedProducts,
    search,
  };
};

// category
const categories = async () => {
  try {
    const response = await api.get("/categories");

    if (response.data.success) {
      return response.data.categories;
    }

    return {
      status: false,
      message: "Unable to fetch categories",
    };
  } catch (error: any) {
    console.error(
      "Get Categories Error:",
      error.response?.data?.message || error.message,
    );

    return {
      status: false,
      message: error.response?.data?.message || "Unable to fetch categories",
    };
  }
};

// product detail loader
export const productDetailsLoader = async ({
  params,
}: {
  params: { id?: string };
}) => {
  const productId = params.id;

  if (!productId) {
    throw new Error("Product ID is missing");
  }

  try {
    // Get the selected product
    const productResponse = await api.get(`/products/${productId}`);

    if (!productResponse.data.success) {
      throw new Error(
        productResponse.data.message || "Unable to fetch product",
      );
    }

    const product = productResponse.data.product;

    // Get related products and reviews from backend
    const [relatedProductsResponse, reviewsResult] = await Promise.all([
      api.get(`/products/${productId}/related`),
      api
        .get<ProductReviewsResponse>(`/reviews/product/${productId}`)
        .catch((error: any) => {
          console.error(
            "Get Product Reviews Error:",
            error.response?.data?.message || error.message,
          );
          return {
            data: {
              success: false,
              count: 0,
              reviews: [],
              averageRating: 0,
            } satisfies ProductReviewsResponse,
          };
        }),
    ]);

    const relatedProducts = relatedProductsResponse.data.success
      ? relatedProductsResponse.data.products
      : [];

    let myReview: ReviewData | null = null;
    if (localStorage.getItem("accessToken")) {
      try {
        const myReviewsResponse = await api.get<{
          success: boolean;
          count: number;
          reviews: Review[];
        }>("/reviews/my");
        myReview =
          myReviewsResponse.data.reviews.find((review) => {
            const reviewProduct = review.product;
            return (
              (typeof reviewProduct === "string"
                ? reviewProduct
                : reviewProduct._id) === productId
            );
          }) ?? null;
      } catch (error: any) {
        console.error(
          "Get My Reviews Error:",
          error.response?.data?.message || error.message,
        );
      }
    }

    return {
      product: Promise.resolve(product),
      relatedProducts: Promise.resolve(relatedProducts),
      reviews: reviewsResult.data.reviews,
      averageRating: reviewsResult.data.averageRating,
      myReview,
    };
  } catch (error: any) {
    console.error(
      "Product Details Error:",
      error.response?.data?.message || error.message,
    );

    throw new Error(
      error.response?.data?.message || "Unable to fetch product details",
    );
  }
};
//category loader
export const categoriesLoader = async () => {
  try {
    const response = await api.get("/categories");

    if (response.data.success) {
      return response.data.categories;
    }

    throw new Error(response.data.message || "Unable to fetch categories");
  } catch (error: any) {
    console.error(
      "Get Categories Error:",
      error.response?.data?.message || error.message,
    );

    throw new Error(
      error.response?.data?.message || "Unable to fetch categories",
    );
  }
};
//wishlist loader
export const wishlistLoader = () => {
  const token = localStorage.getItem("accessToken");

  // Guest user
  if (!token) {
    const guestWishlist: string[] = JSON.parse(
      sessionStorage.getItem("guestWishlist") || "[]",
    );

    const wishlist = Promise.all(
      guestWishlist.map((productId) =>
        api
          .get(`/products/${productId}`)
          .then((response) => {
            if (response.data.success) {
              return {
                product: response.data.product,
              };
            }

            return null;
          })
          .catch((error: any) => {
            console.error(
              "Get Guest Wishlist Product Error:",
              error.response?.data?.message || error.message,
            );

            return null;
          }),
      ),
    ).then((products) => products.filter((item) => item !== null));

    return {
      wishlist,
    };
  }

  // Logged-in user
  const wishlist = api
    .get("/wishlist")
    .then((response) => {
      if (response.data.success) {
        return response.data.wishlist;
      }

      return [];
    })
    .catch((error: any) => {
      console.error(
        "Get Wishlist Error:",
        error.response?.data?.message || error.message,
      );

      return [];
    });

  return {
    wishlist,
  };
};

// GET CART LOADER
export const cartLoader = async () => {
  const token = localStorage.getItem("accessToken");

  if (!token) {
    return redirect("/login");
  }

  try {
    const response = await api.get("/cart");

    console.log("Complete Cart Response:", response.data);
    console.log("Cart Data:", response.data.cart);

    return {
      cart: response.data.cart,
    };
  } catch (error: any) {
    console.error(
      "Get Cart Error:",
      error.response?.data?.message || error.message,
    );

    return {
      cart: [],
    };
  }
};
// =========================
// GET MY PROFILE
// =========================

export const profileLoader = () => {
  return api
    .get("/users/me")
    .then((response) => {
      if (response.data.success) {
        return response.data.user;
      }

      return null;
    })
    .catch((error: any) => {
      console.error(
        "Get Profile Error:",
        error.response?.data?.message || error.message,
      );

      return null;
    });
};
//get profile for edit
// =========================
// GET PROFILE FOR EDIT
// =========================

export const editProfileLoader = () => {
  return api
    .get("/users/me")
    .then((response) => {
      if (response.data.success) {
        return response.data.user;
      }

      return null;
    })
    .catch((error: any) => {
      console.error(
        "Get Edit Profile Error:",
        error.response?.data?.message || error.message,
      );

      return null;
    });
};
// Order Loader
export const orderLoader = async () => {
  try {
    // Fetch cart
    const cartResponse = await api.get("/cart");

    if (!cartResponse.data.success) {
      throw new Error("Unable to fetch cart");
    }

    // Fetch saved addresses
    const addressResponse = await api.get("/addresses");

    if (!addressResponse.data.success) {
      throw new Error("Unable to fetch addresses");
    }

    return {
      cart: cartResponse.data.cart,
      addresses: addressResponse.data.data,
    };
  } catch (error) {
    console.error("Order Loader Error:", error);
    throw error;
  }
};

// Customer orders loader
export const ordersListLoader = async () => {
  try {
    const response = await api.get("/orders");

    if (!response.data.success) {
      throw new Error(response.data.message || "Unable to fetch orders");
    }

    return {
      orders: response.data.orders ?? response.data.data ?? [],
    };
  } catch (error: any) {
    console.error(
      "Orders List Loader Error:",
      error.response?.data?.message || error.message,
    );

    return {
      orders: [],
      error: error.response?.data?.message || "Unable to fetch orders",
    };
  }
};

export const orderTrackingLoader = async ({
  params,
}: {
  params: { orderId?: string };
}) => {
  if (!params.orderId) {
    throw new Error("Order ID is missing");
  }

  try {
    const response = await api.get(`/orders/${params.orderId}`);
    if (!response.data.success) {
      throw new Error(response.data.message || "Unable to fetch order details");
    }
    return {
      order: response.data.order,
      sellerOrders: response.data.sellerOrders ?? [],
    };
  } catch (error: any) {
    console.error(
      "Order Tracking Loader Error:",
      error.response?.data?.message || error.message,
    );
    throw new Error(
      error.response?.data?.message || "Unable to fetch order details",
    );
  }
};
//address lader

// Address Loader
export const addressLoader = async () => {
  try {
    const response = await api.get("/addresses");

    if (!response.data.success) {
      throw new Error("Unable to fetch addresses");
    }

    return {
      addresses: response.data.data,
    };
  } catch (error) {
    console.error("Address Loader Error:", error);
    throw error;
  }
};
//admin dashboard loader
// =========================
// ADMIN DASHBOARD LOADER
// =========================

export const adminDashboardLoader = async () => {
  try {
    const response = await api.get("/global-details/orders");

    return response.data;
  } catch (error: any) {
    console.error("Admin dashboard error:", error);

    throw new Error(
      error.response?.data?.message || "Failed to fetch dashboard details",
    );
  }
};

export const sellerDashboardLoader = async () => {
  try {
    const [ordersResponse, salesResponse] = await Promise.all([
      api.get("/global-details/orders"),
      api.get("/global-details/total-sales"),
    ]);

    return {
      ...ordersResponse.data,
      totalSales: salesResponse.data.totalSales ?? 0,
    };
  } catch (error: any) {
    console.error("Seller dashboard error:", error);

    throw new Error(
      error.response?.data?.message ||
        "Failed to fetch seller dashboard details",
    );
  }
};
// =========================
// DASHBOARD LOADER
// =========================

// =========================
// DASHBOARD LOADER
// =========================

export const dashboardLoader = async () => {
  // 1. Check authentication
  const token = localStorage.getItem("accessToken");
  const storedUser = localStorage.getItem("user");

  if (!token || !storedUser) {
    throw redirect("/login");
  }

  // 2. Parse user data
  let user;

  try {
    user = JSON.parse(storedUser);
  } catch {
    localStorage.removeItem("accessToken");
    localStorage.removeItem("user");

    throw redirect("/login");
  }

  // 3. Get user roles
  const assignedRoles =
    user.rolesWithPermissions || user.roles || user.role || [];

  const roleNames = (
    Array.isArray(assignedRoles) ? assignedRoles : [assignedRoles]
  ).map((role: any) =>
    (typeof role === "string"
      ? role
      : role?.name || role?.slug || ""
    ).toLowerCase(),
  );

  // 4. Select dashboard based on role
  const loaders: Record<string, () => Promise<any>> = {
    admin: adminDashboardLoader,
    seller: sellerDashboardLoader,
  };

  const role = roleNames.find((name) => loaders[name]);

  if (!role) {
    throw redirect("/unauthorized");
  }

  // 5. Fetch dashboard data
  const selectedLoader = loaders[role];

  const data = await selectedLoader();

  return {
    ...data,
    role,
  };
};
