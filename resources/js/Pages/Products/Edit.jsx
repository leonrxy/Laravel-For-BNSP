import DashboardLayout from "@/Layouts/DashboardLayout";
import ProductForm from "./Form";

export default function EditProduct({ product = null }) {
    console.log(product);
    return (
        <DashboardLayout>
            <ProductForm product={product} type="edit" />
        </DashboardLayout>
    );
}
