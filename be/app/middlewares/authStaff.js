const jwt = require("jsonwebtoken");
const SECRET_KEY = "secret_key";

module.exports = (req, res, next) => {
    const token = req.headers["authorization"]?.split(" ")[1];
    if (!token) return res.status(401).json({ message: "Thiếu token" });

    try {
        const decoded = jwt.verify(token, SECRET_KEY);
        req.user = decoded; // { id, Email, Quyen, type }

        // Chỉ cho phép nhân viên hoặc admin
        if (decoded.type !== "employee") {
            return res.status(403).json({ message: "Không phải tài khoản nhân viên" });
        }

        if (decoded.Quyen === "admin" || decoded.Quyen === "nhanvien") {
            next();
        } else {
            return res.status(403).json({ message: "Không có quyền truy cập" });
        }
    } catch (error) {
        return res.status(403).json({ message: "Token không hợp lệ" });
    }
};
