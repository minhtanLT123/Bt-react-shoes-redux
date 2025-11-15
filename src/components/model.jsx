import { useDispatch, useSelector } from "react-redux";
import { clearSelectedProduct } from "../features/products/productSlice";

export default function Modal() {
    const dispatch = useDispatch();
    const product = useSelector((state) => state.products.selected);

    if (!product) return null;

    return (
        <div
            className="fixed inset-0 bg-black bg-opacity-40 flex justify-center items-center"
            onClick={() => dispatch(clearSelectedProduct())}
        >
            <div
                className="bg-white p-6 rounded-xl w-96 shadow-lg"
                onClick={(e) => e.stopPropagation()}
            >
                <h2 className="text-xl font-bold">{product.name}</h2>
                <img src={product.image} className="w-full h-56 object-cover my-3" />
                <p>{product.description}</p>
                <p className="font-semibold mt-3">
                    Giá: {product.price.toLocaleString()} VND
                </p>
            </div>
        </div>
    );
}
