import { useEffect, useState } from "react";
import {
    Card, Col, Row, Statistic, Typography, message, Modal, Table, DatePicker, Space
} from "antd";
import {
    ShoppingCartOutlined, UserOutlined, DollarOutlined, TagsOutlined,
} from "@ant-design/icons";
import {
    BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip,
    ResponsiveContainer, PieChart, Pie, Cell, Legend
} from "recharts";
import { dashboardApi } from "../../api/admin/dashboardApi";

const { Title } = Typography;
const { RangePicker } = DatePicker;
const COLORS = ["#1890ff", "#13c2c2", "#ffc53d", "#ff7a45", "#eb2f96", "#52c41a"];

export default function Dashboard() {
    const [summary, setSummary] = useState({});
    const [salesData, setSalesData] = useState([]);
    const [categoryData, setCategoryData] = useState([]);
    const [monthDetails, setMonthDetails] = useState([]);
    const [openDetail, setOpenDetail] = useState(false);
    const [selectedMonth, setSelectedMonth] = useState(null);
    const [dateRange, setDateRange] = useState(null);
    const [loading, setLoading] = useState(false);

    const fetchDashboard = async (filters = {}) => {
        try {
            setLoading(true);
            const res = await dashboardApi.getSummary(filters);
            const data = res.data;
            setSummary(data.summary);
            setSalesData(
                data.salesByMonth.map((r) => ({
                    month: `T${r.month}`,
                    revenue: Number(r.revenue),
                    orders: Number(r.orders),
                }))
            );
            setCategoryData(data.categoryDistribution);
        } catch {
            message.error("Không thể tải dữ liệu dashboard");
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        // Lần đầu load toàn bộ dữ liệu (không lọc)
        fetchDashboard();
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, []);

    const handleRangeChange = (values) => {
        setDateRange(values);
        if (!values || values.length === 0) {
            // Không chọn gì -> quay về toàn bộ dữ liệu
            fetchDashboard();
            return;
        }
        const [start, end] = values;
        fetchDashboard({
            from: start.format("YYYY-MM-DD"),
            to: end.format("YYYY-MM-DD"),
        });
    };

    const handleMonthClick = async (month) => {
        try {
            const res = await dashboardApi.getMonthDetail(month);
            setMonthDetails(res.data);
            setSelectedMonth(month);
            setOpenDetail(true);
        } catch {
            message.error("Không thể tải chi tiết tháng");
        }
    };

    return (
        <div style={{ background: "#f5f7fa", minHeight: "100vh" }}>
            <Row justify="space-between" align="middle" style={{ marginBottom: 16 }}>
                <Col>
                    <Title level={3}>Thống kê tổng quan</Title>
                </Col>
                <Col>
                    <Space>
                        <span>Khoảng thời gian:</span>
                        <RangePicker
                            value={dateRange}
                            onChange={handleRangeChange}
                            format="DD/MM/YYYY"
                            allowClear
                        />
                    </Space>
                </Col>
            </Row>

            <Row gutter={[24, 24]}>
                <Col xs={24} sm={12} md={6}>
                    <Card bordered={false} loading={loading}>
                        <Statistic title="Tổng đơn hàng" value={summary.totalOrders} prefix={<ShoppingCartOutlined />} />
                    </Card>
                </Col>
                <Col xs={24} sm={12} md={6}>
                    <Card bordered={false} loading={loading}>
                        <Statistic title="Tổng doanh thu" value={summary.totalRevenue?.toLocaleString("vi-VN")} suffix="₫" prefix={<DollarOutlined />} />
                    </Card>
                </Col>
                <Col xs={24} sm={12} md={6}>
                    <Card bordered={false} loading={loading}>
                        <Statistic title="Sản phẩm" value={summary.totalProducts} prefix={<TagsOutlined />} />
                    </Card>
                </Col>
                <Col xs={24} sm={12} md={6}>
                    <Card bordered={false} loading={loading}>
                        <Statistic title="Khách hàng" value={summary.totalCustomers} prefix={<UserOutlined />} />
                    </Card>
                </Col>
            </Row>
            {/* BIỂU ĐỒ DOANH THU & ĐƠN HÀNG */}
            <Row gutter={[24, 24]} style={{ marginTop: 32 }}>
                <Col xs={24} md={16}>
                    <Card title="Doanh thu theo tháng (click để xem chi tiết)">
                        <ResponsiveContainer width="100%" height={320}>
                            <BarChart data={salesData} onClick={(data) => handleMonthClick(Number(data?.activeLabel?.replace("T", "")))}>
                                <CartesianGrid strokeDasharray="3 3" />
                                <XAxis dataKey="month" />
                                <YAxis tickFormatter={(v) => `${v / 1_000_000}tr`} />
                                <Tooltip formatter={(v) => `${v.toLocaleString("vi-VN")} ₫`} />
                                <Bar dataKey="revenue" fill="#1890ff" barSize={40} radius={[6, 6, 0, 0]} />
                            </BarChart>
                        </ResponsiveContainer>
                    </Card>
                </Col>

                <Col xs={24} md={8}>
                    <Card title="Phân bố danh mục sản phẩm">
                        <ResponsiveContainer width="100%" height={320}>
                            <PieChart>
                                <Pie data={categoryData} dataKey="value" nameKey="name" outerRadius={100} label>
                                    {categoryData.map((_, i) => (
                                        <Cell key={i} fill={COLORS[i % COLORS.length]} />
                                    ))}
                                </Pie>
                                <Tooltip />
                                <Legend verticalAlign="bottom" />
                            </PieChart>
                        </ResponsiveContainer>
                    </Card>
                </Col>
            </Row>

            <Modal
                open={openDetail}
                title={`Chi tiết tháng ${selectedMonth}`}
                footer={null}
                onCancel={() => setOpenDetail(false)}
            >
                <Table
                    dataSource={monthDetails}
                    rowKey="day"
                    columns={[
                        { title: "Ngày", dataIndex: "day", align: "center" },
                        { title: "Đơn hàng", dataIndex: "orders", align: "center" },
                        {
                            title: "Doanh thu (₫)",
                            dataIndex: "revenue",
                            align: "right",
                            render: (v) => v.toLocaleString("vi-VN"),
                        },
                    ]}
                    pagination={false}
                />
            </Modal>
        </div>
    );
}
