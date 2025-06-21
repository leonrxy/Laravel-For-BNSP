import DashboardLayout from "@/Layouts/DashboardLayout";
import { Form, Input, Button } from "antd";
import { useForm } from "@inertiajs/react";

export default function EditProfile({ user }) {
    const { data, setData, patch, processing, errors } = useForm({
        name: user.name || "",
        email: user.email || "",
        role: "user",
    });

    const submit = () => {
        patch(route("profile.update"));
    };

    return (
        <DashboardLayout>
            <div className="max-w-7xl mx-auto py-6 sm:px-6 lg:px-8">
                <h1 className="text-2xl font-semibold text-gray-900">
                    Edit Profile
                </h1>
                <p className="mt-2 text-sm text-gray-600">
                    Update your profile information below.
                </p>
                <div className="py-6">
                    <Form layout="vertical" onFinish={submit}>
                        <Form.Item
                            label="Nama Lengkap"
                            validateStatus={errors.name && "error"}
                            help={errors.name}
                            style={{ width: "100%" }}
                        >
                            <Input
                                value={data.name}
                                onChange={(e) =>
                                    setData("name", e.target.value)
                                }
                                size="large"
                                disabled={true}
                            />
                        </Form.Item>
                        <Form.Item
                            label="Email"
                            validateStatus={errors.email && "error"}
                            help={errors.email}
                            style={{ width: "100%" }}
                        >
                            <Input
                                value={data.email}
                                onChange={(e) =>
                                    setData("email", e.target.value)
                                }
                                size="large"
                                disabled={true}
                            />
                        </Form.Item>

                        <Button
                            type="primary"
                            htmlType="submit"
                            loading={processing}
                        >
                            Simpan
                        </Button>
                    </Form>
                </div>
                {/* Include the form component here */}
            </div>
        </DashboardLayout>
    );
}
