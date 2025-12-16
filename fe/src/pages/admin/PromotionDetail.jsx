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
} from "antd";
import {
    PlusOutlined,
    DeleteOutlined,
    SearchOutlined,
} from "@ant-design/icons";
import { promotionDetailApi } from "../../api/admin/promotionDetailApi";
import { promotionApi } from "../../api/admin/promotionApi";
import { productApi } from "../../api/admin/productApi";

export default function PromotionDetail() {
    const [details, setDetails] = useState([]);
    const [promotions, setPromotions] = useState([]);
    const [products, setProducts] = useState([]);
    const [pagination, setPagination] = useState({
        current: 1,
        pageSize: 10,
        total: 0,
    });
    const [loading, setLoading] = useState(false);
    const [open, setOpen] = useState(false);
    const [form] = Form.useForm();
    const [search, setSearch] = useState("");

    // === LẤY DANH SÁCH CHI TIẾT ===
    const fetchDetails = async (page = 1, limit = pagination.pageSize, searchValue = search) => {
        try {
            setLoading(true);
            const res = await promotionDetailApi.getList(page, limit, searchValue);
            setDetails(res.data.data || []);
            const { total, page: current, limit: pageSize } = res.data.pagination;
            setPagination({ current, pageSize, total });
        } catch (err) {
            console.error(err);
            message.error("Không thể tải danh sách chi tiết khuyến mãi");
        } finally {
            setLoading(false);
        }
    };

    // === LẤY DANH SÁCH KHUYẾN MÃI VÀ SẢN PHẨM ===
    const fetchPromotions = async () => {
        try {
            const res = await promotionApi.getAll?.() || await promotionApi.getList(1, 9999, "");
            setPromotions(res.data.promotions || res.data.data || []);
        } catch {
            message.error("Không thể tải danh sách khuyến mãi");
        }
    };

    const fetchProducts = async () => {
        try {
            const res = await productApi.getAll();
            setProducts(res.data.products || res.data || []);
        } catch {
            message.error("Không thể tải danh sách sản phẩm");
        }
    };

    useEffect(() => {
        fetchPromotions();
        fetchProducts();
        fetchDetails();
    }, []);

    useEffect(() => {
        const timer = setTimeout(() => fetchDetails(1, pagination.pageSize, search), 400);
        return () => clearTimeout(timer);
    }, [search]);

    // === THÊM NHIỀU SẢN PHẨM VÀO KHUYẾN MÃI ===
    const handleSubmit = async () => {
        try {
            const values = await form.validateFields(); // { MaKM, MaSPs }
            await promotionDetailApi.create(values);
            message.success("Thêm sản phẩm vào khuyến mãi thành công");
            setOpen(false);
            form.resetFields();
            fetchDetails(pagination.current);
        } catch (err) {
            console.error(err);
            message.error(err?.response?.data?.message || "Lỗi khi thêm chi tiết khuyến mãi");
        }
    };

    // === XOÁ LIÊN KẾT ===
    const handleDelete = async (MaKM, MaSP) => {
        try {
            await promotionDetailApi.delete(MaKM, MaSP);
            message.success("Đã xoá chi tiết khuyến mãi");
            const remain = details.length - 1;
            const newPage =
                remain === 0 && pagination.current > 1
                    ? pagination.current - 1
                    : pagination.current;
            fetchDetails(newPage);
        } catch {
            message.error("Không thể xoá chi tiết khuyến mãi");
        }
    };

    const columns = [
        {
            title: "Mã KM",
            dataIndex: "MaKM",
            key: "MaKM",
            align: "center",
            width: 90,
            render: (_, r) => r.KhuyenMai?.MaKM || "—",
        },
        {
            title: "Tên chương trình",
            dataIndex: "KhuyenMai",
            key: "KhuyenMai",
            render: (v) => v?.TenChuongTrinh || "—",
        },
        {
            title: "Mã SP",
            dataIndex: "MaSP",
            key: "MaSP",
            align: "center",
            width: 90,
            render: (_, r) => r.SanPham?.MaSP || "—",
        },
        {
            title: "Tên sản phẩm",
            dataIndex: "SanPham",
            key: "SanPham",
            render: (v) => v?.TenSP || "—",
        },
        {
            title: "Hành động",
            key: "action",
            align: "center",
            width: 120,
            render: (_, record) => (
                <Popconfirm
                    title="Xoá liên kết này?"
                    onConfirm={() => handleDelete(record.MaKM, record.MaSP)}
                >
                    <Button danger type="link" icon={<DeleteOutlined />} />
                </Popconfirm>
            ),
        },
    ];

    const handleTableChange = (pager) => {
        fetchDetails(pager.current, pager.pageSize);
    };

    return (
        <div>
            {/* THANH CÔNG CỤ */}
            <Row gutter={[8, 8]} style={{ marginBottom: 16 }}>
                <Col xs={24} sm={12} md={8} lg={6}>
                    <Input
                        placeholder="Tìm theo tên sản phẩm..."
                        prefix={<SearchOutlined />}
                        value={search}
                        onChange={(e) => setSearch(e.target.value)}
                        allowClear
                    />
                </Col>
                <Col xs={24} sm={12} md={8} lg={4}>
                    <Button
                        type="primary"
                        icon={<PlusOutlined />}
                        onClick={() => setOpen(true)}
                        block
                    >
                        Thêm sản phẩm
                    </Button>
                </Col>
            </Row>

            {/* BẢNG CHI TIẾT */}
            <Table
                loading={loading}
                columns={columns}
                dataSource={details}
                rowKey={(r) => `${r.MaKM}-${r.MaSP}`}
                bordered
                pagination={{
                    current: pagination.current,
                    pageSize: pagination.pageSize,
                    total: pagination.total,
                    showSizeChanger: true,
                    showTotal: (t) => `Tổng ${t} chi tiết`,
                }}
                onChange={handleTableChange}
                scroll={{ x: "max-content" }}
            />

            {/* MODAL THÊM MỚI */}
            <Modal
                title="Thêm sản phẩm vào khuyến mãi"
                open={open}
                onCancel={() => {
                    setOpen(false);
                    form.resetFields();
                }}
                onOk={handleSubmit}
                okText="Lưu"
                cancelText="Hủy"
                destroyOnHide
            >
                <Form layout="vertical" form={form}>
                    <Form.Item
                        name="MaKM"
                        label="Chương trình khuyến mãi"
                        rules={[{ required: true, message: "Chọn khuyến mãi" }]}
                    >
                        <Select
                            placeholder="Chọn chương trình"
                            options={promotions.map((p) => ({
                                value: p.MaKM,
                                label: p.TenChuongTrinh,
                            }))}
                        />
                    </Form.Item>

                    <Form.Item
                        name="MaSPs"
                        label="Sản phẩm áp dụng"
                        rules={[{ required: true, message: "Chọn ít nhất 1 sản phẩm" }]}
                    >
                        <Select
                            mode="multiple"
                            placeholder="Chọn sản phẩm"
                            maxTagCount="responsive"
                            options={products.map((p) => ({
                                value: p.MaSP,
                                label: p.TenSP,
                            }))}
                        />
                    </Form.Item>
                </Form>
            </Modal>
        </div>
    );
}
