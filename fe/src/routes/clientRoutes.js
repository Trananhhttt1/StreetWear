import Home from "../pages/client/Home";
import Category from "../pages/client/Category";
import ProductDetail from "../pages/client/ProductDetail";
import Search from "../pages/client/Search";
import Auth from "../pages/client/Auth";
import ProductNew from "../pages/client/ProductNew";
import ProductDiscount from "../pages/client/ProductDiscount";
import Cart from "../pages/client/Cart";
import Account from "../pages/client/Account";
import Address from "../pages/client/Address";
import OrderDetail from "../pages/client/OrderDetail";
import WishList from "../pages/client/WishList";
import Checkout from "../pages/client/Checkout";
import OrderSuccess from "../pages/client/OrderSuccess";
import ListOrder from "../pages/client/ListOrder";

const clientRoutes = [
    { path: "/", element: <Home /> },
    { path: "/category/:id", element: <Category /> },
    { path: "/product/:id", element: <ProductDetail /> },
    { path: "/search", element: <Search /> },
    { path: "/auth", element: <Auth /> },
    { path: "/products/new", element: <ProductNew /> },
    { path: "/products/discount", element: <ProductDiscount /> },
    { path: "/cart", element: <Cart /> },
    { path: "/account", element: <Account /> },
    { path: "/list-orders", element: <ListOrder /> },
    { path: "/address", element: <Address /> },
    { path: "/wishlist", element: <WishList /> },
    { path: "/order/:id", element: <OrderDetail /> },
    { path: "/checkout", element: <Checkout /> },
    { path: "/order-success", element: <OrderSuccess /> },

];

export default clientRoutes;
