export function formatCurrency(value) {
    if (!value && value !== 0) return "0 ₫";
    return Number(value)
        .toLocaleString("vi-VN", {
            style: "currency",
            currency: "VND",
            minimumFractionDigits: 0,
        })
        .replace("₫", "₫"); // giữ đúng ký hiệu VNĐ
}