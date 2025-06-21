import { useState, useEffect } from "react";
import { Modal, Button, Select, Form, Input, Divider, message } from "antd";
import { router } from "@inertiajs/react";

const { Option } = Select;

const FormUserModal = ({ visible, onClose, menu, data }) => {
    const [form] = Form.useForm();
    useEffect(() => {
        if (visible) {
            if (menu === "edit" && data) {
                form.setFieldsValue({
                    name: data.name,
                    email: data.email,
                    username: data.username,
                    role: data.role,
                    status: data.status,
                });
            } else if (menu === "reset-password" && data) {
                form.resetFields();
            } else {
                form.resetFields();
            }
        }
    }, [visible, menu, data, form]);

    const [loading, setLoading] = useState(false);

    const handleSubmit = async (values) => {
        setLoading(true);
        try {
            if (menu === "create") {
                await router.post(route(`user-management.store`), values, {
                    onSuccess: () => {
                        onClose();
                        message.success("User added successfully!");
                    },
                    onError: () => {
                        message.destroy();
                        message.error("Failed to add user");
                    },
                });
            } else if (menu === "edit") {
                console.log("Updating user data with id:", data.id);
                await router.put(
                    route("user-management.update", data.id),
                    values,
                    {
                        onSuccess: () => {
                            onClose();
                            message.success("User updated successfully!");
                        },
                        onError: (error) => {
                            console.error("Error updating user:", error);
                            message.destroy();
                            message.error("Failed to update user.");
                        },
                    },
                );
            } else if (menu === "reset-password") {
                await router.put(
                    route("user-management.reset-password", data.id),
                    values,
                    {
                        onSuccess: () => {
                            onClose();
                            message.success("Password berhasil direset!");
                        },
                        onError: () => {
                            message.error("Gagal mereset password.");
                        },
                    },
                );
            }
        } catch (error) {
            message.error(error.response?.data?.message || error.message);
        } finally {
            setLoading(false);
        }
    };

    return (
        <Modal
            title={
                menu === "create"
                    ? "Add User"
                    : menu === "edit"
                      ? "Edit User"
                      : "Reset Password"
            }
            open={visible}
            onCancel={onClose}
            footer={[
                <Button key="cancel" onClick={onClose}>
                    Cancel
                </Button>,
                <Button
                    key="submit"
                    type="primary"
                    loading={loading}
                    onClick={() => form.submit()}
                >
                    Submit
                </Button>,
            ]}
        >
            <Form layout="vertical" form={form} onFinish={handleSubmit}>
                <Divider className="bg-gray-200" />
                {menu !== "reset-password" && (
                    <>
                        <Form.Item
                            label="Full Name"
                            name={"name"}
                            rules={[
                                {
                                    required: true,
                                    message: "Full Name is required!",
                                },
                            ]}
                        >
                            <Input placeholder="Enter Full Name" size="large" />
                        </Form.Item>
                        <Form.Item
                            label="Email"
                            name={"email"}
                            rules={[
                                {
                                    required: true,
                                    message: "Email is required!",
                                },
                            ]}
                        >
                            <Input placeholder="Enter Email" size="large" />
                        </Form.Item>
                        <Form.Item
                            label="Username"
                            name={"username"}
                            rules={[
                                {
                                    required: true,
                                    message: "Username is required!",
                                },
                            ]}
                        >
                            <Input placeholder="Enter Username" size="large" />
                        </Form.Item>

                        <Form.Item
                            label="Role"
                            name={"role"}
                            rules={[
                                {
                                    required: true,
                                    message: "Role is required!",
                                },
                            ]}
                        >
                            <Select placeholder="Select Role" size="large">
                                <Option value="admin">Admin</Option>
                                <Option value="user">User</Option>
                            </Select>
                        </Form.Item>
                        {menu === "edit" && (
                            <Form.Item
                                label="Status"
                                name={"status"}
                                rules={[
                                    {
                                        required: true,
                                        message: "Status is required!",
                                    },
                                ]}
                            >
                                <Select
                                    placeholder="Select Status"
                                    size="large"
                                >
                                    <Option value="active">Active</Option>
                                    <Option value="inactive">Inactive</Option>
                                </Select>
                            </Form.Item>
                        )}
                    </>
                )}
                {menu === "create" && (
                    <Form.Item
                        label="Password"
                        name={"password"}
                        rules={[
                            {
                                required: true,
                                message: "Password is required!",
                            },
                        ]}
                    >
                        <Input.Password
                            placeholder="Enter Password"
                            size="large"
                        />
                    </Form.Item>
                )}
                {menu === "reset-password" && (
                    <>
                        <Form.Item
                            label="New Password"
                            name={"password"}
                            rules={[
                                {
                                    required: true,
                                    message: "Password is required!",
                                },
                                {
                                    min: 8,
                                    message:
                                        "Password must be at least 8 characters!",
                                },
                            ]}
                        >
                            <Input.Password
                                placeholder="Enter New Password"
                                size="large"
                            />
                        </Form.Item>
                        <Form.Item
                            label="Confirm Password"
                            name={"password_confirmation"}
                            dependencies={["password"]}
                            rules={[
                                {
                                    required: true,
                                    message: "Confirm Password is required!",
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
                                            new Error(
                                                "Password does not match!",
                                            ),
                                        );
                                    },
                                }),
                            ]}
                        >
                            <Input.Password
                                placeholder="Confirm Password"
                                size="large"
                            />
                        </Form.Item>
                    </>
                )}
            </Form>
        </Modal>
    );
};

export default FormUserModal;
