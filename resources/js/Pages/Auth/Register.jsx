import { Head, Link, useForm } from "@inertiajs/react";
import { Form, Input, Button } from "antd";

export default function Register({ status }) {
    const { data, setData, post, processing, errors } = useForm({
        name: "",
        email: "",
        username: "",
        password: "",
        password_confirmation: "",
    });

    const [form] = Form.useForm();

    const handleValuesChange = (changed) => {
        const key = Object.keys(changed)[0];
        setData(key, changed[key]);
    };

    const handleFinish = () => {
        post(route("register"), {});
    };

    return (
        <div className="flex min-h-screen flex-col items-center bg-gray-100 pt-6 sm:justify-center sm:pt-0">
            <div className="mt-6 w-full overflow-hidden bg-white px-6 py-4 shadow-md sm:max-w-lg sm:rounded-xl">
                <Head title="Register" />

                <div className="w-full max-w-md mx-auto">
                    <div className="text-center mb-6">
                        <h1 className="text-3xl font-bold text-[#0D9488]">
                            REGISTER
                        </h1>
                    </div>

                    {status && (
                        <div className="mb-4 text-sm font-medium text-green-600 p-4 bg-green-50 rounded-md">
                            {status}
                        </div>
                    )}

                    <Form
                        form={form}
                        layout="vertical"
                        initialValues={data}
                        onValuesChange={(_changed) =>
                            handleValuesChange(_changed)
                        }
                        onFinish={handleFinish}
                    >
                        <Form.Item
                            label="Nama Lengkap"
                            name="name"
                            rules={[
                                { required: true, message: "Nama wajib diisi" },
                            ]}
                            help={errors.name}
                            validateStatus={errors.name ? "error" : ""}
                        >
                            <Input
                                size="large"
                                placeholder="Masukkan nama anda"
                                autoComplete="name"
                            />
                        </Form.Item>

                        <Form.Item
                            label="Email"
                            name="email"
                            rules={[
                                {
                                    required: true,
                                    message: "Email wajib diisi",
                                },
                            ]}
                            help={errors.email}
                            validateStatus={errors.email ? "error" : ""}
                        >
                            <Input
                                size="large"
                                type="email"
                                placeholder="Masukkan email anda"
                                autoComplete="username"
                            />
                        </Form.Item>

                        <Form.Item
                            label="Username"
                            name="username"
                            rules={[
                                {
                                    required: true,
                                    message: "Username wajib diisi",
                                },
                            ]}
                            help={errors.username}
                            validateStatus={errors.username ? "error" : ""}
                        >
                            <Input
                                size="large"
                                type="text"
                                placeholder="Masukkan username anda"
                                autoComplete="username"
                            />
                        </Form.Item>

                        <Form.Item
                            label="Password"
                            name="password"
                            rules={[
                                {
                                    required: true,
                                    message: "Password wajib diisi",
                                },
                            ]}
                            help={errors.password}
                            validateStatus={errors.password ? "error" : ""}
                        >
                            <Input.Password
                                size="large"
                                placeholder="Masukkan password anda"
                                autoComplete="new-password"
                            />
                        </Form.Item>

                        <Form.Item
                            label="Konfirmasi Password"
                            name="password_confirmation"
                            dependencies={["password"]}
                            rules={[
                                {
                                    required: true,
                                    message: "Konfirmasi password wajib diisi",
                                },
                                ({ getFieldValue }) => ({
                                    validator(_, value) {
                                        if (
                                            !value ||
                                            getFieldValue("password") === value
                                        ) {
                                            return Promise.resolve();
                                        }
                                        return Promise.reject(
                                            new Error("Password tidak cocok"),
                                        );
                                    },
                                }),
                            ]}
                            help={errors.password_confirmation}
                            validateStatus={
                                errors.password_confirmation ? "error" : ""
                            }
                        >
                            <Input.Password
                                size="large"
                                placeholder="Konfirmasi password anda"
                            />
                        </Form.Item>

                        <Form.Item>
                            <Button
                                type="primary"
                                htmlType="submit"
                                block
                                size="large"
                                loading={processing}
                            >
                                Register
                            </Button>
                        </Form.Item>

                        <div className="text-center">
                            <p className="text-sm text-gray-600">
                                Sudah punya akun?{" "}
                                <Link
                                    href={route("login")}
                                    className="text-[#0D9488] hover:text-green-800 hover:underline focus:outline-none"
                                >
                                    Klik disini
                                </Link>
                            </p>
                        </div>
                    </Form>

                    <div className="mt-8 text-center text-gray-500 text-sm">
                        <p>Created by TIK UNS</p>
                    </div>
                </div>
            </div>
        </div>
    );
}
