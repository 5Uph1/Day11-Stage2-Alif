import { createContext } from "react";
import type { Cart } from "../types/cart";

export interface CartContextType {
    carts: Cart[];
    createCart: (text: string) => void;
    updateCart: (id: number, text: string) => void;
    deleteCart: (id: number) => void;
    toogleComplete: (id: number) => void;
    loading: boolean;
}

export const CartContext = createContext<CartContextType | undefined>(undefined);