'use client';

import { createContext, useContext, useEffect, useReducer } from 'react';

const CartContext = createContext();

const cartReducer = (state, action) => {
    switch (action.type) {
        case 'ADD_ITEM': {
            const existingItemIndex = state.items.findIndex(
                (item) => item.id === action.payload.id
            );

            let newItems;
            if (existingItemIndex > -1) {
                newItems = state.items.map((item, index) =>
                    index === existingItemIndex
                        ? { ...item, quantity: item.quantity + 1 }
                        : item
                );
            } else {
                newItems = [...state.items, { ...action.payload, quantity: 1 }];
            }

            return {
                ...state,
                items: newItems,
                total: calculateTotal(newItems),
            };
        }

        case 'REMOVE_ITEM': {
            const newItems = state.items.filter((item) => item.id !== action.payload);
            return {
                ...state,
                items: newItems,
                total: calculateTotal(newItems),
            };
        }

        case 'UPDATE_QUANTITY': {
            const { id, quantity } = action.payload;
            if (quantity < 1) return state;

            const newItems = state.items.map((item) =>
                item.id === id ? { ...item, quantity } : item
            );

            return {
                ...state,
                items: newItems,
                total: calculateTotal(newItems),
            };
        }

        case 'CLEAR_CART':
            return {
                items: [],
                total: 0,
            };

        case 'LOAD_CART':
            return action.payload;

        default:
            return state;
    }
};

const calculateTotal = (items) => {
    return items.reduce((total, item) => total + item.price * item.quantity, 0);
};

export function CartProvider({ children }) {
    const [state, dispatch] = useReducer(cartReducer, {
        items: [],
        total: 0,
    });

    // Load cart from local storage on mount
    useEffect(() => {
        const savedCart = localStorage.getItem('cart');
        if (savedCart) {
            try {
                dispatch({ type: 'LOAD_CART', payload: JSON.parse(savedCart) });
            } catch (e) {
                console.error("Failed to load cart", e);
            }
        }
    }, []);

    // Save cart to local storage whenever it changes
    useEffect(() => {
        localStorage.setItem('cart', JSON.stringify(state));
    }, [state]);

    const addToCart = (item) => dispatch({ type: 'ADD_ITEM', payload: item });
    const removeFromCart = (id) => dispatch({ type: 'REMOVE_ITEM', payload: id });
    const updateQuantity = (id, quantity) => dispatch({ type: 'UPDATE_QUANTITY', payload: { id, quantity } });
    const clearCart = () => dispatch({ type: 'CLEAR_CART' });

    return (
        <CartContext.Provider value={{ ...state, addToCart, removeFromCart, updateQuantity, clearCart }}>
            {children}
        </CartContext.Provider>
    );
}

export const useCart = () => useContext(CartContext);
