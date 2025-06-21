import { useEffect } from "react";
import { Head } from "@inertiajs/react";
import Breadcrumbs from "@/Components/Layout/Breadcrumbs";
import { Input, Space, Form, Button, InputNumber, message } from "antd";
import { router } from "@inertiajs/react";
import {
    PopiconsArrowLeftLine,
    PopiconsCheckLine,
    PopiconsReloadLine,
} from "@popicons/react";

export default function ProductForm({ product = null, type = "create" }) {
    const isEdit = type === "edit";
    const [form] = Form.useForm();

    const breadcrumbItems = [
        { title: "Dashboard", href: "/dashboard" },
        { title: "Products", href: "/products" },
        { title: isEdit ? "Edit Product" : "New Product" },
    ];

    const onClose = () => {
        router.visit("/products");
    };

    const onFinish = async (values) => {
        const formData = {
            name: values.name,
            description: values.description,
            price: values.price,
            stock: values.stock,
        };

        try {
            if (isEdit && product?.id) {
                router.put(route("products.update", product.id), formData, {
                    onSuccess: () => {
                        message.destroy();
                        message.success("Product berhasil diperbarui!");
                        onClose();
                    },
                    onError: (errors) => {
                        message.destroy();
                        message.error(
                            "Gagal memperbarui produk. Periksa input Anda.",
                        );
                        console.error(errors);
                    },
                });
            } else {
                router.post(route("products.store"), formData, {
                    onSuccess: () => {
                        form.resetFields();
                        message.destroy();
                        message.success("Product berhasil disimpan!");
                    },
                    onError: (errors) => {
                        message.destroy();
                        message.error(
                            "Gagal menyimpan produk. Periksa input Anda.",
                        );
                        console.error(errors);
                    },
                });
            }
        } catch (error) {
            message.error("Terjadi kesalahan. Silakan coba lagi.");
            console.error(error);
        }
    };

    useEffect(() => {
        console.log(product);
        if (isEdit && product) {
            form.setFieldsValue({
                name: product.name,
                description: product.description,
                price: product.price,
                stock: product.stock,
            });
        }
    }, [isEdit, product, form]);

    return (
        <>
            <Head title={isEdit ? "Edit Product" : "Create Product"} />

            <div className="overflow-hidden bg-white shadow-sm sm:rounded-lg">
                <div className="px-6 mb-4 pt-4">
                    <Breadcrumbs items={breadcrumbItems} />
                </div>
                <h1 className="px-6 text-gray-900 font-semibold text-2xl mt-4">
                    {isEdit ? "Edit Product" : "Create Product"}
                </h1>
                <div className="px-6 py-4">
                    <Form
                        form={form}
                        layout="vertical"
                        onFinish={onFinish}
                        autoComplete="off"
                    >
                        <Form.Item
                            name="name"
                            label="Nama Produk"
                            rules={[
                                {
                                    required: true,
                                    message: "Nama produk wajib diisi",
                                },
                            ]}
                        >
                            <Input
                                placeholder="Masukkan nama produk"
                                size="large"
                            />
                        </Form.Item>

                        <Form.Item
                            name="description"
                            label="Deskripsi"
                            rules={[
                                {
                                    required: true,
                                    message: "Deskripsi wajib diisi",
                                },
                            ]}
                        >
                            <Input.TextArea
                                rows={4}
                                placeholder="Masukkan deskripsi produk"
                                showCount
                                maxLength={1000}
                                autoSize={{ minRows: 3, maxRows: 6 }}
                                size="large"
                            />
                        </Form.Item>

                        <div className="flex gap-4">
                            <Form.Item
                                name="price"
                                label="Harga"
                                rules={[
                                    {
                                        required: true,
                                        message: "Harga wajib diisi",
                                    },
                                ]}
                                style={{ flex: 1 }}
                            >
                                <InputNumber
                                    style={{ width: "100%" }}
                                    min={0}
                                    step={1}
                                    size="large"
                                    onKeyPress={(e) => {
                                        // hanya izinkan 0–9, titik (.) dan koma (,)
                                        if (!/[0-9.,]/.test(e.key)) {
                                            e.preventDefault();
                                        }
                                    }}
                                    inputMode="numeric"
                                    prefix="Rp. "
                                    suffix=",-"
                                />
                            </Form.Item>
                            <Form.Item
                                name="stock"
                                label="Stok"
                                rules={[
                                    {
                                        required: true,
                                        message: "Stok wajib diisi",
                                    },
                                ]}
                                style={{ flex: 1 }}
                            >
                                <InputNumber
                                    style={{ width: "100%" }}
                                    min={0}
                                    size="large"
                                    onKeyPress={(e) => {
                                        if (!/[0-9.,]/.test(e.key)) {
                                            e.preventDefault();
                                        }
                                    }}
                                />
                            </Form.Item>
                        </div>

                        <Form.Item>
                            <div className="flex justify-between">
                                <Button size="large" onClick={onClose}>
                                    <PopiconsArrowLeftLine />
                                    Back
                                </Button>
                                <Space>
                                    <Button htmlType="reset" size="large">
                                        <PopiconsReloadLine />
                                        Reset
                                    </Button>
                                    <Button
                                        type="primary"
                                        htmlType="submit"
                                        size="large"
                                    >
                                        <PopiconsCheckLine
                                            size={20} // you can also pass size if supported
                                            color="##ffffff"
                                        />
                                        {isEdit ? "Update" : "Submit"}
                                    </Button>
                                </Space>
                            </div>
                        </Form.Item>
                    </Form>
                </div>
            </div>
        </>
    );
}
