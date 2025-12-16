const { Op } = require("sequelize");
const DonHang = require("../models/DonHang.js");
const ChiTietDonHang = require("../models/ChiTietDonHang.js");
const GioHang = require("../models/GioHang.js");
const GioHangChiTiet = require("../models/GioHangChiTiet.js");
const SanPhamSizeMau = require("../models/SanPhamSizeMau.js");
const SanPham = require("../models/SanPham.js");
const Mau = require("../models/Mau.js");
const KichCo = require("../models/KichCo.js");
const Anh = require("../models/Anh.js");

const crypto = require("crypto");
const https = require("https");

// ===== KHAI BÁO QUAN HỆ =====
DonHang.hasMany(ChiTietDonHang, { foreignKey: "MaDH" });
ChiTietDonHang.belongsTo(DonHang, { foreignKey: "MaDH" });

SanPhamSizeMau.hasMany(ChiTietDonHang, { foreignKey: "MaSSM" });
ChiTietDonHang.belongsTo(SanPhamSizeMau, { foreignKey: "MaSSM" });

SanPham.hasMany(SanPhamSizeMau, { foreignKey: "MaSP" });
SanPhamSizeMau.belongsTo(SanPham, { foreignKey: "MaSP" });

Mau.hasMany(SanPhamSizeMau, { foreignKey: "MaMau" });
SanPhamSizeMau.belongsTo(Mau, { foreignKey: "MaMau" });

KichCo.hasMany(SanPhamSizeMau, { foreignKey: "MaKichCo" });
SanPhamSizeMau.belongsTo(KichCo, { foreignKey: "MaKichCo" });

SanPham.hasMany(Anh, { foreignKey: "MaSP" });
Anh.belongsTo(SanPham, { foreignKey: "MaSP" });


// ===== CONTROLLER =====
class orderController {


    // ===========================================
    // GET /orders/list
    // ===========================================
    async listOrders(req, res) {
        try {
            const MaKH = req.user.MaKH;

            const orders = await DonHang.findAll({
                where: { MaKH },
                order: [["NgayDat", "DESC"], ["MaDH", "DESC"]],
            });

            res.status(200).json({ orders });
        } catch (error) {
            res.status(500).json({ message: "Lỗi máy chủ" });
        }
    }


    // ===========================================
    // GET /orders/:id
    // ===========================================
    async orderDetail(req, res) {
        try {
            const MaKH = req.user.MaKH;
            const { id } = req.params;

            const donHang = await DonHang.findOne({
                where: { MaDH: id, MaKH }
            });

            if (!donHang)
                return res.status(404).json({ message: "Không tìm thấy đơn hàng" });

            const chiTiet = await ChiTietDonHang.findAll({
                where: { MaDH: id },
                include: [
                    {
                        model: SanPhamSizeMau,
                        include: [
                            { model: SanPham, include: [{ model: Anh }] },
                            { model: Mau },
                            { model: KichCo },
                        ],
                    },
                ],
            });

            res.status(200).json({ donHang, chiTiet });

        } catch (error) {
            res.status(500).json({ message: "Lỗi máy chủ" });
        }
    }



