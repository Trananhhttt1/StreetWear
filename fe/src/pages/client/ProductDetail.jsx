import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import { productApi } from "../../api/productApi";
import { cartApi } from "../../api/cartApi";
import { wishlistApi } from "../../api/wishlistApi";
import { reviewApi } from "../../api/reviewApi";
import { toast } from "react-toastify";
import "./css/ProductDetail.css";

export default function ProductDetail() {
  const { id } = useParams();

  const [product, setProduct] = useState(null);
  const [sizeMau, setSizeMau] = useState([]);
  const [related, setRelated] = useState([]);
  const [selectedColor, setSelectedColor] = useState("");
  const [selectedSize, setSelectedSize] = useState("");
  const [quantity, setQuantity] = useState(1);
  const [loading, setLoading] = useState(true);
  const [mainImage, setMainImage] = useState("");
  const [liked, setLiked] = useState(false); // wishlist state

  const [review, setReview] = useState({
    SoSao: 5,
    NX_KichThuoc: "",
    NX_ChatLieu: "",
    BinhLuan: ""
  });

  useEffect(() => {
    async function load() {
      try {
        setLoading(true);

        const [resDetail, resRelated] = await Promise.all([
          productApi.getDetail(id),
          productApi.related(id),
        ]);

        setProduct(resDetail.data.product);
        setSizeMau(resDetail.data.sizeMau || []);
        setRelated(resRelated.data || []);

        // set ảnh chính
        if (resDetail.data.product) {
          const p = resDetail.data.product;
          setMainImage(p.Mau || p.Anhs?.[0]?.DuongDanHinhAnh || "no-image.png");
        }

        // ====== CHECK WISHLIST ======
        const token = localStorage.getItem("token");
        if (token) {
          try {
            const wl = await wishlistApi.getAll();
            const exists = wl.data.items?.some((item) => item.MaSP === Number(id));
            setLiked(exists);
          } catch { }
        }
      } catch (e) {
        console.error("Lỗi tải sản phẩm:", e);
      } finally {
        setLoading(false);
      }
    }

    load();
    window.scrollTo(0, 0);
    document.title = `Xem chi tiết sản phẩm`;
  }, [id]);

  // ======== XÁC ĐỊNH DANH MỤC KHÔNG PHẢI ÁO / QUẦN ========
  const categoryName = (product?.DanhMuc?.TenDM || "").toLowerCase();
  const isNonClothingCategory =
    !categoryName.includes("áo") && !categoryName.includes("quần");

  // Tự chọn size đầu tiên (và màu nếu cần) cho các danh mục không phải áo / quần
  useEffect(() => {
    if (!isNonClothingCategory) return;
    if (!sizeMau || sizeMau.length === 0) return;

    const firstAvailable = sizeMau.find((i) => i.SoLuongCon > 0) || sizeMau[0];
    if (!firstAvailable) return;

    // Luôn luôn chọn kích thước đầu tiên trong mảng (và màu tương ứng),
    // không phụ thuộc vào giá trị trước đó
    setSelectedColor(firstAvailable.MaMau);
    setSelectedSize(firstAvailable.KichCo?.TenKichCo || "");

    if (firstAvailable.Mau?.HinhAnh) {
      setMainImage(firstAvailable.Mau.HinhAnh);
    }
  }, [isNonClothingCategory, sizeMau]);

  if (loading)
    return (
      <div className="text-center py-5">
        <h4>Đang tải sản phẩm...</h4>
      </div>
    );

  if (!product)
    return (
      <div className="text-center py-5">
        <h4>Không tìm thấy sản phẩm.</h4>
      </div>
    );

  const avgRating =
    product.DanhGia?.reduce((s, d) => s + d.SoSao, 0) / (product.DanhGia?.length || 1);

  // ======== GIÁ KHUYẾN MÃI (CHI TIẾT) ========
  const promo = product.ChiTietKhuyenMais?.[0]?.KhuyenMai;
  const percent = promo?.PhanTramKM || 0;
  const finalPrice = percent
    ? Math.round(Number(product.GiaGoc) * (1 - percent / 100))
    : Number(product.GiaGoc);

  // ======== ADD TO CART ========
  const handleAddToCart = async () => {
    if (!selectedColor || !selectedSize)
      return toast.warn("Vui lòng chọn màu và kích thước");

    const found = sizeMau.find(i =>
      i.MaMau === selectedColor &&
      i.KichCo.TenKichCo === selectedSize &&
      i.SoLuongCon > 0
    );

    if (!found) return toast.error("Phiên bản này đã hết hàng");

    const token = localStorage.getItem("token");

    // ============================
    // 1) KHÁCH CHƯA LOGIN → LOCAL
    // ============================
    if (!token) {
      const guestCart = JSON.parse(localStorage.getItem("guestCart") || "[]");

      const exist = guestCart.find(i => i.MaSSM === found.MaSSM);

      if (exist) exist.SoLuongChonMua += quantity;
      else {
        guestCart.push({
          MaSSM: found.MaSSM,
          SoLuongChonMua: quantity,
          DonGiaMua: product.GiaGoc,
          SanPhamSizeMau: {
            SanPham: {
              TenSP: product.TenSP,
              Mau: product.Mau || product.Anhs?.[0]?.DuongDanHinhAnh,
              GiaGoc: product.GiaGoc
            },
            Mau: { TenMau: selectedColor, HinhAnh: found.Mau.HinhAnh },
            KichCo: { TenKichCo: selectedSize }
          }
        });
      }

      localStorage.setItem("guestCart", JSON.stringify(guestCart));
      localStorage.setItem("cartCount", guestCart.length);
      window.dispatchEvent(new Event("storage"));

      return toast.success("Đã thêm vào giỏ hàng");
    }

    // ============================
    // 2) ĐÃ LOGIN → API
    // ============================
    try {
      await cartApi.add({
        MaSSM: found.MaSSM,
        SoLuongChonMua: quantity
      });

      const res = await cartApi.getAll();
      localStorage.setItem("cartCount", res.data.items.length);
      window.dispatchEvent(new Event("storage"));

      toast.success("Đã thêm vào giỏ hàng");
    } catch (err) {
      toast.error("Không đủ tồn kho");
    }
  };



  // ======= WISHLIST =======
  const handleToggleWishlist = async () => {
    const token = localStorage.getItem("token");
    if (!token) return toast.error("Bạn cần đăng nhập để sử dụng yêu thích");

    try {
      if (liked) {
        await wishlistApi.remove(product.MaSP);
        setLiked(false);
        toast.info("Đã bỏ thích sản phẩm");
      } else {
        await wishlistApi.add(product.MaSP);
        setLiked(true);
        toast.success("Đã thêm vào yêu thích");
      }
    } catch (err) {
      toast.error("Không thể cập nhật wishlist");
    }
  };

  const handleSubmitReview = async () => {
    const token = localStorage.getItem("token");
    if (!token) return toast.error("Bạn cần đăng nhập để đánh giá");

    try {
      await reviewApi.create({
        MaSP: Number(id),
        ...review
      });

      toast.success("Đã gửi đánh giá");
      window.location.reload();
    } catch (err) {
      const msg =
        err.response?.data?.message ||
        err.response?.data?.error ||
        err.message ||
        "Lỗi không xác định";

      toast.error(msg);

      // RESET FORM KHI LỖI
      setReview({
        SoSao: 5,
        NX_KichThuoc: "",
        NX_ChatLieu: "",
        BinhLuan: ""
      });
    }
  };

  return (
    <main>
      {/* breadcrumb */}
      <div className="breadcrumb-bar">
        <div className="container">
          <nav className="breadcrumb-nav">
            <Link to="/">Trang chủ</Link>
            <span>/</span>
            <Link to={`/category/${product.DanhMuc?.MaDM || ""}`}>
              {product.DanhMuc?.TenDM?.toUpperCase() || "DANH MỤC"}
            </Link>
            <span>/</span>
            <span className="current">{product.TenSP}</span>
          </nav>
        </div>
      </div>

      {/* product detail */}
      <div className="container pb-5">
        <div className="row">
          {/* ảnh */}
          <div className="col-md-6 mb-4">
            <div className="border rounded">
              <img
                src={`http://127.0.0.1:3001/uploads/${mainImage}`}
                alt={product.TenSP}
                className="img-fluid rounded"
                style={{ maxHeight: 450, objectFit: "cover", width: "100%" }}
              />
            </div>

            <div className="d-flex gap-2 mt-2 flex-wrap">
              {product.Anhs?.map((img) => (
                <img
                  key={img.MaAnh}
                  src={`http://127.0.0.1:3001/uploads/${img.DuongDanHinhAnh}`}
                  alt=""
                  onClick={() => setMainImage(img.DuongDanHinhAnh)}
                  style={{
                    width: 80,
                    height: 80,
                    borderRadius: 6,
                    border:
                      mainImage === img.DuongDanHinhAnh
                        ? "2px solid #000"
                        : "1px solid #ddd",
                    objectFit: "cover",
                    cursor: "pointer",
                  }}
                />
              ))}
            </div>
          </div>

          {/* thông tin */}
          <div className="col-md-6">
            <h3 className="fw-bold">{product.TenSP}</h3>
            {/* Giá + khuyến mãi */}
            <div className="mb-3">
              {percent > 0 && (
                <span
                  style={{
                    display: "inline-block",
                    padding: "4px 10px",
                    borderRadius: "999px",
                    background: "#dc3545",
                    color: "#fff",
                    fontSize: 13,
                    fontWeight: 600,
                    marginBottom: 6,
                  }}
                >
                  -{percent}%
                </span>
              )}
              <div className="d-flex align-items-baseline gap-2">
                <span className="text-danger fs-4 fw-bold">
                  {finalPrice.toLocaleString()} ₫
                </span>
                {percent > 0 && (
                  <span
                    style={{
                      textDecoration: "line-through",
                      color: "#999",
                      fontSize: 14,
                    }}
                  >
                    {Number(product.GiaGoc).toLocaleString()} ₫
                  </span>
                )}
              </div>
            </div>

            <div className="d-flex align-items-center mb-3">
              {[...Array(5)].map((_, i) => (
                <i
                  key={i}
                  className={`fa-star ${i < avgRating ? "fas" : "far"}`}
                  style={{ color: "#ffc107" }}
                />
              ))}
              <small className="ms-2 text-muted">
                ({product.DanhGia?.length || 0} đánh giá)
              </small>
            </div>

            <p>Chất liệu: {product.ChatLieu}</p>

            {/* Màu sắc */}
            <div className="mt-4 mb-3">
              Màu sắc:
              <div className="d-flex gap-3 mt-2 flex-wrap">

                {[
                  ...new Map(
                    sizeMau
                      .filter(i => i.SoLuongCon > 0)             // chỉ màu có hàng
                      .map(i => [i.MaMau, i])                    // giữ nguyên object size-màu
                  ).values()
                ].map(item => (
                  <div
                    key={item.MaMau}
                    onClick={() => {
                      const newColor =
                        selectedColor === item.MaMau ? "" : item.MaMau;

                      setSelectedColor(newColor);

                      if (isNonClothingCategory) {
                        // Tự chọn size đầu tiên cho màu này (vì đã ẩn chọn size)
                        if (newColor) {
                          const firstSizeForColor =
                            sizeMau.find(
                              (i) =>
                                i.MaMau === newColor && i.SoLuongCon > 0
                            ) ||
                            sizeMau.find((i) => i.MaMau === newColor);

                          setSelectedSize(
                            firstSizeForColor?.KichCo?.TenKichCo || ""
                          );
                        } else {
                          setSelectedSize("");
                        }
                      } else {
                        // Danh mục áo/quần: reset size khi đổi màu
                        setSelectedSize("");
                      }

                      if (newColor) setMainImage(item.HinhAnh); // ẢNH ĐÚNG CỦA SANPHAMSIZEMAU
                    }}
                    style={{
                      border: selectedColor === item.MaMau ? "2px solid #000" : "1px solid #ddd",
                      borderRadius: 8,
                      padding: 6,
                      width: 60,
                      textAlign: "center",
                      cursor: "pointer",
                    }}
                  >
                    <img
                      src={`http://127.0.0.1:3001/uploads/${item.Mau.HinhAnh}`}
                      alt={item.Mau.TenMau}
                      style={{
                        width: 30,
                        height: 30,
                        borderRadius: "50%",
                      }}
                    />
                    <div style={{ fontSize: 12 }}>{item.Mau.TenMau}</div>
                  </div>
                ))}

              </div>
            </div>

          {/* Kích thước */}
          {!isNonClothingCategory && (
            <div className="mb-3">
              Kích thước:
              <div className="d-flex flex-wrap gap-2 mt-2">

                {[
                  ...new Map(
                    sizeMau
                      .filter(i => {
                        if (i.SoLuongCon <= 0) return false;                  // size hết hàng
                        if (selectedColor && i.MaMau !== selectedColor) return false; // fix lỗi lọc
                        return true;
                      })
                      .map(i => [i.KichCo.TenKichCo, i.KichCo])
                  ).values()
                ].map(s => (
                  <button
                    key={s.MaKichCo}
                    className={`btn btn-sm ${selectedSize === s.TenKichCo ? "btn-dark" : "btn-outline-secondary"}`}
                    onClick={() =>
                      setSelectedSize(selectedSize === s.TenKichCo ? "" : s.TenKichCo)
                    }
                  >
                    {s.TenKichCo}
                  </button>
                ))}

              </div>
            </div>
          )}

            {/* Số lượng */}
            <div className="quantity-box">
              <button
                className="qty-btn"
                onClick={() => setQuantity((q) => Math.max(1, q - 1))}
              >
                −
              </button>
              <input type="text" readOnly value={quantity} className="qty-input" />
              <button
                className="qty-btn"
                onClick={() => setQuantity((q) => q + 1)}
              >
                +
              </button>
            </div>

            {/* Nút giỏ hàng + wishlist */}
            <div className="mt-4 d-flex gap-2">
              <button className="btn btn-dark px-4" onClick={handleAddToCart}>
                Thêm vào giỏ
              </button>

              <button
                onClick={handleToggleWishlist}
                style={{
                  width: 40,
                  height: 40,
                  borderRadius: "50%",
                  background: "#000",
                  border: "1px solid #000",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  cursor: "pointer",
                  transition: "0.2s"
                }}
              >
                <i
                  className="fa fa-heart"
                  style={{
                    fontSize: 18,
                    color: liked ? "white" : "white",
                    transition: "0.2s"
                  }}
                ></i>
              </button>
            </div>
          </div>
        </div>

        {/* mô tả (render HTML) */}
        <div
          className="info-sections mt-5 text-dark"
          dangerouslySetInnerHTML={{ __html: product.MoTa }}
        ></div>

        {/* sản phẩm liên quan */}
        <div className="related-section">
          <h4 className="text-center">SẢN PHẨM LIÊN QUAN</h4>

          <div className="row">
            {related.map((p) => {
              const relPromo = p.ChiTietKhuyenMais?.[0]?.KhuyenMai;
              const relPercent = relPromo?.PhanTramKM || 0;
              const relFinalPrice = relPercent
                ? Math.round(Number(p.GiaGoc) * (1 - relPercent / 100))
                : Number(p.GiaGoc);

              return (
                <div key={p.MaSP} className="col-6 col-md-3 mb-4">
                  <Link
                    to={`/product/${p.MaSP}`}
                    className="related-item d-block text-center"
                    style={{
                      border: "1px solid #e5e5e5",
                      borderRadius: 8,
                      padding: "10px",
                      transition: "0.2s",
                    }}
                    onMouseEnter={(e) =>
                      (e.currentTarget.style.transform = "translateY(-4px)")
                    }
                    onMouseLeave={(e) =>
                      (e.currentTarget.style.transform = "none")
                    }
                  >
                    <div style={{ position: "relative" }}>
                      {relPercent > 0 && (
                        <span
                          style={{
                            position: "absolute",
                            top: 8,
                            left: 8,
                            background: "#dc3545",
                            color: "#fff",
                            padding: "2px 6px",
                            borderRadius: 4,
                            fontSize: 12,
                            fontWeight: 600,
                          }}
                        >
                          -{relPercent}%
                        </span>
                      )}
                      <img
                        src={`http://127.0.0.1:3001/uploads/${p.Mau}`}
                        alt={p.TenSP}
                        className="img-fluid rounded"
                        style={{
                          height: 200,
                          width: "100%",
                          objectFit: "cover",
                          borderRadius: 6,
                        }}
                      />
                    </div>

                    <div className="mt-2">
                      <p className="name" style={{ minHeight: 0 }}>{p.TenSP}</p>
                      <div className="d-flex justify-content-center align-items-baseline gap-1">
                        <span className="text-danger fw-bold">
                          {relFinalPrice.toLocaleString()}đ
                        </span>
                        {relPercent > 0 && (
                          <span
                            style={{
                              textDecoration: "line-through",
                              color: "#999",
                              fontSize: 13,
                            }}
                          >
                            {Number(p.GiaGoc).toLocaleString()}đ
                          </span>
                        )}
                      </div>
                    </div>
                  </Link>
                </div>
              );
            })}
          </div>
        </div>
        {/* REVIEW SECTION */}
        <div className="related-section mt-5">
          <h4 className="text-center">ĐÁNH GIÁ SẢN PHẨM</h4>

                    {/* DANH SÁCH ĐÁNH GIÁ */}
          <div className="review-list mt-4">
            {product.DanhGia?.length === 0 && (
              <div className="no-review">Chưa có đánh giá nào.</div>
            )}

            {product.DanhGia?.map((dg) => (
              <div key={`${dg.MaKH}-${dg.MaSP}`} className="review-item">
                <div className="review-author">
                  {dg.KhachHang?.Ho} {dg.KhachHang?.Ten}
                </div>

                <div className="review-stars small">
                  {[1, 2, 3, 4, 5].map((n) => (
                    <i
                      key={n}
                      className={`fa-star ${dg.SoSao >= n ? "fas" : "far"}`}
                    ></i>
                  ))}
                </div>

                {dg.BinhLuan && <div className="review-text">{dg.BinhLuan}</div>}
                {dg.NX_KichThuoc && (
                  <div className="review-meta">Kích thước: {dg.NX_KichThuoc}</div>
                )}
                {dg.NX_ChatLieu && (
                  <div className="review-meta">Chất liệu: {dg.NX_ChatLieu}</div>
                )}
              </div>
            ))}
          </div>
          <br />
          {/* FORM ĐÁNH GIÁ */}
          <div className="review-form">

            {/* STARS */}
            <div className="review-stars">
              {[1, 2, 3, 4, 5].map((n) => (
                <i
                  key={n}
                  className={`fa-star ${review.SoSao >= n ? "fas" : "far"}`}
                  onClick={() => setReview({ ...review, SoSao: n })}
                ></i>
              ))}
            </div>

            <br />

            {/* SIZE SELECT */}
            <select
              className="review-select"
              value={review.NX_KichThuoc}
              onChange={(e) => setReview({ ...review, NX_KichThuoc: e.target.value })}
            >
              <option value="">Chọn cảm nhận kích thước...</option>
              <option value="Đúng với mô tả">Đúng với mô tả</option>
              <option value="Nhỏ hơn bình thường">Nhỏ hơn bình thường</option>
              <option value="Lớn hơn bình thường">Lớn hơn bình thường</option>
            </select>

            {/* MATERIAL SELECT */}
            <select
              className="review-select"
              value={review.NX_ChatLieu}
              onChange={(e) => setReview({ ...review, NX_ChatLieu: e.target.value })}
            >
              <option value="">Đánh giá chất liệu...</option>
              <option value="Mềm mại thoải mái">Mềm mại thoải mái</option>
              <option value="Trung bình">Trung bình</option>
              <option value="Cứng hoặc thô">Cứng hoặc thô</option>
              <option value="Cao cấp">Cao cấp</option>
            </select>

            {/* COMMENT */}
            <textarea
              className="review-textarea"
              placeholder="Viết bình luận..."
              onChange={(e) =>
                setReview({ ...review, BinhLuan: e.target.value })
              }
            ></textarea>

            {/* BUTTON */}
            <button className="review-btn" onClick={handleSubmitReview}>
              Gửi đánh giá
            </button>
          </div>

        </div>

      </div>
    </main>
  );
}
