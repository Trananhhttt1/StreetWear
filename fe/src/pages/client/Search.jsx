import { useEffect, useState } from "react";
import { useSearchParams, Link } from "react-router-dom";
import { productApi } from "../../api/productApi";
import { categoryApi } from "../../api/categoryApi";
import { colorApi } from "../../api/colorApi";
import { sizeApi } from "../../api/sizeApi";

export default function Search() {
    const [params] = useSearchParams();
    const keyword = params.get("q") || "";
    const [products, setProducts] = useState([]);
    const [categories, setCategories] = useState([]);
    const [selectedSize, setSelectedSize] = useState("");
    const [selectedColor, setSelectedColor] = useState("");
    const [loading, setLoading] = useState(true);
    const [colors, setColors] = useState([]);
    const [sizes, setSizes] = useState([]);

    useEffect(() => {
        async function loadData() {
            try {
                setLoading(true);
                const [resCat, resColor, resSize, resProd] = await Promise.all([
                    categoryApi.getAll(),
                    colorApi.getAll(),
                    sizeApi.getAll(),
                    productApi.search(keyword),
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
        if (keyword) loadData();
        window.scrollTo(0, 0);
        window.document.title = `Kết quả tìm kiếm cho "${keyword}"`;
    }, [keyword]);

    // lọc kết quả theo màu và kích thước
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

    if (loading)
        return (
            <div className="text-center" style={{ padding: "60px" }}>
                <h4>Đang tìm sản phẩm...</h4>
            </div>
        );

    return (
        <main>
            {/* breadcrumb */}
            <div className="breadcrumb-area">
                <div className="container">
                    <div className="account-title">
                        <h1>Tìm Kiếm</h1>
                        <div className="underline"></div>
                    </div>
                </div>
            </div>

            {/* layout */}
            <div className="shop-area pt-10 pb-10">
                <div className="container">
                    <p className="text-dark pb-15">Kết quả tìm kiếm: "{keyword}"</p>
                    <div className="row">
                        {/* Danh sách sản phẩm */}
                        <div className="col-xl-12 col-lg-8">
                            <div className="row">
                                {filteredProducts.length > 0 ? (
                                    filteredProducts.map((p) => {
                                        const km = p.ChiTietKhuyenMais?.[0]?.KhuyenMai;
                                        const phanTram = km?.PhanTramKM || 0;
                                        const giaSauKM = phanTram
                                            ? Number(p.GiaGoc) * (1 - phanTram / 100)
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
                                                        {phanTram > 0 && (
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
                                                                -{phanTram}%
                                                            </span>
                                                        )}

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

                                                        <div
                                                            style={{
                                                                display: "flex",
                                                                justifyContent: "center",
                                                                alignItems: "baseline",
                                                                gap: 6,
                                                            }}
                                                        >
                                                            <span
                                                                style={{
                                                                    color: "#d9534f",
                                                                    fontWeight: "bold",
                                                                }}
                                                            >
                                                                {giaSauKM.toLocaleString()} ₫
                                                            </span>
                                                            {phanTram > 0 && (
                                                                <span
                                                                    style={{
                                                                        textDecoration: "line-through",
                                                                        color: "#999",
                                                                        fontSize: 13,
                                                                    }}
                                                                >
                                                                    {Number(p.GiaGoc).toLocaleString()} ₫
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
                                        <h5>Không có sản phẩm phù hợp.</h5>
                                    </div>
                                )}
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </main>
    );
}
