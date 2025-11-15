import ProductList from "./components/productList";
import Modal from "./components/model";
import Cart from "./components/cart";
import { useDispatch, useSelector } from "react-redux";
import { toggleCart } from "./features/cart/cartSlice";

export default function ShoesStore() {
    const dispatch = useDispatch();
    const cartQty = useSelector((state) =>
        state.cart.items.reduce((sum, item) => sum + item.quantity, 0)
    );

    return (
        <div className="container mx-auto py-6">
            <h1 className="text-3xl font-bold mb-4 text-center">Shoes Store</h1>

            <div className="flex justify-end mb-4">
                <button
                    onClick={() => dispatch(toggleCart())}
                    className="bg-green-600 text-white px-4 py-2 rounded-lg"
                >
                    🛒 Giỏ hàng ({cartQty})
                </button>
            </div>

            <ProductList />
            <Modal />
            <Cart />
        </div>
    );
}
