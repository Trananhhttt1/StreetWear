import { useEffect, useState } from "react";
import { productApi } from "../../api/productApi";
import { categoryApi } from "../../api/categoryApi";
import { Link } from "react-router-dom";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay } from "swiper/modules";
import "swiper/css";
import "./css/NewProducts.css";
import "./css/DiscountProducts.css";
import banner from '../../assets/banner.png';

const LIST_BANNER = [
    {
        id: 1,
        image: banner,
        title: "Banner 1",
        description: "Banner 1",
    },
    {
        id: 2,
        image: 'https://pos.nvncdn.com/b5a043-19330/art/20210401_RRhGMiO45aFfqXXlU1HaKVxT.png?v=1673249742',
        title: "Banner 2",
        description: "Banner 2",
    },
    {
        id: 3,
        image: 'https://file.hstatic.net/200000503583/collection/ao-nam-2022_71fff4523ebe4fbd9722928187580776.jpg',
        title: "Banner 3",
        description: "Banner 3",
    },
    {
        id: 3,
        image: 'https://file.hstatic.net/1000369857/collection/1919_730_polo_3da01ded33614497a1884a3b99489661.jpg',
        title: "Banner 3",
        description: "Banner 3",
    }
];

export default function Home() {
    const [categories, setCategories] = useState([]);
    const [productsByCategory, setProductsByCategory] = useState({});
    const [loading, setLoading] = useState(true);
    const [newProducts, setNewProducts] = useState([]);
    const [discountProducts, setDiscountProducts] = useState([]);

    useEffect(() => {
        async function loadData() {
            try {
                // Lấy danh mục từ API
                const resCat = await categoryApi.getAll();
                const catData = resCat.data?.categories || [];
                setCategories(catData);

                // Lấy tối đa 8 sản phẩm cho mỗi danh mục
                const result = {};
                for (const cat of catData) {
                    const resProd = await productApi.getByCategory(cat.MaDM);
                    result[cat.MaDM] = resProd.data.slice(0, 8);
                }
                setProductsByCategory(result);

                const fetchNewProducts = async () => {
                    try {
                        const res = await productApi.new(); // API trả về mảng như bạn gửi
                        setNewProducts(res.data.slice(0, 15)); // Lấy tối đa 8 sản phẩm mới
                    } catch (error) {
                        console.error("Lỗi khi tải sản phẩm mới:", error);
                    }
                };
                fetchNewProducts();

                const fetchDiscountProducts = async () => {
                    try {
                        const res = await productApi.discount(); // API [GET] /products/discount
                        setDiscountProducts(res.data.slice(0, 15)); // Lấy tối đa 15 sản phẩm khuyến mãi
                    } catch (error) {
                        console.error("Lỗi khi tải sản phẩm khuyến mãi:", error);
                    }
                };
                fetchDiscountProducts();

                document.title = "Trang Chủ";
            } catch (err) {
                console.error("Lỗi tải dữ liệu:", err);
            } finally {
                setLoading(false);
            }
        }
        loadData();
    }, []);

    if (loading)
        return (
            <div className="text-center" style={{ padding: "60px" }}>
                <h4>Đang tải dữ liệu...</h4>
            </div>
        );

    return (
        <main>
            {/* Banner trượt */}
            <section className="slider-area">
                <div className="container-fluid p-0">
                    <Swiper
                        modules={[Autoplay]}
                        autoplay={{ delay: 4000, disableOnInteraction: false }}
                        loop
                        className="bz-home-slider"
                    >
                        {LIST_BANNER.map((item, index) => (
                            <SwiperSlide key={index}>
                            <img
                                src={item.image}
                                alt="banner 1"
                                style={{
                                    width: "100%",
                                    maxHeight: "600px",
                                    objectFit: "fill",
                                }}
                            />
                        </SwiperSlide>
                        ))}
                    </Swiper>
                </div>
            </section>

            {/* Sản phẩm mới */}
            <section className="h2t-new-products">
                <div className="container">
                    <h2 className="title">SẢN PHẨM MỚI</h2>

                    <div className="product-grid">
                        {newProducts.map((p) => {
                            const km = p.ChiTietKhuyenMais?.[0]?.KhuyenMai;
                            const phanTram = km?.PhanTramKM || 0;
                            const giaSauKM = phanTram
                                ? Number(p.GiaGoc) * (1 - phanTram / 100)
                                : Number(p.GiaGoc);

                            return (
                                <Link key={p.MaSP} to={`/product/${p.MaSP}`} className="product-item">
                                    {phanTram > 0 && <span className="badge">-{phanTram}%</span>}

                                    <div className="img-wrap">
                                        <img
                                            src={`http://127.0.0.1:3001/uploads/${p?.Mau || "/no-image.png"}`}
                                            alt={p.TenSP}
                                        />
                                    </div>
                                    <div className="info">
                                        <h3 className="name">{p.TenSP}</h3>
                                        <div className="price-box">
                                            <span className="price-sale">
                                                {giaSauKM.toLocaleString()}₫
                                            </span>
                                            {phanTram > 0 && (
                                                <span className="price-old">
                                                    {Number(p.GiaGoc).toLocaleString()}₫
                                                </span>
                                            )}
                                        </div>
                                    </div>
                                </Link>
                            );
                        })}
                    </div>

                    <div className="see-more">
                        <Link to="/products/new" className="btn-more">
                            XEM THÊM
                        </Link>
                    </div>
                </div>
            </section>

            {/* Sản phẩm khuyến mãi */}
            <section className="h2t-discount">
                <div className="container">
                    <h2 className="title">KHUYẾN MÃI</h2>

                    <div className="product-grid">
                        {discountProducts.map((p) => {
                            const km = p.ChiTietKhuyenMais?.[0]?.KhuyenMai;
                            const phanTram = km?.PhanTramKM || 0;
                            const giaSauKM = phanTram
                                ? Number(p.GiaGoc) * (1 - phanTram / 100)
                                : Number(p.GiaGoc);

                            return (
                                <Link key={p.MaSP} to={`/product/${p.MaSP}`} className="product-item">
                                    {phanTram > 0 && <span className="badge">-{phanTram}%</span>}

                                    <div className="img-wrap">
                                        <img
                                            src={`http://127.0.0.1:3001/uploads/${p?.Mau || "/no-image.png"}`}
                                            alt={p.TenSP}
                                        />
                                    </div>

                                    <div className="info">
                                        <h3 className="name">{p.TenSP}</h3>
                                        <div className="price-box">
                                            <span className="price-sale">
                                                {giaSauKM.toLocaleString()}₫
                                            </span>
                                            {phanTram > 0 && (
                                                <span className="price-old">
                                                    {Number(p.GiaGoc).toLocaleString()}₫
                                                </span>
                                            )}
                                        </div>
                                    </div>
                                </Link>
                            );
                        })}
                    </div>

                    <div className="see-more">
                        <Link to="/products/discount" className="btn-more">
                            XEM THÊM
                        </Link>
                    </div>
                </div>
            </section>

        </main>
    );
}
