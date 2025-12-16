import Dashboard from "../pages/admin/Dashboard";
import Category from "../pages/admin/Category";
import Product from "../pages/admin/Product";
import Color from "../pages/admin/Color";
import Size from "../pages/admin/Size";
import Promotion from "../pages/admin/Promotion";
import Order from "../pages/admin/Order";
import Review from "../pages/admin/Review";
import Customer from "../pages/admin/Customer";
import ProductVariant from "../pages/admin/ProductVariant";
import Image from "../pages/admin/Image";
import PromotionDetail from "../pages/admin/PromotionDetail";
const adminRoutes = [
    { path: "/admin", element: <Dashboard /> },
    { path: "/admin/categories", element: <Category /> },
    { path: "/admin/products", element: <Product /> },
    { path: "/admin/colors", element: <Color /> },
    { path: "/admin/sizes", element: <Size /> },
    { path: "/admin/promotions", element: <Promotion /> },
    { path: "/admin/orders", element: <Order /> },
    { path: "/admin/reviews", element: <Review /> },
    { path: "/admin/customers", element: <Customer /> },
    { path: "/admin/product-variants", element: <ProductVariant /> },
    { path: "/admin/images", element: <Image /> },
    { path: "/admin/promotion-details", element: <PromotionDetail /> },
];

export default adminRoutes;
