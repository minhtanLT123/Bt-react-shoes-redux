import { useSelector } from "react-redux";
import ProductItem from "./productItem";

export default function ProductList() {
    const products = useSelector((state) => state.products.list);

    return (
        <div className="grid grid-cols-3 gap-6">
            {products.map((product) => (
                <ProductItem key={product.id} item={product} />
            ))}
        </div>
    );
}
