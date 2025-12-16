const multer = require("multer");
const path = require("path");
const fs = require("fs");

// tạo thư mục uploads nếu chưa có
const uploadDir = path.join(__dirname, "../uploads");
if (!fs.existsSync(uploadDir)) fs.mkdirSync(uploadDir);

// storage ghi file vào thư mục uploads
const storage = multer.diskStorage({
  destination: (req, file, cb) => cb(null, uploadDir),
  filename: (req, file, cb) => {
    const ext = path.extname(file.originalname);
    const unique = Date.now() + "-" + Math.round(Math.random() * 1e9);
    cb(null, file.fieldname + "-" + unique + ext);
  },
});

// khởi tạo multer có thể chọn chế độ
const upload = multer({
  storage,
  limits: { fileSize: 5 * 1024 * 1024 }, // 5MB
});

// export nhiều chế độ
module.exports = {
  none: upload.none(),                // chỉ nhận form data
  single: (field) => upload.single(field),  // 1 file
  array: (field, max = 10) => upload.array(field, max), // nhiều file cùng field
  fields: (fields) => upload.fields(fields), // nhiều field khác nhau
};
