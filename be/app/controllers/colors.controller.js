const Mau = require("../models/Mau.js");

class colorsController {
  // [GET] /colors/all
  async allColors(req, res) {
    try {
      const colors = await Mau.findAll();
      return res.status(200).json({ colors });
    } catch (error) {
      console.error("Lỗi lấy màu sắc:", error);
      return res.status(500).json({ message: "Lỗi máy chủ" });
    }
  }
}

module.exports = new colorsController();
