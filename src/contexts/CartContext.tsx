import { createContext } from "react";
import type { Cart } from "../types/cart";

export interface CartContextType {
    carts: Cart[];
    createCart: (name: string, price: number) => void;
    updateCart: (id: number, text: string) => void;
    reduceCart: (id: number) => void;
    toogleComplete: (id: number) => void;
    loading: boolean;
    loadingId: any;
}

export const CartContext = createContext<CartContextType | undefined>(undefined);