import DashboardLayout from "@/Layouts/DashboardLayout";
import ProductForm from "./Form";

export default function CreateProduct() {
    return (
        <DashboardLayout>
            <ProductForm type="create" />
        </DashboardLayout>
    );
}
