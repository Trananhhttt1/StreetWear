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
    Select
} from "antd";
import {
    PlusOutlined,
    EditOutlined,
    DeleteOutlined,
    SearchOutlined,
} from "@ant-design/icons";
import { categoryApi } from "../../api/admin/categoryApi";

export default function Category() {
    const [categories, setCategories] = useState([]);
    const [allCategories, setAllCategories] = useState([]); // dùng cho select cha
    const [pagination, setPagination] = useState({
        current: 1,
        pageSize: 10,
        total: 0,
    });
    const [loading, setLoading] = useState(false);
    const [open, setOpen] = useState(false);
    const [editing, setEditing] = useState(null);
    const [form] = Form.useForm();
    const [search, setSearch] = useState("");

    // === LẤY TẤT CẢ DM CHA ===
    const fetchAllCats = async () => {
        try {
            const res = await categoryApi.getAll();
            setAllCategories(res.data.categories || []);
        } catch (err) {
            console.error(err);
        }
    };

    // === GỌI LIST DANH MỤC PHÂN TRANG ===
    const fetchCategories = async (page = 1, limit = pagination.pageSize, searchValue = search) => {
        try {
            setLoading(true);
            const res = await categoryApi.getList(page, limit, searchValue);

            setCategories(res.data.data || []);
            const { total, page: current, limit: pageSize } = res.data.pagination;
            setPagination({ current, pageSize, total });
        } catch (err) {
            console.error(err);
            message.error("Không thể tải danh mục");
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchCategories();
        fetchAllCats();
    }, [search]);

    // === AUTO FILL FORM KHI EDIT ===
    useEffect(() => {
        if (open && editing) {
            form.setFieldsValue({
                TenDM: editing.TenDM,
                DanhMucCha: editing.DanhMucCha || null
            });
        } else {
            form.resetFields();
        }
    }, [open, editing, form]);

    // === SUBMIT (THÊM / SỬA) ===
    const handleSubmit = async () => {
        try {
            const values = await form.validateFields();

            // nếu chọn NULL thì gửi null
            const payload = {
                TenDM: values.TenDM,
                DanhMucCha: values.DanhMucCha || null,
            };

            if (editing) {
                await categoryApi.update(editing.MaDM, payload);
                message.success("Cập nhật danh mục thành công");
            } else {
                await categoryApi.create(payload);
                message.success("Thêm danh mục mới thành công");
            }

            setOpen(false);
            setEditing(null);
            form.resetFields();
            fetchCategories(pagination.current);
            fetchAllCats();
        } catch (err) {
            console.error(err);
            message.error("Lỗi khi lưu danh mục");
        }
    };

    // === XOÁ ===
    const handleDelete = async (id) => {
        try {
            await categoryApi.delete(id);
            message.success("Đã xoá danh mục");
            fetchCategories(pagination.current);
            fetchAllCats();
        } catch {
            message.error("Không thể xoá danh mục");
        }
    };

    // === PHÂN TRANG ===
    const handleTableChange = (pager) => {
        fetchCategories(pager.current, pager.pageSize);
    };

    const columns = [
        { title: "Mã DM", dataIndex: "MaDM", width: 100, align: "center" },

        { title: "Tên danh mục", dataIndex: "TenDM" },

        {
            title: "Danh mục cha",
            dataIndex: "DanhMucCha",
            render: (id) => {
                if (!id) return "—";
                const found = allCategories.find((c) => c.MaDM === id);
                return found ? found.TenDM : "—";
            },
            width: 180,
        },

        {
            title: "Ngày tạo",
            dataIndex: "createdAt",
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
            align: "center",
            width: 130,
            render: (_, record) => (
                <Space>
                    <Button
                        type="link"
                        icon={<EditOutlined />}
                        onClick={() => {
                            setEditing(record);
                            setOpen(true);
                        }}
                    />
                    <Popconfirm
                        title="Xoá danh mục này?"
                        onConfirm={() => handleDelete(record.MaDM)}
                    >
                        <Button danger type="link" icon={<DeleteOutlined />} />
                    </Popconfirm>
                </Space>
            ),
        },
    ];

    return (
        <div>
            {/* THANH TÌM KIẾM / THÊM */}
            <Row gutter={[8, 8]} style={{ marginBottom: 16 }}>
                <Col xs={24} sm={12} md={8} lg={6}>
                    <Input
                        placeholder="Tìm theo tên danh mục..."
                        prefix={<SearchOutlined />}
                        value={search}
                        onChange={(e) => {
                            setSearch(e.target.value);
                            fetchCategories(1, pagination.pageSize, e.target.value);
                        }}
                        allowClear
                    />
                </Col>

                <Col xs={24} sm={12} md={8} lg={4}>
                    <Button
                        type="primary"
                        icon={<PlusOutlined />}
                        onClick={() => {
                            setEditing(null);
                            setOpen(true);
                        }}
                        block
                    >
                        Thêm danh mục
                    </Button>
                </Col>
            </Row>

            {/* BẢNG */}
            <Table
                loading={loading}
                columns={columns}
                dataSource={categories}
                rowKey="MaDM"
                bordered
                pagination={{
                    current: pagination.current,
                    pageSize: pagination.pageSize,
                    total: pagination.total,
                    showSizeChanger: true,
                    showTotal: (t) => `Tổng ${t} danh mục`,
                }}
                onChange={handleTableChange}
                scroll={{ x: "max-content" }}
            />

            {/* MODAL THÊM / SỬA */}
            <Modal
                title={editing ? "Chỉnh sửa danh mục" : "Thêm danh mục mới"}
                open={open}
                onCancel={() => {
                    setOpen(false);
                    setEditing(null);
                    form.resetFields();
                }}
                onOk={handleSubmit}
                okText="Lưu"
                cancelText="Hủy"
                destroyOnHide
            >
                <Form form={form} layout="vertical">
                    <Form.Item
                        name="TenDM"
                        label="Tên danh mục"
                        rules={[{ required: true, message: "Vui lòng nhập tên danh mục" }]}
                    >
                        <Input placeholder="Nhập tên danh mục" />
                    </Form.Item>

                    <Form.Item name="DanhMucCha" label="Danh mục cha">
                        <Select
                            allowClear
                            placeholder="Chọn danh mục cha (nếu có)"
                        >
                            {allCategories.map((dm) => (
                                <Select.Option key={dm.MaDM} value={dm.MaDM}>
                                    {dm.TenDM}
                                </Select.Option>
                            ))}
                        </Select>
                    </Form.Item>
                </Form>
            </Modal>
        </div>
    );
}
