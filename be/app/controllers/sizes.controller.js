const KichCo = require("../models/KichCo.js");

class sizesController {
  // [GET] /sizes/all
  async allSizes(req, res) {
    try {
      const sizes = await KichCo.findAll();
      return res.status(200).json({ sizes });
    } catch (error) {
      console.error("Lỗi lấy kích cỡ:", error);
      return res.status(500).json({ message: "Lỗi máy chủ" });
    }
  }
}

module.exports = new sizesController();
