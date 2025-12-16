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
    Rate,
} from "antd";
import {
    EditOutlined,
    DeleteOutlined,
    SearchOutlined,
    EyeOutlined,
} from "@ant-design/icons";
import { reviewApi } from "../../api/admin/reviewApi";

export default function Review() {
    const [reviews, setReviews] = useState([]);
    const [pagination, setPagination] = useState({
        current: 1,
        pageSize: 10,
        total: 0,
    });
    const [loading, setLoading] = useState(false);
    const [search, setSearch] = useState("");
    const [openDetail, setOpenDetail] = useState(false);
    const [openEdit, setOpenEdit] = useState(false);
    const [selected, setSelected] = useState(null);
    const [form] = Form.useForm();

    // === LẤY DANH SÁCH ĐÁNH GIÁ ===
    const fetchReviews = async (page = 1, limit = pagination.pageSize, searchValue = search) => {
        try {
            setLoading(true);
            const res = await reviewApi.getList(page, limit, searchValue);
            setReviews(res.data.data || []);
            const { total, page: current, limit: pageSize } = res.data.pagination;
            setPagination({ current, pageSize, total });
        } catch (err) {
            console.error(err);
            message.error("Không thể tải danh sách đánh giá");
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchReviews();
    }, [search]);

    // === CẬP NHẬT ĐÁNH GIÁ ===
    const handleSubmit = async () => {
        try {
            const values = await form.validateFields();
            await reviewApi.update(selected.MaSP, selected.MaKH, values);

            // Cập nhật cục bộ trong state để hiển thị ngay
            setReviews((prev) =>
                prev.map((r) =>
                    r.MaSP === selected.MaSP && r.MaKH === selected.MaKH
                        ? { ...r, ...values }
                        : r
                )
            );

            // Gọi lại API để đảm bảo đồng bộ với DB
            await fetchReviews(pagination.current);

            message.success("Cập nhật đánh giá thành công");
            setOpenEdit(false);
            setSelected(null);
            form.resetFields();
        } catch (err) {
            console.error(err);
            message.error("Lỗi khi cập nhật đánh giá");
        }
    };

    // === XOÁ ĐÁNH GIÁ ===
    const handleDelete = async (MaSP, MaKH) => {
        try {
            await reviewApi.delete(MaSP, MaKH);
            message.success("Đã xoá đánh giá");
            await fetchReviews(pagination.current);
        } catch {
            message.error("Không thể xoá đánh giá");
        }
    };

    // === CỘT BẢNG ===
    const columns = [
        { title: "Mã SP", dataIndex: "MaSP", key: "MaSP", align: "center", width: 80 },
        {
            title: "Sản phẩm",
            dataIndex: ["SanPham", "TenSP"],
            key: "TenSP",
            render: (v) => v || "—",
        },
        {
            title: "Khách hàng",
            key: "KhachHang",
            render: (_, r) =>
                r.KhachHang ? `${r.KhachHang.Ho} ${r.KhachHang.Ten}` : "—",
        },
        {
            title: "Email",
            dataIndex: ["KhachHang", "Email"],
            key: "Email",
            width: 200,
        },
        {
            title: "Số sao",
            dataIndex: "SoSao",
            key: "SoSao",
            render: (v) => <Rate disabled value={v} />,
            width: 200,
        },
        {
            title: "Bình luận",
            dataIndex: "BinhLuan",
            key: "BinhLuan",
            ellipsis: true,
        },
        {
            title: "Ngày tạo",
            dataIndex: "createdAt",
            key: "createdAt",
            width: 130,
            render: (v) =>
                new Date(v).toLocaleDateString("vi-VN", {
                    day: "2-digit",
                    month: "2-digit",
                    year: "numeric",
                }),
        },
        {
            title: "Hành động",
            key: "action",
            align: "center",
            width: 150,
            render: (_, record) => (
                <Space>
                    <Button
                        type="link"
                        icon={<EyeOutlined />}
                        onClick={() => {
                            setSelected(record);
                            setOpenDetail(true);
                        }}
                    />
                    {/* <Button
                        type="link"
                        icon={<EditOutlined />}
                        onClick={() => {
                            setSelected(record);
                            form.setFieldsValue({
                                SoSao: record.SoSao,
                                NX_KichThuoc: record.NX_KichThuoc,
                                NX_ChatLieu: record.NX_ChatLieu,
                                BinhLuan: record.BinhLuan,
                            });
                            setOpenEdit(true);
                        }}
                    /> */}
                    <Popconfirm
                        title="Xoá đánh giá này?"
                        onConfirm={() => handleDelete(record.MaSP, record.MaKH)}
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
                        placeholder="Tìm theo sản phẩm hoặc khách hàng..."
                        prefix={<SearchOutlined />}
                        value={search}
                        onChange={(e) => {
                            setSearch(e.target.value);
                            fetchReviews(1, pagination.pageSize, e.target.value);
                        }}
                        allowClear
                    />
                </Col>
            </Row>

            {/* BẢNG */}
            <Table
                loading={loading}
                columns={columns}
                dataSource={reviews}
                rowKey={(r) => `${r.MaSP}-${r.MaKH}`}
                bordered
                pagination={{
                    current: pagination.current,
                    pageSize: pagination.pageSize,
                    total: pagination.total,
                    showSizeChanger: true,
                    showTotal: (t) => `Tổng ${t} đánh giá`,
                }}
                onChange={(pager) => fetchReviews(pager.current, pager.pageSize)}
                scroll={{ x: "max-content" }}
            />

            {/* MODAL CHI TIẾT */}
            <Modal
                title="Chi tiết đánh giá"
                open={openDetail}
                onCancel={() => setOpenDetail(false)}
                footer={null}
                width={600}
            >
                {selected ? (
                    <>
                        <p><b>Sản phẩm:</b> {selected.SanPham?.TenSP}</p>
                        <p>
                            <b>Khách hàng:</b>{" "}
                            {selected.KhachHang
                                ? `${selected.KhachHang.Ho} ${selected.KhachHang.Ten}`
                                : "—"}
                        </p>
                        <p><b>Email:</b> {selected.KhachHang?.Email}</p>
                        <p><b>Số sao:</b> <Rate disabled value={selected.SoSao} /></p>
                        <p><b>Nhận xét kích thước:</b> {selected.NX_KichThuoc || "—"}</p>
                        <p><b>Nhận xét chất liệu:</b> {selected.NX_ChatLieu || "—"}</p>
                        <p><b>Bình luận:</b> {selected.BinhLuan || "—"}</p>
                        <p>
                            <b>Ngày tạo:</b>{" "}
                            {new Date(selected.createdAt).toLocaleString("vi-VN")}
                        </p>
                    </>
                ) : (
                    <p>Không có dữ liệu</p>
                )}
            </Modal>

            {/* MODAL CHỈNH SỬA */}
            <Modal
                title="Chỉnh sửa đánh giá"
                open={openEdit}
                onCancel={() => {
                    setOpenEdit(false);
                    setSelected(null);
                    form.resetFields();
                }}
                onOk={handleSubmit}
                okText="Lưu"
                cancelText="Hủy"
            >
                <Form layout="vertical" form={form}>
                    <Form.Item name="SoSao" label="Số sao" rules={[{ required: true }]}>
                        <Rate />
                    </Form.Item>
                    <Form.Item name="NX_KichThuoc" label="Nhận xét kích thước">
                        <Input placeholder="Nhận xét về kích thước sản phẩm" />
                    </Form.Item>
                    <Form.Item name="NX_ChatLieu" label="Nhận xét chất liệu">
                        <Input placeholder="Nhận xét về chất liệu sản phẩm" />
                    </Form.Item>
                    <Form.Item name="BinhLuan" label="Bình luận">
                        <Input.TextArea rows={3} placeholder="Nhập bình luận..." />
                    </Form.Item>
                </Form>
            </Modal>
        </div>
    );
}
