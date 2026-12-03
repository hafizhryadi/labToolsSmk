import React, { createContext, useContext, useEffect, useState } from 'react';
import type { Tool } from '@/components/tool-card';

export type CartItem = {
    tool: Tool;
    quantity: number;
};

type CartContextType = {
    items: CartItem[];
    isOpen: boolean;
    setIsOpen: (open: boolean) => void;
    addItem: (tool: Tool, quantity?: number) => void;
    removeItem: (toolId: number) => void;
    updateQuantity: (toolId: number, quantity: number) => void;
    clearCart: () => void;
    totalCount: number;
};

const CartContext = createContext<CartContextType | undefined>(undefined);

const STORAGE_KEY = 'lab_borrow_cart_v1';

export function CartProvider({ children }: { children: React.ReactNode }) {
    const [items, setItems] = useState<CartItem[]>(() => {
        if (typeof window === 'undefined') return [];
        try {
            const saved = localStorage.getItem(STORAGE_KEY);
            return saved ? JSON.parse(saved) : [];
        } catch {
            return [];
        }
    });

    const [isOpen, setIsOpen] = useState(false);

    useEffect(() => {
        try {
            localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
        } catch {
            // ignore
        }
    }, [items]);

    const addItem = (tool: Tool, quantity: number = 1) => {
        setItems((prev) => {
            const existingIndex = prev.findIndex(
                (item) => item.tool.id === tool.id,
            );
            if (existingIndex > -1) {
                const next = [...prev];
                const newQty = Math.min(
                    tool.available_stock,
                    next[existingIndex].quantity + quantity,
                );
                next[existingIndex] = {
                    ...next[existingIndex],
                    quantity: newQty,
                };
                return next;
            } else {
                return [
                    ...prev,
                    {
                        tool,
                        quantity: Math.min(
                            tool.available_stock,
                            Math.max(1, quantity),
                        ),
                    },
                ];
            }
        });
        setIsOpen(true);
    };

    const removeItem = (toolId: number) => {
        setItems((prev) => prev.filter((item) => item.tool.id !== toolId));
    };

    const updateQuantity = (toolId: number, quantity: number) => {
        if (quantity <= 0) {
            removeItem(toolId);
            return;
        }

        setItems((prev) =>
            prev.map((item) => {
                if (item.tool.id === toolId) {
                    const maxQty = item.tool.available_stock;
                    return { ...item, quantity: Math.min(maxQty, quantity) };
                }
                return item;
            }),
        );
    };

    const clearCart = () => {
        setItems([]);
    };

    const totalCount = items.reduce((sum, item) => sum + item.quantity, 0);

    return (
        <CartContext.Provider
            value={{
                items,
                isOpen,
                setIsOpen,
                addItem,
                removeItem,
                updateQuantity,
                clearCart,
                totalCount,
            }}
        >
            {children}
        </CartContext.Provider>
    );
}

export function useCart() {
    const context = useContext(CartContext);
    if (!context) {
        throw new Error('useCart must be used within a CartProvider');
    }
    return context;
}
