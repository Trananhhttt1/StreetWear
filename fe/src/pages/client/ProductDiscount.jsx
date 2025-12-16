import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { productApi } from "../../api/productApi";
import { categoryApi } from "../../api/categoryApi";
import { colorApi } from "../../api/colorApi";
import { sizeApi } from "../../api/sizeApi";

export default function ProductDiscount() {
    const [products, setProducts] = useState([]);
    const [categories, setCategories] = useState([]);
    const [selectedSize, setSelectedSize] = useState("");
    const [selectedColor, setSelectedColor] = useState("");
    const [loading, setLoading] = useState(true);
    const [colors, setColors] = useState([]);
    const [sizes, setSizes] = useState([]);
    const [currentPage, setCurrentPage] = useState(1);
    const itemsPerPage = 9;

    useEffect(() => {
        async function loadData() {
            try {
                setLoading(true);
                const [resCat, resColor, resSize, resProd] = await Promise.all([
                    categoryApi.getAll(),
                    colorApi.getAll(),
                    sizeApi.getAll(),
                    productApi.discount(), // <-- đổi sang API khuyến mãi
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
        window.document.title = `Sản phẩm khuyến mãi`;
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

    // phân trang
    const totalPages = Math.ceil(filteredProducts.length / itemsPerPage);
    const startIdx = (currentPage - 1) * itemsPerPage;
    const currentProducts = filteredProducts.slice(startIdx, startIdx + itemsPerPage);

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
                                Sản phẩm khuyến mãi
                            </h3>
                            <span className="bz-breadcrumb-content-subtitle">
                                Các sản phẩm đang giảm giá hấp dẫn
                            </span>
                        </div>
                        <div className="bz-breadcrumb-list">
                            <Link to="/">Trang chủ</Link>
                            <span>Khuyến mãi</span>
                        </div>
                    </div>
                </div>
            </div>

            {/* layout */}
            <div className="shop-area pt-20 pb-20">
                <div className="container">
                    <div className="row">
                        {/* Sidebar */}
                        

                        {/* Danh sách sản phẩm */}
                        <div className="">
                            <div className="row">
                                {currentProducts.length > 0 ? (
                                    currentProducts.map((p) => {
                                        const promo = p.ChiTietKhuyenMais?.[0]?.KhuyenMai;
                                        const percent = promo?.PhanTramKM || 0;
                                        const finalPrice = Math.round(
                                            Number(p.GiaGoc) * (1 - percent / 100)
                                        );

                                        return (
                                            <div
                                                key={p.MaSP}
                                                className="col-xl-4 col-lg-4 col-md-6 col-sm-6 mb-40"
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
                                                                src={`http://127.0.0.1:3001/uploads/${p?.Mau || "/no-image.png"}`}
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
                                                                    top: "10px",
                                                                    left: "10px",
                                                                    background: "#d9534f",
                                                                    color: "#fff",
                                                                    padding:
                                                                        "4px 8px",
                                                                    borderRadius:
                                                                        "4px",
                                                                    fontSize: "13px",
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
                                                                    textDecoration:
                                                                        "none",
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
                                                        <div>
                                                            <h6
                                                                style={{
                                                                    color: "#d9534f",
                                                                    fontWeight: "bold",
                                                                    marginBottom: "0",
                                                                }}
                                                            >
                                                                {finalPrice.toLocaleString()} ₫
                                                            </h6>
                                                            {percent > 0 && (
                                                                <span
                                                                    style={{
                                                                        textDecoration:
                                                                            "line-through",
                                                                        color: "#aaa",
                                                                        fontSize: "13px",
                                                                    }}
                                                                >
                                                                    {Number(
                                                                        p.GiaGoc
                                                                    ).toLocaleString()} ₫
                                                                </span>
                                                            )}
                                                        </div>
                                                    </div>
                                                </div>
                                            </div>
                                        );
                                    })
                                ) : (
                                    <div className="col-12 text-center pt-60 pb-60">
                                        <h5>Không có sản phẩm khuyến mãi.</h5>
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
                                        onClick={() =>
                                            handlePageChange(currentPage - 1)
                                        }
                                        disabled={currentPage === 1}
                                        style={{
                                            padding: "8px 14px",
                                            borderRadius: "6px",
                                            border: "1px solid #ccc",
                                            backgroundColor:
                                                currentPage === 1
                                                    ? "#f2f2f2"
                                                    : "#fff",
                                            color:
                                                currentPage === 1
                                                    ? "#aaa"
                                                    : "#333",
                                            cursor:
                                                currentPage === 1
                                                    ? "not-allowed"
                                                    : "pointer",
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
                                                border:
                                                    currentPage === i + 1
                                                        ? "1px solid #333"
                                                        : "1px solid #ccc",
                                                backgroundColor:
                                                    currentPage === i + 1
                                                        ? "#333"
                                                        : "#fff",
                                                color:
                                                    currentPage === i + 1
                                                        ? "#fff"
                                                        : "#333",
                                                fontWeight:
                                                    currentPage === i + 1
                                                        ? "600"
                                                        : "400",
                                                cursor: "pointer",
                                                transition: "0.2s",
                                            }}
                                        >
                                            {i + 1}
                                        </button>
                                    ))}

                                    <button
                                        onClick={() =>
                                            handlePageChange(currentPage + 1)
                                        }
                                        disabled={currentPage === totalPages}
                                        style={{
                                            padding: "8px 14px",
                                            borderRadius: "6px",
                                            border: "1px solid #ccc",
                                            backgroundColor:
                                                currentPage === totalPages
                                                    ? "#f2f2f2"
                                                    : "#fff",
                                            color:
                                                currentPage === totalPages
                                                    ? "#aaa"
                                                    : "#333",
                                            cursor:
                                                currentPage === totalPages
                                                    ? "not-allowed"
                                                    : "pointer",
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
