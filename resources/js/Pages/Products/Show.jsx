// import { useEffect } from "react";
import DashboardLayout from "@/Layouts/DashboardLayout";
import { Head, router } from "@inertiajs/react";
import Breadcrumbs from "@/Components/Layout/Breadcrumbs";
import { Descriptions, Button, Space } from "antd";
import { PopiconsArrowLeftLine, PopiconsEditPencilLine } from "@popicons/react";
import dayjs from "dayjs";
import { formatNumberId } from "@/Utils/formatNumberId";

export default function Show({ product }) {
    const breadcrumbItems = [
        { title: "Beranda", href: "/dashboard" },
        { title: "Product", href: "/product" },
        { title: "Detail Product" },
    ];

    const formattedProduct = {
        name: product.name,
        description: product.description,
        price: product.price,
        stock: product.stock,
        created_at: dayjs(product.created_at).format("DD MMMM YYYY HH:mm"),
        updated_at: dayjs(product.updated_at).format("DD MMMM YYYY HH:mm"),
    };

    const onClose = () => {
        router.visit(route("products.index"));
    };

    const handleEdit = () => {
        router.visit(route("products.edit", product.id));
    };

    return (
        <DashboardLayout>
            <Head title="Detail Product" />

            <div className="overflow-hidden bg-white shadow-sm sm:rounded-lg">
                <div className="px-6 mb-4 pt-4">
                    <Breadcrumbs items={breadcrumbItems} />
                </div>
                <h1 className="px-6 text-gray-900 font-semibold text-2xl mt-4">
                    Detail Product
                </h1>
                <div className="px-6 py-4">
                    <Descriptions
                        bordered
                        column={1}
                        labelStyle={{
                            width: "200px",
                            fontWeight: 500,
                            fontSize: "16px",
                        }}
                    >
                        <Descriptions.Item label="Product Name">
                            {formattedProduct.name}
                        </Descriptions.Item>
                        <Descriptions.Item label="Product Description">
                            {formattedProduct.description}
                        </Descriptions.Item>
                        <Descriptions.Item label="Price">
                            {formatNumberId(formattedProduct.price)}
                        </Descriptions.Item>
                        <Descriptions.Item label="Stock">
                            {formattedProduct.stock}
                        </Descriptions.Item>
                        <Descriptions.Item label="Created At">
                            {formattedProduct.created_at}
                        </Descriptions.Item>
                        <Descriptions.Item label="Updated At">
                            {formattedProduct.updated_at}
                        </Descriptions.Item>
                    </Descriptions>
                </div>
                <div className="px-6 py-4">
                    <Space>
                        <Button size="large" onClick={onClose}>
                            <PopiconsArrowLeftLine />
                            Back
                        </Button>
                        <Button
                            type="primary"
                            size="large"
                            icon={<PopiconsEditPencilLine />}
                            onClick={handleEdit}
                        >
                            Edit Data
                        </Button>
                    </Space>
                </div>
            </div>
        </DashboardLayout>
    );
}
