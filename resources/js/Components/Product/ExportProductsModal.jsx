import { useState, useEffect } from "react";
import { Modal, Button, Form, notification, Divider } from "antd";
import dayjs from "dayjs";
import { useWatch } from "antd/es/form/Form";
import axios from "axios";

const ExportProductsModal = ({ visible, onClose }) => {
    const [form] = Form.useForm();
    const [loading, setLoading] = useState(false);
    const [generatedImage, setGeneratedImage] = useState(null);

    const selectedFormat = useWatch("format", form);

    useEffect(() => {
        if (visible) {
            form.resetFields();
            setGeneratedImage(null);
        }
    }, [form, visible]);

    const handleSubmit = async (values) => {
        setLoading(true);
        try {
            if (values.format === "pdf" || values.format === "xlsx") {
                const url = route("products.export", { format: values.format });
                const res = await axios.get(url, {
                    responseType: "blob",
                });
                // Tentukan MIME type
                const mime =
                    values.format === "pdf"
                        ? "application/pdf"
                        : "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet";

                const blob = new Blob([res.data], { type: mime });
                const fileName = `products-${dayjs().format("DD-MM-YYYY")}.${values.format}`;

                const link = document.createElement("a");
                link.href = URL.createObjectURL(blob);
                link.download = fileName;
                document.body.appendChild(link);
                link.click();
                link.remove();
                notification.success({
                    message: "File downloaded successfully",
                    description: `File successfully downloaded as ${fileName}`,
                });
                onClose();
            }
        } catch (error) {
            notification.error({
                message: "Export Failed",
                description: error.response?.data?.message || error.message,
            });
        } finally {
            setLoading(false);
        }
    };

    // Menambahkan PNG ke opsi format
    const options = [
        { label: "XLSX", value: "xlsx" },
        { label: "PDF", value: "pdf" },
    ];

    return (
        <Modal
            title="Export Products"
            visible={visible}
            onCancel={onClose}
            footer={[
                <Button key="cancel" onClick={onClose}>
                    Batal
                </Button>,
                <Button
                    key="submit"
                    type="primary"
                    loading={loading}
                    onClick={() => form.submit()}
                >
                    Download
                </Button>,
            ]}
            width={generatedImage ? 850 : 400} // Memperlebar modal saat ada gambar
        >
            <Form
                layout="vertical"
                form={form}
                initialValues={{
                    date: dayjs(),
                }}
                onFinish={handleSubmit}
            >
                <Divider className="bg-gray-300" />

                <Form.Item
                    name="format"
                    label="Format"
                    rules={[{ required: true }]}
                >
                    <div className="flex gap-4">
                        {options.map((option) => (
                            <button
                                type="button"
                                key={option.value}
                                onClick={() => {
                                    form.setFieldValue("format", option.value);
                                    setGeneratedImage(null); // Reset gambar saat format berubah
                                }}
                                className={`px-4 py-2 rounded-md border transition-all duration-150 ${
                                    selectedFormat === option.value
                                        ? "border-blue-500 bg-blue-50 text-blue-600"
                                        : "border-gray-300 bg-white text-gray-700"
                                }`}
                            >
                                <div className="flex items-center justify-center gap-2">
                                    {option.label}
                                </div>
                            </button>
                        ))}
                    </div>
                </Form.Item>
            </Form>
        </Modal>
    );
};

export default ExportProductsModal;
