import DashboardLayout from "@/Layouts/DashboardLayout";
import { Head, router } from "@inertiajs/react";
import DataTable from "@/Components/Table/DataTable";
import Breadcrumbs from "@/Components/Layout/Breadcrumbs";
import { Button, Input, Tag, Dropdown, message, Modal } from "antd";
import {
    PopiconsEditLine,
    PopiconsEyeLine,
    PopiconsPlusLine,
    PopiconsEllipsisVerticalSolid,
    PopiconsBinLine,
    PopiconsFileDownloadLine,
} from "@popicons/react";
import { useEffect, useState } from "react";
import UbahStatusAgendaModal from "@/Components/Agenda/UbahStatusAgendaModal";
import ExportProductsModal from "@/Components/Product/ExportProductsModal";
import dayjs from "dayjs";
import "dayjs/locale/id"; // agar nama bulan dalam bahasa Indonesia
import { formatNumberId } from "@/Utils/formatNumberId";

export default function Products({
    products,
    success_message,
    error_message,
    auth,
}) {
    useEffect(() => {
        if (success_message) {
            message.success(success_message);
        }
        if (error_message) {
            message.error(error_message);
        }
    }, [success_message, error_message]);
    const { Search } = Input;

    const [searchTerm, setSearchTerm] = useState("");
    const onSearch = (value) => {
        setCurrentPage(1);
        setSearchTerm(value.toLowerCase());
    };
    const [statusOpen, setStatusOpen] = useState(false);
    const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);
    const [selectedProduct, setSelectedProduct] = useState(null);
    const breadcrumbItems = [
        { title: "Dashboard", href: "/dashboard" },
        { title: "Products" },
    ];
    const [showExportModal, setShowExportModal] = useState(false);

    const [currentPage, setCurrentPage] = useState(1);
    const [pageSize, setPageSize] = useState(10);

    const handleTableChange = (pagination) => {
        setCurrentPage(pagination.current);
        setPageSize(pagination.pageSize);
    };

    const handleView = (productId) => {
        if (!productId) {
            console.error("No agenda ID provided");
            return;
        }
        router.visit(route("products.show", productId));
    };

    const handleEdit = (productId) => {
        router.visit(route("products.edit", productId));
    };

    const showDeleteConfirm = (agenda) => {
        setSelectedProduct(agenda);
        setIsDeleteModalOpen(true);
    };

    const handleDelete = () => {
        console.log("Deleting product:", selectedProduct);
        router.delete(route("products.destroy", selectedProduct.id), {
            onSuccess: () => {
                message.success("Product deleted successfully");
                setIsDeleteModalOpen(false);
            },
            onError: () => {
                message.error("Failed to delete product");
            },
        });
    };

    dayjs.locale("id");

    const columns = [
        {
            title: "No",
            key: "index",
            render: (text, record, index) =>
                (currentPage - 1) * pageSize + index + 1,
        },
        {
            title: "Name",
            dataIndex: "name",
            key: "name",
            sorter: (a, b) => a.name.localeCompare(b.name),
        },
        {
            title: "Description",
            dataIndex: "description",
            key: "description",
        },
        {
            title: "Price",
            dataIndex: "price",
            key: "price",
            render: (text) => `${formatNumberId(text)}`,
        },
        { title: "Stock", dataIndex: "stock", key: "stocks" },
        {
            title: "Status",
            dataIndex: "stock",
            key: "status",
            render: (stock) => (
                <Tag color={stock > 0 ? "green" : "default"}>
                    {stock > 0 ? "Available" : "Out of Stock"}
                </Tag>
            ),
            sorter: (a, b) => {
                if (a.stock > 0 && b.stock <= 0) return -1;
                if (a.stock <= 0 && b.stock > 0) return 1;
                return 0;
            },
        },
        {
            title: "Created At",
            dataIndex: "created_at",
            key: "created_at",
            render: (text) => `${dayjs(text).format("DD MMMM YYYY HH:mm")}`,
        },
        {
            title: "Action",
            key: "action",
            fixed: "right",
            render: (_, record) => (
                <Dropdown
                    menu={{
                        items: [
                            {
                                key: "detail",
                                icon: <PopiconsEyeLine />,
                                label: "Product Detail",
                                onClick: () => handleView(record.id),
                            },
                            {
                                key: "edit",
                                icon: <PopiconsEditLine />,
                                label: "Edit Product",
                                onClick: () => handleEdit(record.id),
                            },
                            {
                                key: "delete",
                                icon: <PopiconsBinLine />,
                                label: "Delete Product",
                                danger: true,
                                onClick: () => showDeleteConfirm(record),
                            },
                        ],
                    }}
                    placement="bottomRight"
                    trigger={["click"]}
                >
                    <Button
                        type="text"
                        icon={<PopiconsEllipsisVerticalSolid />}
                    />
                </Dropdown>
            ),
        },
    ];

    return (
        <DashboardLayout>
            <Head title="Products" />
            <div>
                <div className="">
                    <div className="overflow-hidden bg-white shadow-sm sm:rounded-lg">
                        <div className="px-6 mb-4 pt-4">
                            <Breadcrumbs items={breadcrumbItems} />
                        </div>
                        <h1 className="px-6  text-gray-900 font-semibold text-2xl mt-4 mb-8">
                            Product Management
                        </h1>
                        <div className="px-6 mb-4 flex justify-between items-center">
                            <div className="flex-1 mr-4">
                                <Search
                                    placeholder="Search"
                                    allowClear
                                    style={{ width: 250 }}
                                    size="large"
                                    onSearch={onSearch}
                                />
                            </div>
                            <div className="flex items-center gap-4">
                                <Button
                                    size="large"
                                    icon={<PopiconsFileDownloadLine />}
                                    onClick={() => setShowExportModal(true)}
                                >
                                    Export
                                </Button>
                                <Button
                                    type="primary"
                                    size="large"
                                    icon={<PopiconsPlusLine />}
                                    onClick={() =>
                                        router.visit("/products/create")
                                    }
                                >
                                    Add Data
                                </Button>
                            </div>
                        </div>
                        <div className="px-6 mb-4">
                            <DataTable
                                dataSource={products.filter((item) =>
                                    item.name
                                        .toLowerCase()
                                        .includes(searchTerm),
                                )}
                                columns={columns}
                                pagination={{
                                    pageSize: pageSize,
                                    current: currentPage,
                                }}
                                onChange={handleTableChange}
                            />
                        </div>
                    </div>
                </div>
            </div>
            {statusOpen &&
                selectedProduct &&
                (auth.user.role === "admin" ||
                    auth.user.role === "superadmin") && (
                    <UbahStatusAgendaModal
                        data={selectedProduct}
                        visible={statusOpen}
                        menu={"agenda"}
                        onClose={() => setStatusOpen(false)}
                    />
                )}
            <Modal
                title="Konfirmasi Hapus Product"
                open={isDeleteModalOpen}
                onOk={handleDelete}
                onCancel={() => setIsDeleteModalOpen(false)}
                okText="Hapus"
                cancelText="Batal"
                okButtonProps={{ danger: true }}
            >
                <p>
                    Are you sure you want to delete the product{" "}
                    <strong>{selectedProduct?.name}</strong>?
                </p>
                <p className="text-gray-500 mt-2">
                    This action cannot be undone.
                </p>
            </Modal>
            {showExportModal && (
                <ExportProductsModal
                    visible={showExportModal}
                    onClose={() => setShowExportModal(false)}
                    // agenda={selectedProduct}
                    menu={"agenda"}
                    data={{}} // kosong karena ini untuk tambah, bukan edit
                />
            )}
        </DashboardLayout>
    );
}
