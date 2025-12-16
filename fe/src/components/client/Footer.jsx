// Footer.jsx
import ChatWidget from "./ChatWidget";
import "./Footer.css";


export default function Footer() {
    return (
        <footer className="h2t-footer">
            <div className="h2t-footer__inner container">
                {/* COL 1 */}
                <section className="col col-about">
                    <h3 className="title-lg">Thời trang nam H2T</h3>
                    <p className="desc" style={{ textAlign: 'left'}}>
                        H2T Là Thương Hiệu Thời Trang Nam Chuẩn Hiệu,
                        Uy Tín, Chất Lượng.
                    </p>
                    <img
                        className="moitruong"
                        src="https://file.hstatic.net/1000300454/file/logo_bct_019590229b4c4dfda690236b67f7aff4.png"
                        alt="Đã thông báo Bộ Công Thương"
                    />
                </section>

                {/* COL 2 */}
                <section className="col">
                    <h4 className="title-sm">Chính sách</h4>
                    <ul className="links">
                        <li><a href="#">CS ĐỔI TRẢ</a></li>
                        <li><a href="#">MEMBERSHIP</a></li>
                    </ul>
                </section>

                {/* COL 3 */}
                <section className="col">
                    <h4 className="title-sm">Cửa hàng</h4>
                    <ul className="links">
                        <li><a href="#">HÀ NỘI</a></li>
                        <li><a href="#">THANH HOÁ</a></li>
                        <li><a href="#">QUẢNG NINH</a></li>
                    </ul>
                </section>

                {/* COL 4 */}
                <section className="col col-phone">
                    <h4 className="title-sm up">Tư vấn bán hàng</h4>
                    <div className="phone-row">
                        <span className="phone-ic" aria-hidden />
                        <div>
                            <div className="phone">0913.906.166</div>
                            <div className="note">Tất cả các ngày trong tuần</div>
                        </div>
                    </div>

                    <div className="social-block">
                        <div className="social-title">Kết nối với chúng tôi</div>
                        <div className="socials">
                            <a aria-label="Facebook" href="#"><i className="fab fa-facebook-square" /></a>
                            <a aria-label="Instagram" href="#"><i className="fab fa-instagram" /></a>
                            <a aria-label="YouTube" href="#"><i className="fab fa-youtube" /></a>
                            <a aria-label="Zalo" href="#"><i className="fas fa-comment-dots" /></a>
                        </div>
                    </div>
                </section>

                <section className="col col-phone">
                    <h4 className="title-sm up">Chăm sóc khách hàng</h4>
                    <div className="phone-row">
                        <span className="phone-ic" aria-hidden />
                        <div>
                            <div className="phone">0913.906.166</div>
                            <div className="note">Tất cả các ngày trong tuần</div>
                        </div>
                    </div>
                </section>  
            </div>

            <div className="h2t-footer__bottom">
                <div className="bottom-inner">
                    Copyright © 2025 H2TSTORE. Powered by Haravan
                </div>
            </div>
            <ChatWidget />
        </footer>
    );
}
