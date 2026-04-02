import { useState } from "react";
import type { Cart } from "../types/cart";
import { CartContext } from "./CartContext";

export const CartProvider = ({ children }: { children: React.ReactNode }) => {
    const [carts, setCarts] = useState<Cart[]>([]);
    const [loading, setLoading] = useState(false);
    const [idCounter, setIdCounter] = useState(1);

    const createCart = (text: string) => {
        setLoading(true);
        const newCart: Cart = {
            id: idCounter,
            text,
            completed: false,
        };
        setCarts((prev)=>[newCart, ...prev]);
        setIdCounter((prev) => prev + 1);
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

    const deleteCart = (id: number) => {
        setLoading(true);
        setCarts((prev) => prev.filter((cart) => cart.id !== id));
        setTimeout(() => {
            setLoading(false);
        }, 500);
    }

    const toogleComplete = (id: number) => {
        setLoading(true);
        setCarts((prev) => prev.map((cart) => {
            if (cart.id === id) {
                return { ...cart, completed: !cart.completed };
            }
            return cart;
        }));
        setTimeout(() => {
            setLoading(false);
        }, 500);
    }

    return (
        <CartContext.Provider value={{ carts, createCart, updateCart, deleteCart, toogleComplete, loading }}>
            {children}
        </CartContext.Provider>
    )
}