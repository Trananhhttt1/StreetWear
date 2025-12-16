import { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import { authApi } from "../../api/authApi";
import { categoryApi } from "../../api/admin/categoryApi";
import { cartApi } from "../../api/cartApi";
import { toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import "./Header.css";
import LOGO from "../../assets/logonew2.png"

export default function Header() {
  const [openMenu, setOpenMenu] = useState(false);
  const [openSearch, setOpenSearch] = useState(false);
  const [openAccount, setOpenAccount] = useState(false);
  const [loginData, setLoginData] = useState({ Email: "", MatKhau: "" });
  const [user, setUser] = useState(null);
  const [keyword, setKeyword] = useState("");
  const [categories, setCategories] = useState([]);

  const navigate = useNavigate();

  // CART COUNT KHÔNG DÙNG CONTEXT
  const [cartCount, setCartCount] = useState(
    Number(localStorage.getItem("cartCount") || 0)
  );


  // === TẢI GIỎ HÀNG ===
  const fetchCartCount = async () => {
    try {
      const res = await cartApi.getAll();
      const count = res.data.items?.length || 0;

      localStorage.setItem("cartCount", count);
      setCartCount(count);

      // bắt buộc bắn event vì tab hiện tại không tự kích hoạt
      window.dispatchEvent(new Event("storage"));
    } catch {
      localStorage.setItem("cartCount", 0);
      setCartCount(0);
      window.dispatchEvent(new Event("storage"));
    }
  };

  // === LẮNG NGHE CARTCOUNT TỪ LOCALSTORAGE ===
  useEffect(() => {
    const syncCart = () => {
      const count = Number(localStorage.getItem("cartCount")) || 0;
      setCartCount(count);
    };

    window.addEventListener("storage", syncCart);
    return () => window.removeEventListener("storage", syncCart);
  }, []);

  // === LOAD USER TỪ LOCALSTORAGE ===
  useEffect(() => {
    const token = localStorage.getItem("token");
    const userData = localStorage.getItem("user");

    if (token && userData) {
      try {
        setUser(JSON.parse(userData));
        fetchCartCount(); // load giỏ khi đã đăng nhập
      } catch {
        localStorage.removeItem("user");
      }
    }
  }, []);

  // === LOAD DANH MỤC CHA CON ===
  useEffect(() => {
    const loadCats = async () => {
      try {
        const res = await categoryApi.getAll();
        setCategories(res.data.categories || []);
      } catch { }
    };
    loadCats();
  }, []);

  // === BUILD TREE DANH MỤC ===
  const buildCategoryTree = (list) => {
    const map = {};
    const roots = [];

    list.forEach((item) => {
      map[item.MaDM] = { ...item, children: [] };
    });

    list.forEach((item) => {
      if (!item.DanhMucCha) {
        roots.push(map[item.MaDM]);
      } else {
        map[item.DanhMucCha]?.children.push(map[item.MaDM]);
      }
    });

    return roots;
  };

  const tree = buildCategoryTree(categories);

  // === SẮP XẾP DANH MỤC CHA: ÁO / QUẦN TRƯỚC, PHỤ KIỆN SAU ===
  const sortParentCategories = (list) => {
    const getPriority = (name) => {
      const n = (name || "").toLowerCase();
      // Ưu tiên "áo" hoặc "quần" (không phân biệt hoa/thường)
      if (n.includes("áo") || n.includes("quần")) return 0;
      // "phụ kiện" sẽ luôn đứng cuối
      if (n.includes("phụ kiện")) return 2;
      // Các danh mục khác ở giữa
      return 1;
    };

    return [...list].sort((a, b) => {
      const pa = getPriority(a.TenDM);
      const pb = getPriority(b.TenDM);

      if (pa !== pb) return pa - pb;
      // Nếu cùng priority thì giữ thứ tự tên theo bảng chữ cái
      return (a.TenDM || "").localeCompare(b.TenDM || "", "vi");
    });
  };

  const sortedTree = sortParentCategories(tree);

  // === ĐĂNG NHẬP ===
  const handleLogin = async (e) => {
    e.preventDefault();
    const { Email, MatKhau } = loginData;

    if (!Email || !MatKhau) {
      toast.error("Vui lòng nhập email và mật khẩu");
      return;
    }

    const formData = new FormData();
    formData.append("Email", Email);
    formData.append("MatKhau", MatKhau);

    try {
      const res = await authApi.login(formData);
      const { token, khach, message } = res.data;

      const userObj = {
        MaKH: khach.MaKH,
        HoTen: `${khach.Ho.trim()} ${khach.Ten.trim()}`,
        Email: khach.Email,
        SoDienThoai: khach.SoDienThoai,
      };

      localStorage.setItem("token", token);
      localStorage.setItem("user", JSON.stringify(userObj));

      setUser(userObj);
      toast.success(message || "Đăng nhập thành công");
      setOpenAccount(false);

      // =========================
      // SYNC GIỎ HÀNG GUEST → DB
      // =========================
      const guestCart = JSON.parse(localStorage.getItem("guestCart") || "[]");

      if (guestCart.length > 0) {
        try {
          // chỉ gửi những field cần thiết cho backend
          const payload = guestCart.map((i) => ({
            MaSSM: i.MaSSM,
            SoLuongChonMua: i.SoLuongChonMua,
          }));

          await cartApi.sync(payload); // API sync (POST /cart/sync)

          // xóa giỏ guest
          localStorage.removeItem("guestCart");

        } catch (syncErr) {
          console.error("Lỗi sync giỏ hàng:", syncErr);
          // không toast lỗi, tránh làm phiền người dùng khi login
        }
      }

      fetchCartCount(); // load giỏ ngay sau đăng nhập

      navigate("/account", { replace: true });
    } catch (err) {
      toast.error(err.response?.data?.message || "Đăng nhập thất bại");
    }
  };

  // === ĐĂNG XUẤT ===
  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    setUser(null);
    setCartCount(0);
    localStorage.setItem("cartCount", 0);
    window.dispatchEvent(new Event("storage"));
    window.location.href = "/";
    toast.info("Đã đăng xuất");
  };

  // === SEARCH ===
  const handleSearch = () => {
    if (keyword.trim()) {
      navigate(`/search?q=${encodeURIComponent(keyword.trim())}`);
      setOpenSearch(false);
      setKeyword("");
    }
  };

  const handleKeyDown = (e) => {
    if (e.key === "Enter") handleSearch();
  };

  return (
    <header className="h2t-header">
      <div className="h2t-topbar">Miễn phí vận chuyển cho đơn từ 500k!</div>

      <div className="h2t-main container">
        <div className="h2t-logo">
          <Link to="/">
            <img src={LOGO}  alt="StreetWear Logo"
  className="img-fluid logo-header"/>
          </Link>
        </div>

        {/* MENU */}
        <nav className="h2t-nav">
          <ul>

            {/* Trang chủ */}
            <li>
              <Link to="/">TRANG CHỦ</Link>
            </li>

            {/* Sản phẩm */}
            <li>
              <Link to="/products/new">TẤT CẢ SẢN PHẨM</Link>
            </li>

            {/* Các danh mục cha: NAM, NỮ, TRẺ EM... */}
            {sortedTree.map((cat) => (
              <li
                key={cat.MaDM}
                className={`dropdown ${openMenu === cat.MaDM ? "open" : ""}`}
                onMouseEnter={() => setOpenMenu(cat.MaDM)}
                onMouseLeave={() => setOpenMenu(null)}
              >
                <Link>{cat.TenDM}</Link>

                {cat.children.length > 0 && (
                  <ul className="dropdown-menu">
                    {cat.children.map((child) => (
                      <li key={child.MaDM}>
                        <Link to={`/category/${child.MaDM}`}>{child.TenDM}</Link>
                      </li>
                    ))}
                  </ul>
                )}
              </li>
            ))}

          </ul>
        </nav>


        {/* ICONS */}
        <div className="h2t-icons">
          <button className="icon-btn" onClick={() => setOpenSearch(!openSearch)}>
            <i className="fas fa-search" />
          </button>

          {/* ACCOUNT */}
          <div
            className="icon-btn account-btn"
            onMouseEnter={() => setOpenAccount(true)}
            onMouseLeave={() => setOpenAccount(false)}
          >
            <i className="fas fa-user" />

            {openAccount && (
              <div className="account-dropdown">
                <div className="arrow" />

                {user ? (
                  <div className="dropdown-inner">
                    <h4>THÔNG TIN TÀI KHOẢN</h4>
                    <hr />
                    <p className="username">{user.HoTen}</p>

                    <Link to="/account">Tài khoản của tôi</Link>
                    <Link to="/wishlist">Danh sách yêu thích</Link>
                    <Link to="#" onClick={handleLogout} className="logout">
                      Đăng xuất
                    </Link>
                  </div>
                ) : (
                  <div className="dropdown-inner">
                    <h4>ĐĂNG NHẬP TÀI KHOẢN</h4>

                    <form className="login-form" onSubmit={handleLogin}>
                      <input
                        type="email"
                        placeholder="Email"
                        value={loginData.Email}
                        onChange={(e) =>
                          setLoginData({ ...loginData, Email: e.target.value })
                        }
                      />

                      <input
                        type="password"
                        placeholder="Mật khẩu"
                        value={loginData.MatKhau}
                        onChange={(e) =>
                          setLoginData({ ...loginData, MatKhau: e.target.value })
                        }
                      />

                      <button type="submit" className="btn-login">
                        ĐĂNG NHẬP
                      </button>
                    </form>
                    <div className="text-center mt-3">
                      <p className="text-dark fw-bold">Bạn chưa có tài khoản?</p>
                      <Link className="text-danger text-decoration-underline" to="/auth">Đăng ký ngay</Link>
                    </div>
                  </div>
                )}
              </div>
            )}
          </div>

          {/* CART */}
          <Link className="icon-btn cart" to="/cart">
            <i className="fas fa-shopping-bag" />
            <span className="cart-count">{cartCount}</span>
          </Link>
        </div>
      </div>

      {/* SEARCH BOX */}
      {openSearch && (
        <div className="search-dropdown">
          <div className="search-arrow" />
          <h4>TÌM KIẾM</h4>
          <div className="search-box">
            <input
              type="text"
              placeholder="Tìm kiếm sản phẩm..."
              value={keyword}
              onChange={(e) => setKeyword(e.target.value)}
              onKeyDown={handleKeyDown}
            />
            <i className="fas fa-search" onClick={handleSearch} />
          </div>
        </div>
      )}
    </header>
  );
}
