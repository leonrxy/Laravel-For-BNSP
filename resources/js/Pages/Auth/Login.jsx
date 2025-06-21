import { Head, Link, useForm } from "@inertiajs/react";
import { Form, Input, Button, Checkbox } from "antd";

export default function Login({ status }) {
    const { data, setData, post, processing, errors } = useForm({
        email: "",
        password: "",
        remember: false,
    });

    const handleValuesChange = (changed) => {
        const key = Object.keys(changed)[0];
        setData(key, changed[key]);
    };

    const handleFinish = () => {
        post(route("login"), {});
    };

    return (
        <div className="flex min-h-screen flex-col items-center bg-gray-100 pt-6 sm:justify-center sm:pt-0">
            <div className="mt-6 w-full overflow-hidden bg-white px-6 py-4 shadow-md sm:max-w-md sm:rounded-xl">
                <Head title="Login" />

                <div className="w-full max-w-md mx-auto">
                    <div className="text-center mb-6">
                        <h1 className="text-3xl font-bold text-[#0D9488]">
                            LOGIN
                        </h1>
                        <p className="text-gray-600 mt-2">
                            Login untuk Masuk ke Sistem Saya
                        </p>
                    </div>

                    {status && (
                        <div className="mb-4 text-sm font-medium text-green-600 p-4 bg-green-50 rounded-md">
                            {status}
                        </div>
                    )}

                    <Form
                        layout="vertical"
                        initialValues={data}
                        onValuesChange={handleValuesChange}
                        onFinish={handleFinish}
                    >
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
                                autoComplete="current-password"
                            />
                        </Form.Item>

                        <Form.Item name="remember" valuePropName="checked">
                            <Checkbox
                                onChange={(e) =>
                                    setData("remember", e.target.checked)
                                }
                            >
                                Remember me
                            </Checkbox>
                        </Form.Item>

                        <Form.Item>
                            <Button
                                type="primary"
                                htmlType="submit"
                                block
                                size="large"
                                loading={processing}
                            >
                                Log in
                            </Button>
                        </Form.Item>

                        <div className="text-center">
                            <p className="text-sm text-gray-600">
                                Belum punya akun?{" "}
                                <Link
                                    href={route("register")}
                                    className="text-[#0D9488] hover:text-green-800 hover:underline focus:outline-none"
                                >
                                    Daftar disini
                                </Link>
                            </p>
                        </div>
                    </Form>

                    <div className="mt-8 text-center text-gray-500 text-sm">
                        <p>Created by Leonardus Reka Jakti</p>
                    </div>
                </div>
            </div>
        </div>
    );
}
