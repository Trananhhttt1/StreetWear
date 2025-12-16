const DanhMuc = require("../models/DanhMuc.js");

class categoriesController {
  // [GET] /categories/all
  async allCategories(req, res) {
    try {
      const categories = await DanhMuc.findAll();
      return res.status(200).json({ categories });
    } catch (error) {
      console.error("Lỗi lấy danh mục:", error);
      return res.status(500).json({ message: "Lỗi máy chủ" });
    }
  }
}

module.exports = new categoriesController();
