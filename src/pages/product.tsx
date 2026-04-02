import { Button } from "@/components/ui/button"
import { useCart } from "@/hooks/useCart";
import { useState } from "react";

const Products = [
    { id: 1, name: "Air Mineral", price: 5000},
    { id: 2, name: "Camilan", price: 7000},
    { id: 3, name: "Sirop", price: 12000},
    { id: 4, name: "Kopi", price: 8000},
]

export function Product () {
    const { createCart } = useCart()
    const handleClick = (product: any) => {
        createCart( product.name, product.price );
        console.log(`masuk ${product.name}`)
    }

    return (
        <div>
            <h1 className="mb-6 font-bold text-2xl text-gray-800">
                🛍 Product
            </h1>

            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
                {Products.map((product) => (
                <div
                    key={product.id}
                    className="bg-white border rounded-2xl p-4 shadow-sm hover:shadow-md transition flex flex-col justify-between"
                >
                    {/* INFO */}
                    <div>
                    <p className="font-semibold text-lg text-gray-700">
                        {product.name}
                    </p>
                    <p className="text-gray-500 mt-1">
                        Rp {product.price}
                    </p>
                    </div>

                    {/* BUTTON */}
                    <Button
                    onClick={() => handleClick(product)}
                    className="mt-4 w-full bg-blue-500 hover:bg-blue-600 text-white rounded-xl"
                    >
                    + Add to Cart
                    </Button>
                </div>
                ))}
            </div>
        </div>
    )
}