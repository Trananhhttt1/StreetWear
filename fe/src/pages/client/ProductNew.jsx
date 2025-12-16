import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { productApi } from "../../api/productApi";
import { categoryApi } from "../../api/categoryApi";
import { colorApi } from "../../api/colorApi";
import { sizeApi } from "../../api/sizeApi";

export default function ProductNew() {
    const [products, setProducts] = useState([]);
    const [categories, setCategories] = useState([]);
    const [selectedSize, setSelectedSize] = useState("");
    const [selectedColor, setSelectedColor] = useState("");
    const [loading, setLoading] = useState(true);
    const [colors, setColors] = useState([]);
    const [sizes, setSizes] = useState([]);
    const [currentPage, setCurrentPage] = useState(1);
    const [sortOption, setSortOption] = useState("newest");
    const itemsPerPage = 9;

    useEffect(() => {
        async function loadData() {
            try {
                setLoading(true);
                const [resCat, resColor, resSize, resProd] = await Promise.all([
                    categoryApi.getAll(),
                    colorApi.getAll(),
                    sizeApi.getAll(),
                    productApi.new(),
                ]);
                setCategories(resCat.data?.categories || []);
                setColors(resColor.data?.colors || []);
                setSizes(resSize.data?.sizes || []);
                setProducts(resProd.data || []);
            } catch (err) {
                console.error("Lỗi tải dữ liệu:", err);
            } finally {
                setLoading(false);
            }
        }
        loadData();
        window.scrollTo(0, 0);
        window.document.title = `Sản phẩm mới`;
    }, []);

    // lọc sản phẩm theo màu và kích thước
    const filteredProducts = products.filter((p) => {
        let matchColor = true;
        let matchSize = true;
        if (selectedColor) {
            matchColor = p.SanPhamSizeMaus?.some(
                (ssm) => ssm.Mau?.TenMau === selectedColor
            );
        }
        if (selectedSize) {
            matchSize = p.SanPhamSizeMaus?.some(
                (ssm) => ssm.KichCo?.TenKichCo === selectedSize
            );
        }
        return matchColor && matchSize;
    });

    // sắp xếp sản phẩm theo bộ lọc
    const sortedProducts = [...filteredProducts].sort((a, b) => {
        const getCreated = (p) => new Date(p.NgayTao || p.createdAt || 0).getTime();
        const getSold = (p) => Number(p.SoLuongDaBan || 0);
        const getStock = (p) => Number(p.SoLuongTon || 0);
        const getFeatured = (p) => Number(p?.DanhMuc?.SoLuotTimKiem || 0);

        const getDiscountedPrice = (p) => {
            const promo = p.ChiTietKhuyenMais?.[0]?.KhuyenMai;
            const percent = promo?.PhanTramKM || 0;
            const basePrice = Number(p.GiaGoc || 0);
            return percent ? basePrice * (1 - percent / 100) : basePrice;
        };

        const priceA = getDiscountedPrice(a);
        const priceB = getDiscountedPrice(b);

        const nameA = (a.TenSP || "").toLowerCase();
        const nameB = (b.TenSP || "").toLowerCase();

        switch (sortOption) {
            case "featured":
                return getFeatured(b) - getFeatured(a);
            case "priceAsc":
                return priceA - priceB;
            case "priceDesc":
                return priceB - priceA;
            case "nameAsc":
                return nameA.localeCompare(nameB, "vi");
            case "nameDesc":
                return nameB.localeCompare(nameA, "vi");
            case "oldest":
                return getCreated(a) - getCreated(b);
            case "bestseller":
                return getSold(b) - getSold(a);
            case "stockDesc":
                return getStock(b) - getStock(a);
            case "newest":
            default:
                return getCreated(b) - getCreated(a);
        }
    });

    // phân trang
    const totalPages = Math.ceil(sortedProducts.length / itemsPerPage);
    const startIdx = (currentPage - 1) * itemsPerPage;
    const currentProducts = sortedProducts.slice(startIdx, startIdx + itemsPerPage);

    const handlePageChange = (page) => {
        if (page >= 1 && page <= totalPages) {
            setCurrentPage(page);
            window.scrollTo({ top: 200, behavior: "smooth" });
        }
    };

    if (loading)
        return (
            <div className="text-center" style={{ padding: "60px" }}>
                <h4>Đang tải dữ liệu...</h4>
            </div>
        );

    return (
        <main>
            {/* breadcrumb */}
            <div className="breadcrumb-area">
                <div className="container">
                    <div className="bz-breadcrumb-wrap d-flex justify-content-between align-items-center">
                        <div className="bz-breadcrumb-content">
                            <h3 className="bz-breadcrumb-content-title">
                                Tất cả sản phẩm
                            </h3>
                            <span className="bz-breadcrumb-content-subtitle">
                                Những sản phẩm cửa hàng đang có
                            </span>
                        </div>
                        <div className="bz-breadcrumb-list">
                            <Link to="/">Trang chủ</Link>
                            <span>Tất cả sản phẩm</span>
                        </div>
                    </div>
                </div>
            </div>

            {/* layout */}
            <div className="shop-area pt-20 pb-20">
                <div className="container">
                    <div className="row">
                        {/* Sidebar */}
                        {/* <div className="col-xl-3 col-lg-4 mb-40">
                            <aside className="bz-shop-sidebar bz-shop-border pb-40 pt-40 pl-30 pr-30"> */}
                                {/* Lọc màu */}
                                {/* <div className="bz-shop-sidebar-color mb-30">
                                    <h3 className="bz-shop-sidebar-color-title">
                                        Màu sắc
                                    </h3>
                                    <ul className="bz-shop-sidebar-color-list d-flex flex-wrap gap-3">
                                        {colors.map((color) => (
                                            <li
                                                key={color.MaMau}
                                                onClick={() =>
                                                    setSelectedColor(
                                                        selectedColor === color.TenMau
                                                            ? ""
                                                            : color.TenMau
                                                    )
                                                }
                                                style={{
                                                    display: "flex",
                                                    flexDirection: "column",
                                                    alignItems: "center",
                                                    justifyContent: "center",
                                                    width: "70px",
                                                    cursor: "pointer",
                                                    padding: "5px",
                                                    borderRadius: "8px",
                                                    border:
                                                        selectedColor === color.TenMau
                                                            ? "2px solid #222"
                                                            : "1px solid #ddd",
                                                    background:
                                                        selectedColor === color.TenMau
                                                            ? "#f0f0f0"
                                                            : "#fff",
                                                    transition: "0.2s",
                                                }}
                                            >
                                                <img
                                                    src={`http://127.0.0.1:3001/uploads/${color.HinhAnh}`}
                                                    alt={color.TenMau}
                                                    style={{
                                                        width: "40px",
                                                        height: "40px",
                                                        borderRadius: "50%",
                                                        objectFit: "cover",
                                                        marginBottom: "6px",
                                                        border: "1px solid #ccc",
                                                    }}
                                                />
                                                <span
                                                    style={{
                                                        fontSize: "13px",
                                                        color:
                                                            selectedColor === color.TenMau
                                                                ? "#000"
                                                                : "#555",
                                                        fontWeight:
                                                            selectedColor === color.TenMau
                                                                ? "600"
                                                                : "400",
                                                    }}
                                                >
                                                    {color.TenMau}
                                                </span>
                                            </li>
                                        ))}
                                    </ul>
                                </div> */}

                                {/* Lọc size */}
                                {/* <div className="bz-shop-sidebar-size mb-10">
                                    <h3 className="bz-shop-sidebar-size-title">
                                        Kích thước
                                    </h3>
                                    <div className="d-flex flex-wrap gap-2">
                                        {sizes.map((s) => (
                                            <button
                                                key={s.MaKichCo}
                                                onClick={() =>
                                                    setSelectedSize(
                                                        selectedSize === s.TenKichCo
                                                            ? ""
                                                            : s.TenKichCo
                                                    )
                                                }
                                                style={{
                                                    border: "1px solid #aaa",
                                                    borderRadius: "4px",
                                                    padding: "4px 10px",
                                                    cursor: "pointer",
                                                    background:
                                                        selectedSize === s.TenKichCo
                                                            ? "#000"
                                                            : "#f9f9f9",
                                                    color:
                                                        selectedSize === s.TenKichCo
                                                            ? "#fff"
                                                            : "#333",
                                                }}
                                            >
                                                {s.TenKichCo}
                                            </button>
                                        ))}
                                    </div>
                                </div> */}

                                {/* Reset lọc */}
                                {/* {(selectedSize || selectedColor) && (
                                    // <div className="text-center pt-3">
                                    //     <button
                                    //         onClick={() => {
                                    //             setSelectedSize("");
                                    //             setSelectedColor("");
                                    //         }}
                                    //         style={{ border: "none" }}
                                    //         className="bz-btn bz-btn-black"
                                    //     >
                                    //         Xóa lọc
                                    //     </button>
                                    // </div>
                                )} */}
                            {/* </aside>
                        </div> */}

                        {/* Danh sách sản phẩm */}
                        <div className="col-xl-12 col-lg-12">
                            {/* Thanh bộ lọc / sắp xếp */}
                            <div className="d-flex justify-content-between align-items-center mb-30">
                                <p style={{ margin: 0 }}>
                                    Đang hiển thị{" "}
                                    <strong>{sortedProducts.length}</strong> sản phẩm
                                </p>
                                <div className="d-flex align-items-center gap-2">
                                    <span style={{ marginRight: 8 }}>Sắp xếp:</span>
                                    <select
                                        value={sortOption}
                                        onChange={(e) => {
                                            setSortOption(e.target.value);
                                            setCurrentPage(1);
                                        }}
                                        style={{
                                            padding: "6px 10px",
                                            borderRadius: "4px",
                                            border: "1px solid #ddd",
                                            minWidth: "180px",
                                        }}
                                    >
                                        <option value="newest">Mới nhất</option>
                                        {/* <option value="featured">Sản phẩm nổi bật</option> */}
                                        <option value="priceAsc">Giá: Tăng dần</option>
                                        <option value="priceDesc">Giá: Giảm dần</option>
                                        <option value="nameAsc">Tên: A-Z</option>
                                        <option value="nameDesc">Tên: Z-A</option>
                                        <option value="oldest">Cũ nhất</option>
                                        <option value="bestseller">Bán chạy nhất</option>
                                        {/* <option value="stockDesc">Tồn kho: Giảm dần</option> */}
                                    </select>
                                </div>
                            </div>

                            <div className="row">
                                {currentProducts.length > 0 ? (
                                    currentProducts.map((p) => {
                                        const promo = p.ChiTietKhuyenMais?.[0]?.KhuyenMai;
                                        const percent = promo?.PhanTramKM || 0;
                                        const discountedPrice = percent
                                            ? Number(p.GiaGoc) * (1 - percent / 100)
                                            : Number(p.GiaGoc);

                                        return (
                                        <div
                                            key={p.MaSP}
                                            className="col-xl-3 col-lg-3 col-md-6 col-sm-6 mb-40"
                                        >
                                            <div
                                                className="bz-season-item"
                                                style={{
                                                    border: "1px solid #eee",
                                                    borderRadius: "8px",
                                                    overflow: "hidden",
                                                    background: "#fff",
                                                    transition: "transform 0.2s",
                                                }}
                                                onMouseEnter={(e) =>
                                                (e.currentTarget.style.transform =
                                                    "scale(1.03)")
                                                }
                                                onMouseLeave={(e) =>
                                                (e.currentTarget.style.transform =
                                                    "scale(1)")
                                                }
                                            >
                                                <div className="bz-season-item-wrapper position-relative">
                                                    <Link to={`/product/${p.MaSP}`}>
                                                        <img
                                                            src={
                                                                `http://127.0.0.1:3001/uploads/${p?.Mau || "no-image.png"}`
                                                            }
                                                            alt={p.TenSP}
                                                            style={{
                                                                width: "100%",
                                                                height: "250px",
                                                                objectFit: "cover",
                                                            }}
                                                        />
                                                    </Link>
                                                    {percent > 0 && (
                                                        <span
                                                            style={{
                                                                position: "absolute",
                                                                top: "12px",
                                                                left: "12px",
                                                                background: "#d9534f",
                                                                color: "#fff",
                                                                padding: "4px 8px",
                                                                borderRadius: "4px",
                                                                fontSize: "12px",
                                                                fontWeight: 600,
                                                            }}
                                                        >
                                                            -{percent}%
                                                        </span>
                                                    )}
                                                </div>

                                                <div
                                                    className="bz-season-item-content text-center pt-20 pb-20"
                                                    style={{ padding: "0 10px", paddingBottom: "20px" }}
                                                >
                                                    <h5
                                                        className="bz-season-item-content-title"
                                                        style={{
                                                            fontSize: "15px",
                                                            fontWeight: 600,
                                                            paddingTop: "15px",
                                                        }}
                                                    >
                                                        <Link
                                                            to={`/product/${p.MaSP}`}
                                                            style={{
                                                                textDecoration: "none",
                                                                color: "#222",
                                                            }}
                                                        >
                                                            {p.TenSP}
                                                        </Link>
                                                    </h5>
                                                    <p
                                                        style={{
                                                            color: "#999",
                                                            fontSize: "13px",
                                                        }}
                                                    >
                                                        {p.MoTa?.slice(0, 50) || ""}
                                                    </p>
                                                    <h6
                                                        style={{
                                                            color: "#d9534f",
                                                            fontWeight: "bold",
                                                            marginBottom: "0",
                                                        }}
                                                    >
                                                        {discountedPrice.toLocaleString()} ₫
                                                    </h6>
                                                    {percent > 0 && (
                                                        <p
                                                            style={{
                                                                color: "#999",
                                                                fontSize: "13px",
                                                                textDecoration: "line-through",
                                                                marginBottom: 0,
                                                            }}
                                                        >
                                                            {Number(p.GiaGoc).toLocaleString()} ₫
                                                        </p>
                                                    )}
                                                </div>
                                            </div>
                                        </div>
                                        );
                                    })
                                ) : (
                                    <div className="col-12 text-center pt-60 pb-60">
                                        <h5>Không có sản phẩm mới.</h5>
                                    </div>
                                )}
                            </div>

                            {/* Pagination */}
                            {totalPages > 1 && (
                                <div
                                    className="text-center mt-40"
                                    style={{
                                        display: "flex",
                                        justifyContent: "center",
                                        alignItems: "center",
                                        gap: "8px",
                                    }}
                                >
                                    <button
                                        onClick={() => handlePageChange(currentPage - 1)}
                                        disabled={currentPage === 1}
                                        style={{
                                            padding: "8px 14px",
                                            borderRadius: "6px",
                                            border: "1px solid #ccc",
                                            backgroundColor: currentPage === 1 ? "#f2f2f2" : "#fff",
                                            color: currentPage === 1 ? "#aaa" : "#333",
                                            cursor: currentPage === 1 ? "not-allowed" : "pointer",
                                            transition: "0.2s",
                                        }}
                                    >
                                        Trước
                                    </button>

                                    {[...Array(totalPages)].map((_, i) => (
                                        <button
                                            key={i}
                                            onClick={() => handlePageChange(i + 1)}
                                            style={{
                                                padding: "8px 14px",
                                                borderRadius: "6px",
                                                border: currentPage === i + 1 ? "1px solid #333" : "1px solid #ccc",
                                                backgroundColor: currentPage === i + 1 ? "#333" : "#fff",
                                                color: currentPage === i + 1 ? "#fff" : "#333",
                                                fontWeight: currentPage === i + 1 ? "600" : "400",
                                                cursor: "pointer",
                                                transition: "0.2s",
                                            }}
                                        >
                                            {i + 1}
                                        </button>
                                    ))}

                                    <button
                                        onClick={() => handlePageChange(currentPage + 1)}
                                        disabled={currentPage === totalPages}
                                        style={{
                                            padding: "8px 14px",
                                            borderRadius: "6px",
                                            border: "1px solid #ccc",
                                            backgroundColor: currentPage === totalPages ? "#f2f2f2" : "#fff",
                                            color: currentPage === totalPages ? "#aaa" : "#333",
                                            cursor: currentPage === totalPages ? "not-allowed" : "pointer",
                                            transition: "0.2s",
                                        }}
                                    >
                                        Sau
                                    </button>
                                </div>
                            )}
                        </div>
                    </div>
                </div>
            </div>
        </main>
    );
}
