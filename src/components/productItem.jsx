import { useDispatch } from "react-redux";
import { addToCart } from "../features/cart/cartSlice";
import { setSelectedProduct } from "../features/products/productSlice";

export default function ProductItem({ item }) {
    const dispatch = useDispatch();

    return (
        <div className="border p-4 rounded-xl shadow-sm text-center">
            <img src={item.image} className="w-full h-48 object-cover rounded-md" />

            <h2 className="text-lg font-semibold mt-2">{item.name}</h2>
            <p className="text-gray-600">{item.price.toLocaleString()} VND</p>

            <div className="flex justify-center gap-2 mt-3">
                <button
                    className="bg-blue-600 text-white px-3 py-2 rounded-lg"
                    onClick={() => dispatch(setSelectedProduct(item))}
                >
                    Xem chi tiết
                </button>
                <button
                    className="bg-green-600 text-white px-3 py-2 rounded-lg"
                    onClick={() => dispatch(addToCart(item))}
                >
                    Thêm
                </button>
            </div>
        </div>
    );
}
