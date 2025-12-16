const { fn, col, literal, Op } = require("sequelize");
const DonHang = require("../../models/DonHang");
const SanPham = require("../../models/SanPham");
const KhachHang = require("../../models/KhachHang");
const DanhMuc = require("../../models/DanhMuc");

class DashboardController {
    // === Tổng hợp Dashboard ===
    async summary(req, res) {
        try {
            const { from, to } = req.query;

            // Nếu có truyền from & to thì dùng khoảng thời gian này
            let rangeFilter = {};
            if (from && to) {
                const fromDate = new Date(from);
                const toDate = new Date(to);

                // Đảm bảo toDate là cuối ngày
                toDate.setHours(23, 59, 59, 999);

                rangeFilter = {
                    NgayDat: {
                        [Op.between]: [fromDate, toDate],
                    },
                };
            }

            const today = new Date();
            const startOfToday = new Date(today.setHours(0, 0, 0, 0));
            const endOfToday = new Date(today.setHours(23, 59, 59, 999));

            const month = new Date().getMonth() + 1;
            const year = new Date().getFullYear();

            // ==== Tổng đơn hàng / doanh thu toàn hệ thống ====
            const totalOrders = await DonHang.count({
                where: rangeFilter,
            });
            const totalRevenue =
                (await DonHang.sum("TongTien", {
                    where: rangeFilter,
                })) || 0;
            const totalProducts = await SanPham.count();
            const totalCustomers = await KhachHang.count();

            // ==== Trong ngày hôm nay ====
            const todayWhere =
                from && to
                    ? rangeFilter
                    : { NgayDat: { [Op.between]: [startOfToday, endOfToday] } };

            const todayOrders = await DonHang.count({
                where: todayWhere,
            });
            const todayRevenue =
                (await DonHang.sum("TongTien", {
                    where: todayWhere,
                })) || 0;

            // ==== Trong tháng hiện tại ====
            const monthWhere =
                from && to
                    ? rangeFilter
                    : literal(`MONTH(NgayDat) = ${month} AND YEAR(NgayDat) = ${year}`);

            const monthOrders = await DonHang.count({
                where: monthWhere,
            });
            const monthRevenue =
                (await DonHang.sum("TongTien", {
                    where: monthWhere,
                })) || 0;

            // ==== Doanh thu theo tháng ====
            const salesByMonth = await DonHang.findAll({
                attributes: [
                    [fn("MONTH", col("NgayDat")), "month"],
                    [fn("SUM", col("TongTien")), "revenue"],
                    [fn("COUNT", col("MaDH")), "orders"],
                ],
                where: rangeFilter,
                group: [literal("MONTH(NgayDat)")],
                order: [[literal("MONTH(NgayDat)"), "ASC"]],
                raw: true,
            });

            // ==== Phân bố sản phẩm theo danh mục ====
            const categoryDistribution = await SanPham.findAll({
                include: [{ model: DanhMuc, as: "DanhMuc", attributes: [] }],
                attributes: [
                    [col("DanhMuc.TenDM"), "name"],
                    [fn("COUNT", col("SanPham.MaSP")), "value"],
                ],
                group: ["DanhMuc.TenDM"],
                raw: true,
            });

            res.status(200).json({
                summary: {
                    totalOrders,
                    totalRevenue,
                    totalProducts,
                    totalCustomers,
                    todayOrders,
                    todayRevenue,
                    monthOrders,
                    monthRevenue,
                },
                salesByMonth,
                categoryDistribution,
            });
        } catch (error) {
            console.error("Lỗi thống kê dashboard:", error);
            res.status(500).json({ message: "Lỗi máy chủ" });
        }
    }

    // === Chi tiết theo tháng: doanh thu và đơn hàng từng ngày ===
    async detailByMonth(req, res) {
        try {
            const month = parseInt(req.params.month);
            const year = new Date().getFullYear();

            const details = await DonHang.findAll({
                attributes: [
                    [fn("DAY", col("NgayDat")), "day"],
                    [fn("SUM", col("TongTien")), "revenue"],
                    [fn("COUNT", col("MaDH")), "orders"],
                ],
                where: literal(`MONTH(NgayDat) = ${month} AND YEAR(NgayDat) = ${year}`),
                group: [literal("DAY(NgayDat)")],
                order: [[literal("DAY(NgayDat)"), "ASC"]],
                raw: true,
            });

            res.status(200).json(details);
        } catch (error) {
            console.error("Lỗi thống kê chi tiết tháng:", error);
            res.status(500).json({ message: "Lỗi máy chủ" });
        }
    }
}

module.exports = new DashboardController();
