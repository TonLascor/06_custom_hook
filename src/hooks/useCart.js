import { useState, useEffect, useMemo } from "react";


export function useCart() {

    const [cart, setCart] = useState(() => {
        try {
            const savedCart = localStorage.getItem("cart");
            return savedCart ? JSON.parse(savedCart) : [];
        } catch (error) {
            console.error("Failed to load cart from localStorage:", error);
            return [];
        }
    });


    // persist cart to localStorage
    useEffect(() => {
        try {
            localStorage.setItem("cart", JSON.stringify(cart));
        } catch (error) {
            console.error("Failed to load cart to localStorage:", error);

        }
    }, [cart]);


    //sync across tabs
    useEffect(() => {
        const handleStorage = (event) => {
            if (event.key === "cart") {
                try {
                    const newCart = JSON.parse(event.newValue || "[]");
                    setCart(newCart);
                } catch (error) {
                    console.error("Failed to parse cart from localstorage", error);
                }

            }
        };
        window.addEventListener("storage", handleStorage);
        return () => {
            window.removeEventListener("storage", handleStorage);
        };
    }, []);


    const addToCart = (product) => {
        setCart((currentCart) => {
            const existingItem = currentCart.find((item) => item.id === product.id);
            if(existingItem){
                return currentCart.map(item => item.id === product.id ? {...item, quantity: item.quantity + 1} : item); 
            }
            return [...currentCart, {...product, quantity: 1}];
        })
    }


    const removeFromCart = (productId) => {
        setCart(currentCart => currentCart.filter(item => item.id !== productId));
    }

    const updateQuantity = (productId, quantity) => {
        if(quantity < 1) return;
        setCart(currentCart => currentCart.map(item => item.id === productId ? {...item, quantity} : item));
    }

    const total = useMemo(() => {
        return Number(cart.reduce((sum, item) => 
            {return sum + item.price * item.quantity;}
        , 0).toFixed(2));
    }, [cart]);

    return {
        cart, addToCart, removeFromCart, updateQuantity, total
    }
}