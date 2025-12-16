import { useEffect, useState } from "react";
import { Link, Navigate } from "react-router-dom";
import { wishlistApi } from "../../api/wishlistApi";
import { toast } from "react-toastify";

export default function WishList() {
    const [items, setItems] = useState([]);
    const [loading, setLoading] = useState(true);
    const token = localStorage.getItem("token");

    useEffect(() => {
        async function load() {
            if (!token) {
                setLoading(false);
                return;
            }

            try {
                setLoading(true);
                const res = await wishlistApi.getAll();
                setItems(res.data.items || []);
            } catch (err) {
                console.error("Lỗi load wishlist:", err);
                toast.error("Không thể tải danh sách yêu thích");
            } finally {
                setLoading(false);
            }
        }

        load();
        window.scrollTo(0, 0);
        document.title = "Sản phẩm yêu thích";
    }, [token]);

    if (!token && !loading) return <Navigate to="/auth" />;

    const handleRemove = async (MaSP) => {
        const old = [...items];
        setItems(items.filter((i) => i.SanPham.MaSP !== MaSP));

        try {
            await wishlistApi.remove(MaSP);
            toast.success("Đã xóa khỏi yêu thích");
        } catch (err) {
            toast.error("Không thể xóa sản phẩm");
            setItems(old);
        }
    };

    if (loading)
        return (
            <div className="text-center" style={{ padding: 60 }}>
                <h4>Đang tải...</h4>
            </div>
        );

    return (
        <main>
            {/* breadcrumb */}
            <div className="breadcrumb-area" style={{ borderBottom: 'unset'}}>
                <div className="container">
                    <div className="account-title">
                        <h1>Yêu Thích</h1>
                        <p>Danh sách sản phẩm yêu thích của bạn sẽ được hiển thị ở đây</p>
                        <div className="underline"></div>
                    </div>
                </div>
            </div>

            <div className="shop-area pb-10">
                <div className="container">
                    <p className="text-dark pb-15">
                        Bạn có <b>{items.length}</b> sản phẩm yêu thích
                    </p>

                    <div className="row">
                        <div className="col-xl-12 col-lg-12">
                            <div className="row">

                                {items.length > 0 ? (
                                    items.map((it) => {
                                        const p = it.SanPham;
                                        const img = `http://127.0.0.1:3001/uploads/${p.Mau || "no-image.png"}`;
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
                                                    className="bz-season-item position-relative"
                                                    style={{
                                                        border: "1px solid #eee",
                                                        borderRadius: "8px",
                                                        overflow: "hidden",
                                                        background: "#fff",
                                                        transition: "transform 0.2s",
                                                    }}
                                                    onMouseEnter={(e) =>
                                                        (e.currentTarget.style.transform = "scale(1.03)")
                                                    }
                                                    onMouseLeave={(e) =>
                                                        (e.currentTarget.style.transform = "scale(1)")
                                                    }
                                                >
                                                    {/* Nút xóa */}
                                                    <button
                                                        onClick={() => handleRemove(p.MaSP)}
                                                        style={{
                                                            position: "absolute",
                                                            top: 8,
                                                            right: 10,
                                                            zIndex: 10,
                                                            fontSize: 24,
                                                            border: "none",
                                                            background: "transparent",
                                                            color: "#999",
                                                            cursor: "pointer",
                                                        }}
                                                    >
                                                        ×
                                                    </button>

                                                    <div className="bz-season-item-wrapper position-relative">
                                                        <Link to={`/product/${p.MaSP}`}>
                                                            <img
                                                                src={img}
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
                                                        style={{
                                                            padding: "0 10px",
                                                            paddingBottom: "20px",
                                                        }}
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
                                                                minHeight: "20px",
                                                            }}
                                                        >
                                                            {p.MoTa?.slice(0, 50) || ""}
                                                        </p>

                                                        <h6
                                                            style={{
                                                                color: "#d9534f",
                                                                fontWeight: "bold",
                                                                marginBottom: 0,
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
                                        <p>Danh sách yêu thích trống.</p>
                                        <Link className="btn btn-dark mt-3" to="/">
                                            Tiếp tục mua sắm
                                        </Link>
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
