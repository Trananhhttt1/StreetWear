import { Outlet } from "react-router-dom";
import Header from "../components/client/Header";
import Footer from "../components/client/Footer";

export default function ClientLayout() {
    return (
        <>
            <Header />
            <Outlet />
            <Footer />
        </>
    );
}
