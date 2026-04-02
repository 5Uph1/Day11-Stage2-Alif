import { Button } from "@/components/ui/button"
import { useCart } from "@/hooks/useCart"

export function Cart(){
    const { carts, loading, reduceCart, loadingId } = useCart()
    const handleDelete = (cart:any) => {
        reduceCart(cart.id);
    }
    return (
        <div>
            <h1 className="mb-6 font-bold text-2xl text-gray-800">
                🛒 Cart
            </h1>

            {loading ? (
                <p className="text-center text-gray-500 py-6 animate-pulse">
                Loading...
                </p>
            ) : carts.length === 0 ? (
                <div className="text-center text-gray-400 py-6 border border-dashed rounded-xl">
                🛒 Cart is empty
                </div>
            ) : (
                <>
                {/* LIST */}
                <div className="space-y-3">
                    {carts.map((cart) => (
                    <div
                        key={cart.id}
                        className="flex items-center justify-between bg-white border rounded-xl p-4 shadow-sm hover:shadow-md transition"
                    >
                        {/* LEFT */}
                        <div>
                        <h2 className="font-semibold text-gray-700">
                            {cart.name}
                        </h2>

                        <p className="text-sm text-gray-500">
                            Price: Rp {cart.price}
                        </p>

                        <p className="text-sm mt-1">
                            Quantity:{" "}
                            {loadingId === cart.id ? (
                            <span className="text-gray-400 animate-pulse">
                                Updating...
                            </span>
                            ) : (
                            <span className="font-medium">
                                {cart.quantity}
                            </span>
                            )}
                        </p>
                        </div>

                        {/* RIGHT */}
                        <div className="flex items-center gap-2">
                        <Button
                            onClick={() => handleDelete(cart)}
                            disabled={loadingId === cart.id}
                            className="bg-red-500 hover:bg-red-600 text-white rounded-lg"
                        >
                            {loadingId === cart.id ? "..." : "Delete"}
                        </Button>
                        </div>
                    </div>
                    ))}
                </div>

                {/* TOTAL */}
                <div className="mt-6 bg-white border rounded-xl p-4 shadow-sm flex justify-between items-center">
                    <span className="font-semibold text-gray-700">
                    Total
                    </span>
                    <span className="font-bold text-blue-500">
                    Rp{" "}
                    {carts.reduce(
                        (total, item) => total + item.price * item.quantity,
                        0
                    )}
                    </span>
                </div>
                </>
            )}
        </div>
    )
}