    // ===========================================
    // POST /orders/create  (COD + MOMO)
    // ===========================================
    async create(req, res) {
        const t = await DonHang.sequelize.transaction();

        try {
            const MaKH = req.user.MaKH;
            const { HoTen, SoDT, DiaChi, MaPTTT, finalTinhThanh, finalQuanHuyen, finalPhuongXa } = req.body;

            if (!HoTen || !SoDT || !DiaChi)
                return res.status(400).json({ message: "Thiếu thông tin giao hàng" });

            const gioHang = await GioHang.findOne({ where: { MaKH } });
            if (!gioHang)
                return res.status(400).json({ message: "Giỏ hàng rỗng" });

            const items = await GioHangChiTiet.findAll({
                where: { MaGH: gioHang.MaGH },
                include: [{ model: SanPhamSizeMau }]
            });

            if (!items.length)
                return res.status(400).json({ message: "Giỏ hàng rỗng" });


            // Tính tổng
            let tongTien = 0;
            items.forEach(i => tongTien += i.DonGiaMua * i.SoLuongChonMua);
            const phiVanChuyen = 35000;
            if(tongTien < 500000){
                tongTien += phiVanChuyen;
            } else {
                tongTien += 0;
            }

            // Tạo đơn hàng
            const donHang = await DonHang.create({
                MaKH,
                NgayDat: new Date(),
                TrangThai: MaPTTT == 2 ? "Chờ thanh toán" : "Chờ xử lý",
                MaPTTT,
                HoTenNguoiNhan: HoTen,
                SoDTNguoiNhan: SoDT,
                DiaChiNhanHang: `${DiaChi}, ${finalPhuongXa}, ${finalQuanHuyen}, ${finalTinhThanh}`,
                TongTien: tongTien,
            }, { transaction: t });


            // Tạo chi tiết + trừ tồn kho
            for (const item of items) {
                await ChiTietDonHang.create({
                    MaDH: donHang.MaDH,
                    MaSSM: item.MaSSM,
                    SoLuongMua: item.SoLuongChonMua,
                    DonGiaMua: item.DonGiaMua
                }, { transaction: t });

                const spm = await SanPhamSizeMau.findByPk(item.MaSSM);

                if (spm.SoLuongCon < item.SoLuongChonMua)
                    return res.status(400).json({ message: "Không đủ tồn kho" });

                spm.SoLuongCon -= item.SoLuongChonMua;
                await spm.save({ transaction: t });
            }

            // Xóa giỏ
            await GioHangChiTiet.destroy({ where: { MaGH: gioHang.MaGH } });
            await GioHang.destroy({ where: { MaGH: gioHang.MaGH } });

            // ======================================================
            //                    MOMO
            // ======================================================
            if (MaPTTT == 2) {

                const partnerCode = "MOMO";
                const accessKey = "F8BBA842ECF85";
                const secretKey = "K951B6PE1waDMi640xX08PD3vg6EkVlz";

                const amount = tongTien.toString();
                const orderId = partnerCode + new Date().getTime();
                const requestId = orderId;

                const orderInfo = `Thanh toán đơn hàng ${donHang.MaDH}`;
                const redirectUrl = "http://localhost:3000/order-success";
                const ipnUrl = "http://localhost:3001/orders/momo-ipn";

                const requestType = "captureWallet";
                const extraData = "";


                const rawSignature =
                    `accessKey=${accessKey}` +
                    `&amount=${amount}` +
                    `&extraData=${extraData}` +
                    `&ipnUrl=${ipnUrl}` +
                    `&orderId=${orderId}` +
                    `&orderInfo=${orderInfo}` +
                    `&partnerCode=${partnerCode}` +
                    `&redirectUrl=${redirectUrl}` +
                    `&requestId=${requestId}` +
                    `&requestType=${requestType}`;


                const signature = crypto
                    .createHmac("sha256", secretKey)
                    .update(rawSignature)
                    .digest("hex");


                const requestBody = JSON.stringify({
                    partnerCode,
                    accessKey,
                    requestId,
                    amount,
                    orderId,
                    orderInfo,
                    redirectUrl,
                    ipnUrl,
                    extraData,
                    requestType,
                    signature,
                    lang: "vi"
                });


                const options = {
                    hostname: "test-payment.momo.vn",
                    port: 443,
                    path: "/v2/gateway/api/create",
                    method: "POST",
                    headers: {
                        "Content-Type": "application/json",
                        "Content-Length": Buffer.byteLength(requestBody)
                    }
                };


                const momoReq = https.request(options, momoRes => {
                    let data = "";

                    momoRes.on("data", chunk => data += chunk);

                    momoRes.on("end", async () => {
                        const json = JSON.parse(data);

                        await t.commit(); // CHỐT đơn

                        return res.status(200).json({
                            message: "Tạo đơn hàng thành công",
                            payUrl: json.payUrl,
                            donHang
                        });
                    });
                });

                momoReq.on("error", async e => {
                    await t.rollback();
                    return res.status(500).json({ message: "Lỗi MoMo", error: e.message });
                });

                momoReq.write(requestBody);
                momoReq.end();
                return;
            }


            // ======================================================
            //                    COD
            // ======================================================
            await t.commit();

            return res.status(200).json({
                message: "Đặt hàng thành công",
                donHang
            });


        } catch (error) {
            await t.rollback();
            res.status(500).json({ message: "Lỗi máy chủ" });
        }
    }



    // ===========================================
    // POST /orders/momo-ipn
    // ===========================================
    async momoIPN(req, res) {
        try {
            const {
                orderInfo,
                resultCode
            } = req.body;

            const MaDH = orderInfo.replace("Thanh toán đơn hàng ", "");


            if (resultCode === 0) {
                await DonHang.update(
                    { TrangThai: "Đã thanh toán" },
                    { where: { MaDH } }
                );
            } else {
                await DonHang.update(
                    { TrangThai: "Thanh toán thất bại" },
                    { where: { MaDH } }
                );
            }

            return res.status(200).json({ message: "OK" });

        } catch (err) {
            return res.status(500).json({ message: "Lỗi IPN" });
        }
    }
}

module.exports = new orderController();
