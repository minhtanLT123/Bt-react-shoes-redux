import { useDispatch, useSelector } from "react-redux";
import {
    toggleCart,
    increaseQty,
    decreaseQty,
    removeItem
} from "../features/cart/cartSlice";

export default function Cart() {
    const dispatch = useDispatch();
    const { items, isOpen } = useSelector((state) => state.cart);

    if (!isOpen) return null;

    return (
        <div className="fixed top-0 right-0 w-96 h-full bg-white shadow-xl p-5 overflow-y-auto">
            <div className="flex justify-between items-center mb-4">
                <h2 className="text-xl font-bold">Giỏ hàng</h2>
                <button onClick={() => dispatch(toggleCart())}>✖</button>
            </div>

            {items.length === 0 ? (
                <p>Giỏ hàng trống</p>
            ) : (
                items.map((item) => (
                    <div key={item.id} className="border-b pb-3 mb-3 flex justify-between">
                        <img src={item.image} className="w-16 h-16 rounded-md" />
                        <div className="ml-3 flex-1">
                            <h3 className="font-semibold">{item.name}</h3>
                            <p>{item.price.toLocaleString()} VND</p>
                            <div className="flex gap-2 mt-1">
                                <button onClick={() => dispatch(increaseQty(item.id))}>+</button>
                                <span>{item.quantity}</span>
                                <button onClick={() => dispatch(decreaseQty(item.id))}>-</button>
                            </div>
                        </div>
                        <button onClick={() => dispatch(removeItem(item.id))}>🗑️</button>
                    </div>
                ))
            )}

            <div className="text-right font-bold mt-4">
                Tổng:{" "}
                {items
                    .reduce((sum, p) => sum + p.quantity * p.price, 0)
                    .toLocaleString()}{" "}
                VND
            </div>
        </div>
    );
}
