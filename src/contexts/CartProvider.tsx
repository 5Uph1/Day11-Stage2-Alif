import { useState } from "react";
import type { Cart } from "../types/cart";
import { CartContext } from "./CartContext";

export const CartProvider = ({ children }: { children: React.ReactNode }) => {
    const [carts, setCarts] = useState<Cart[]>([]);
    const [loading, setLoading] = useState(false);
    const [loadingId, setLoadingId] = useState<number | null>(null);
    const [idCounter, setIdCounter] = useState(1);
    // const [quantity, setQuantity] = useState(1)

    const createCart = (name: string, price: number) => {
        setLoading(true);
        const isExist = carts.some((item) => item.name === name)
        if ( isExist ){
            const updatedCart = carts.map((item) => item.name === name ? { ...item, quantity: item.quantity + 1 } : item );
            setCarts(updatedCart);
        } else {
            const newCart: Cart = {
                id: idCounter,
                name,
                price,
                quantity: 1,
                inCart: false,
            };
            setCarts((prev)=>[...prev, newCart]);
            setIdCounter((prev) => prev + 1);
        }
        setTimeout(() => {
            setLoading(false);
        }, 500);
    }

    const updateCart = (id: number, text: string) => {
        setLoading(true);
        setCarts((prev) => prev.map((cart) => {
            if (cart.id === id) {
                return { ...cart, text };
            }
            return cart;
        }));
        setTimeout(() => {
            setLoading(false);
        }, 500);
    }

    const reduceCart = async (id: number) => {
        setLoadingId(id);
        // setCarts((prev) => prev.filter((cart) => cart.id !== id));
        const cartDelete = carts.map((item) => item.id === id ? {...item, quantity: item.quantity - 1} : item)
        const filteredCarts = cartDelete.filter((item) => item.quantity > 0);
        setCarts(filteredCarts)
        try {
            await new Promise((res) => setTimeout(res, 200));
        } finally {
            setLoadingId(null);
        }
    }

    const toogleComplete = (id: number) => {
        setLoading(true);
        setCarts((prev) => prev.map((cart) => {
            if (cart.id === id) {
                return { ...cart, inCart: !cart.inCart };
            }
            return cart;
        }));
        setTimeout(() => {
            setLoading(false);
        }, 500);
    }

    return (
        <CartContext.Provider value={{ carts, createCart, updateCart, reduceCart, toogleComplete, loading, loadingId }}>
            {children}
        </CartContext.Provider>
    )
}