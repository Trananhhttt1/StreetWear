import { useEffect, useState } from "react";
import {
    Table,
    Input,
    Button,
    Modal,
    Form,
    Space,
    Popconfirm,
    message,
    Row,
    Col,
    Select,
    Tag,
    Descriptions,
} from "antd";
import {
    EditOutlined,
    DeleteOutlined,
    SearchOutlined,
    EyeOutlined,
} from "@ant-design/icons";
import { orderApi } from "../../api/admin/orderApi";
import { formatCurrency } from "../../utils/formatCurrency";

export default function Order() {
    const [orders, setOrders] = useState([]);
    const [pagination, setPagination] = useState({
        current: 1,
        pageSize: 10,
        total: 0,
    });
    const [loading, setLoading] = useState(false);
    const [search, setSearch] = useState("");
    const [openDetail, setOpenDetail] = useState(false);
    const [selectedOrder, setSelectedOrder] = useState(null);
    const [loadingDetail, setLoadingDetail] = useState(false);
    const [statusModal, setStatusModal] = useState(false);
    const [form] = Form.useForm();

    const statusColors = {
        "Chờ xử lý": "orange",
        "Đang giao": "blue",
        "Hoàn thành": "green",
        "Đã hủy": "red",
    };

    // === LẤY DANH SÁCH ĐƠN HÀNG ===
    const fetchOrders = async (page = 1, limit = pagination.pageSize, searchValue = search) => {
        try {
            setLoading(true);
            const res = await orderApi.getList(page, limit, searchValue);
            setOrders(res.data.data || []);
            const { total, page: current, limit: pageSize } = res.data.pagination;
            setPagination({ current, pageSize, total });
        } catch (err) {
            console.error(err);
            message.error("Không thể tải danh sách đơn hàng");
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchOrders();
    }, [search]);

    // === XOÁ ===
    const handleDelete = async (id) => {
        try {
            await orderApi.delete(id);
            message.success("Đã xoá đơn hàng");
            fetchOrders(pagination.current);
        } catch {
            message.error("Không thể xoá đơn hàng");
        }
    };

    // === CẬP NHẬT TRẠNG THÁI ===
    const handleUpdateStatus = async () => {
        try {
            const { TrangThai } = await form.validateFields();
            await orderApi.updateStatus(selectedOrder.MaDH, TrangThai);
            message.success("Cập nhật trạng thái thành công");
            setStatusModal(false);
            fetchOrders(pagination.current);
        } catch (err) {
            message.error("Lỗi khi cập nhật trạng thái");
        }
    };

    // === PHÂN TRANG ===
    const handleTableChange = (pager) => {
        fetchOrders(pager.current, pager.pageSize);
    };

    // === LẤY CHI TIẾT ĐƠN HÀNG ===
    const handleViewDetail = async (order) => {
        try {
            setLoadingDetail(true);
            setOpenDetail(true);
            // Fetch full order details to get ChiTietDonHangs
            const res = await orderApi.getById(order.MaDH);
            setSelectedOrder(res.data.data || order);
        } catch (err) {
            console.error(err);
            message.error("Không thể tải chi tiết đơn hàng");
            // Fallback to basic order data
            setSelectedOrder(order);
        } finally {
            setLoadingDetail(false);
        }
    };

    // === CỘT BẢNG ===
    const columns = [
        { title: "Mã ĐH", dataIndex: "MaDH", key: "MaDH", width: 80, align: "center" },
        {
            title: "Khách hàng",
            dataIndex: "KhachHang",
            key: "KhachHang",
            render: (v) => (v ? `${v.Ho} ${v.Ten}` : "—"),
            width: 150,
        },
        {
            title: "Người nhận",
            dataIndex: "HoTenNguoiNhan",
            key: "HoTenNguoiNhan",
            width: 150,
        },
        { title: "SĐT", dataIndex: "SoDTNguoiNhan", key: "SoDTNguoiNhan", width: 120 },
        {
            title: "Phương thức TT",
            dataIndex: "PhuongThucThanhToan",
            key: "PhuongThucThanhToan",
            render: (v) => v?.TenPTTT || "—",
            width: 160,
        },
        {
            title: "Trạng thái",
            dataIndex: "TrangThai",
            key: "TrangThai",
            align: "center",
            width: 130,
            render: (v) => <Tag color={statusColors[v] || "default"}>{v}</Tag>,
        },
        {
            title: "Tổng tiền (₫)",
            dataIndex: "TongTien",
            key: "TongTien",
            align: "right",
            render: (v) => Number(v).toLocaleString("vi-VN"),
            width: 150,
        },
        {
            title: "Ngày đặt",
            dataIndex: "NgayDat",
            key: "NgayDat",
            render: (v) =>
                v
                    ? new Date(v).toLocaleDateString("vi-VN", {
                        day: "2-digit",
                        month: "2-digit",
                        year: "numeric",
                    })
                    : "—",
            width: 130,
        },
        {
            title: "Hành động",
            key: "action",
            align: "center",
            width: 160,
            render: (_, record) => (
                <Space>
                    <Button
                        type="link"
                        icon={<EyeOutlined />}
                        onClick={() => handleViewDetail(record)}
                    />
                    <Button
                        type="link"
                        icon={<EditOutlined />}
                        onClick={() => {
                            setSelectedOrder(record);
                            form.setFieldsValue({ TrangThai: record.TrangThai });
                            setStatusModal(true);
                        }}
                    />
                    <Popconfirm
                        title="Xoá đơn hàng này?"
                        onConfirm={() => handleDelete(record.MaDH)}
                    >
                        <Button danger type="link" icon={<DeleteOutlined />} />
                    </Popconfirm>
                </Space>
            ),
        },
    ];

    return (
        <div>
            {/* THANH CÔNG CỤ */}
            <Row gutter={[8, 8]} style={{ marginBottom: 16 }}>
                <Col xs={24} sm={12} md={8} lg={6}>
                    <Input
                        placeholder="Tìm theo tên, SĐT, trạng thái..."
                        prefix={<SearchOutlined />}
                        value={search}
                        onChange={(e) => {
                            setSearch(e.target.value);
                            fetchOrders(1, pagination.pageSize, e.target.value);
                        }}
                        allowClear
                    />
                </Col>
            </Row>

            {/* BẢNG */}
            <Table
                loading={loading}
                columns={columns}
                dataSource={orders}
                rowKey="MaDH"
                bordered
                pagination={{
                    current: pagination.current,
                    pageSize: pagination.pageSize,
                    total: pagination.total,
                    showSizeChanger: true,
                    showTotal: (t) => `Tổng ${t} đơn hàng`,
                }}
                onChange={handleTableChange}
                scroll={{ x: "max-content" }}
            />

            {/* MODAL CHI TIẾT */}
            <Modal
                title="Chi tiết đơn hàng"
                open={openDetail}
                onCancel={() => {
                    setOpenDetail(false);
                    setSelectedOrder(null);
                }}
                footer={null}
                width={900}
            >
                {loadingDetail ? (
                    <div style={{ textAlign: "center", padding: "40px" }}>Đang tải...</div>
                ) : selectedOrder ? (
                    <div>
                        <Descriptions bordered column={1} style={{ marginBottom: 24 }}>
                            <Descriptions.Item label="Mã đơn hàng">{selectedOrder.MaDH}</Descriptions.Item>
                            <Descriptions.Item label="Trạng thái">
                                <Tag color={statusColors[selectedOrder.TrangThai] || "default"}>
                                    {selectedOrder.TrangThai}
                                </Tag>
                            </Descriptions.Item>
                            <Descriptions.Item label="Ngày đặt">
                                {new Date(selectedOrder.NgayDat).toLocaleString("vi-VN")}
                            </Descriptions.Item>
                            <Descriptions.Item label="Người nhận">
                                {selectedOrder.HoTenNguoiNhan}
                            </Descriptions.Item>
                            <Descriptions.Item label="Số điện thoại">
                                {selectedOrder.SoDTNguoiNhan}
                            </Descriptions.Item>
                            <Descriptions.Item label="Địa chỉ nhận hàng">
                                {selectedOrder.DiaChiNhanHang}
                            </Descriptions.Item>
                            <Descriptions.Item label="Tổng tiền">
                                {formatCurrency(selectedOrder.TongTien)}
                            </Descriptions.Item>
                            <Descriptions.Item label="Phương thức thanh toán">
                                {selectedOrder.PhuongThucThanhToan?.TenPTTT}
                            </Descriptions.Item>
                            <Descriptions.Item label="Khách hàng">
                                {selectedOrder.KhachHang
                                    ? `${selectedOrder.KhachHang.Ho} ${selectedOrder.KhachHang.Ten}`
                                    : "—"}
                            </Descriptions.Item>
                            {/* <Descriptions.Item label="Nhân viên xử lý">
                                {selectedOrder.NhanVien?.HoTen || "—"}
                            </Descriptions.Item> */}
                        </Descriptions>

                        {/* DANH SÁCH SẢN PHẨM */}
                        <div style={{ marginTop: 24 }}>
                            <h3 style={{ marginBottom: 16, fontSize:"16px" }}>Danh sách sản phẩm</h3>
                            <Table
                                dataSource={selectedOrder.ChiTietDonHangs || []}
                                rowKey={(record, index) => `${record.MaDH}-${record.MaSSM}-${index}`}
                                pagination={false}
                                bordered
                                columns={[
                                    {
                                        title: "Sản phẩm",
                                        key: "product",
                                        width: 300,
                                        render: (_, record) => {
                                            const sp = record.SanPhamSizeMau?.SanPham;
                                            const mau = record.SanPhamSizeMau?.Mau;
                                            const size = record.SanPhamSizeMau?.KichCo;
                                            const imgPath = record.SanPhamSizeMau?.HinhAnh || sp?.Mau || "no-image.png";
                                            return (
                                                <div style={{ display: "flex", gap: 12, alignItems: "center" }}>
                                                    <img
                                                        src={`http://127.0.0.1:3001/uploads/${imgPath}`}
                                                        alt={sp?.TenSP}
                                                        style={{
                                                            width: 60,
                                                            height: 60,
                                                            objectFit: "cover",
                                                            borderRadius: 6,
                                                            border: "1px solid #ddd",
                                                        }}
                                                    />
                                                    <div>
                                                        <div style={{ fontWeight: 500, marginBottom: 4 }}>
                                                            {sp?.TenSP || "—"}
                                                        </div>
                                                        <div style={{ fontSize: 12, color: "#666" }}>
                                                            {size?.TenKichCo && mau?.TenMau
                                                                ? `${size.TenKichCo} / ${mau.TenMau}`
                                                                : "—"}
                                                        </div>
                                                    </div>
                                                </div>
                                            );
                                        },
                                    },
                                    {
                                        title: "Đơn giá",
                                        dataIndex: "DonGiaMua",
                                        key: "DonGiaMua",
                                        align: "right",
                                        width: 120,
                                        render: (v) => formatCurrency(v),
                                    },
                                    {
                                        title: "Số lượng",
                                        dataIndex: "SoLuongMua",
                                        key: "SoLuongMua",
                                        align: "center",
                                        width: 100,
                                    },
                                    {
                                        title: "Thành tiền",
                                        key: "total",
                                        align: "right",
                                        width: 150,
                                        render: (_, record) =>
                                            formatCurrency(
                                                Number(record.DonGiaMua) * record.SoLuongMua
                                            ),
                                    },
                                ]}
                            />
                        </div>
                    </div>
                ) : (
                    <p>Không có dữ liệu</p>
                )}
            </Modal>

            {/* MODAL CẬP NHẬT TRẠNG THÁI */}
            <Modal
                title="Cập nhật trạng thái đơn hàng"
                open={statusModal}
                onCancel={() => setStatusModal(false)}
                onOk={handleUpdateStatus}
                okText="Lưu"
                cancelText="Hủy"
            >
                <Form layout="vertical" form={form}>
                    <Form.Item
                        name="TrangThai"
                        label="Trạng thái"
                        rules={[{ required: true, message: "Vui lòng chọn trạng thái" }]}
                    >
                        <Select
                            options={[
                                { value: "Chờ xử lý", label: "Chờ xử lý" },
                                { value: "Đang giao", label: "Đang giao" },
                                { value: "Hoàn thành", label: "Hoàn thành" },
                                { value: "Đã hủy", label: "Đã hủy" },
                            ]}
                        />
                    </Form.Item>
                </Form>
            </Modal>
        </div>
    );
}
