const axios = require("axios");
const SanPham = require("../models/SanPham");
const Mau = require("../models/Mau");
const KichCo = require("../models/KichCo");
const SanPhamSizeMau = require("../models/SanPhamSizeMau");

// [POST] chat
exports.chat = async (req, res) => {
    try {
        const { message } = req.query;

        const products = await SanPham.findAll({
            attributes: ["MaSP", "TenSP", "GiaGoc"],
            include: [
                {
                    model: SanPhamSizeMau,
                    attributes: ["SoLuongCon"],
                    include: [
                        { model: Mau, attributes: ["TenMau"] },
                        { model: KichCo, attributes: ["TenKichCo"] }
                    ]
                }
            ]
        });

        // Chuyển toàn bộ dữ liệu thành text dạng liệt kê
        const text = products
            .map((p) => {
                const variants = p.SanPhamSizeMaus.map(v =>
                    `Size: ${v.KichCo?.TenKichCo}, Màu: ${v.Mau?.TenMau}, SL: ${v.SoLuongCon}`
                ).join("; ");

                return `Sản phẩm: ${p.TenSP}, Giá: ${p.GiaGoc}, Biến thể: ${variants}`;
            })
            .join("\n");


        const userPrompt = `
            [SẢN PHẨM]
            ${text}
            [KHÁCH HỎI]
            ${message}
        `;

        const response = await axios.post(
            "https://openrouter.ai/api/v1/chat/completions",
            {
                model: "openai/gpt-oss-20b:free",
                messages: [
                    {
                        role: "system",
                        content:
                            "Bạn là trợ lý bán hàng của shop quần áo. Chỉ dùng dữ liệu sản phẩm phía dưới. Không bịa. Không tạo sản phẩm mới, trả lời tự nhiên. Đáp gọn và chính xác."
                    },
                    {
                        role: "user",
                        content: userPrompt
                    }
                ]
            },
            {
                headers: {
                    "Content-Type": "application/json",
                    "Authorization": `Bearer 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`,
                    "HTTP-Referer": "yourdomain.com",
                    "X-Title": "Shop Assistant"
                }
            }
        );

        res.json({ answer: response.data.choices[0].message.content });

    } catch (err) {
        res.status(500).json({ message: err.message });
    }
};
