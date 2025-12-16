import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import ClientLayout from "./layouts/ClientLayout";
import AdminLayout from "./layouts/AdminLayout";
import clientRoutes from "./routes/clientRoutes";
import adminRoutes from "./routes/adminRoutes";
import Login from "./pages/admin/Login";
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

export default function App() {
  return (
    <Router>
      <Routes>
        {/* Layout khách hàng */}
        <Route path="/" element={<ClientLayout />}>
          {clientRoutes.map((r, i) => (
            <Route key={i} path={r.path.replace("/", "")} element={r.element} />
          ))}
        </Route>

        {/* Layout admin */}
        <Route path="/admin/login" element={<Login />} />
        <Route path="/admin" element={<AdminLayout />}>
          {adminRoutes.map((r, i) => (
            <Route
              key={i}
              path={r.path.replace("/admin/", "")}
              element={r.element}
            />
          ))}
        </Route>
      </Routes>
      <ToastContainer position="top-right" autoClose={2500} />
    </Router>
  );
}
