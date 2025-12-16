const productRoute = require("./products.routes.js");
const categoryRoute = require("./categories.routes.js");
const colorRoute = require("./colors.routes.js");
const sizes = require("./sizes.routes.js");
const authRoute = require("./auth.routes.js");
const cartRoute = require("./cart.routes.js");
const orderRoute = require("./order.routes.js");
const wishlistRoute = require("./wishlist.routes.js");
const addressRoute = require("./address.routes.js");
const reviewRoute = require("./reviews.routes.js");
const chatRoute = require("./chat.routes.js");

const adminAuthRoute = require("./admin/auth.routes.js");
const adminCategoryRoute = require("./admin/categories.routes.js");
const adminProductRoute = require("./admin/products.routes.js");
const adminColorRoute = require("./admin/colors.routes.js");
const adminSizeRoute = require("./admin/sizes.routes.js");
const adminProductVariantRoute = require("./admin/product-variants.routes.js");
const adminReviewRoute = require("./admin/reviews.routes.js");
const adminCustomerRoute = require("./admin/customers.routes.js");
const adminImageRoute = require("./admin/images.routes.js");
const adminPromotionRoute = require("./admin/promotions.routes.js");
const adminPromotionDetailRoute = require("./admin/promotion-details.routes.js");
const adminOrderRoute = require("./admin/orders.routes.js");
const adminDashboardRoute = require("./admin/dashboard.route.js");
function route(app){
    app.use("/products", productRoute);
    app.use("/categories", categoryRoute);
    app.use("/colors", colorRoute);
    app.use("/sizes", sizes);
    app.use("/carts", cartRoute);
    app.use("/orders", orderRoute);
    app.use("/wishlist", wishlistRoute);
    app.use("/address", addressRoute);
    app.use("/reviews", reviewRoute);
    app.use("/chats", chatRoute);
    app.use("/auth", authRoute);
    app.use("/admin/auth", adminAuthRoute);
    app.use("/admin/categories", adminCategoryRoute);
    app.use("/admin/products", adminProductRoute);
    app.use("/admin/colors", adminColorRoute);
    app.use("/admin/sizes", adminSizeRoute);
    app.use("/admin/product-variants", adminProductVariantRoute);
    app.use("/admin/reviews", adminReviewRoute);
    app.use("/admin/customers", adminCustomerRoute);
    app.use("/admin/images", adminImageRoute);
    app.use("/admin/promotions", adminPromotionRoute);
    app.use("/admin/promotion-details", adminPromotionDetailRoute);
    app.use("/admin/orders", adminOrderRoute);
    app.use("/admin/dashboard", adminDashboardRoute);
}

module.exports = route