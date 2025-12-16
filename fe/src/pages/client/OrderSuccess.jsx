import { useLocation } from "react-router-dom";

export default function OrderSuccess() {
  const query = new URLSearchParams(useLocation().search);

  const resultCode = query.get("resultCode");
  const message = decodeURIComponent(query.get("message") || "");

  const baseStyle = {
    maxWidth: 540,
    margin: "80px auto",
    padding: "40px 32px",
    borderRadius: 12,
    border: "1px solid #e5e5e5",
    background: "#fff",
    textAlign: "center",
  };

  if (!resultCode) {
    return (
      <div style={baseStyle}>
        <h2 style={{ fontSize: 22, marginBottom: 10 }}>Không có dữ liệu thanh toán</h2>
        <p style={{ color: "#666" }}>Không tìm thấy kết quả từ MoMo.</p>
      </div>
    );
  }

  if (resultCode === "0") {
    return (
      <div style={baseStyle}>
        <div
          style={{
            width: 70,
            height: 70,
            borderRadius: "50%",
            background: "#e8f9f0",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            margin: "0 auto 20px",
            fontSize: 32,
            color: "#0f9d58",
          }}
        >
          ✓
        </div>

        <h2 style={{ fontSize: 24, marginBottom: 10 }}>Thanh toán thành công</h2>
        <p style={{ color: "#555" }}>
          MoMo đã xác nhận giao dịch. Đơn hàng sẽ được xử lý ngay.
        </p>
      </div>
    );
  }

  return (
    <div style={baseStyle}>
      <div
        style={{
          width: 70,
          height: 70,
          borderRadius: "50%",
          background: "#fbeaea",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          margin: "0 auto 20px",
          fontSize: 32,
          color: "#d93025",
        }}
      >
        ✕
      </div>

      <h2 style={{ fontSize: 24, marginBottom: 10 }}>Thanh toán thất bại</h2>
      <p style={{ color: "#666", maxWidth: 400, margin: "0 auto" }}>
        {message || "Giao dịch đã bị từ chối."}
      </p>
    </div>
  );
}
