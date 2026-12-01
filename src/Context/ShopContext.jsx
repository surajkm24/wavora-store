import { createContext, useContext, useEffect, useState } from "react";
import { useToast } from "@chakra-ui/react";
import { useLocation, useNavigate } from "react-router-dom";
import { CART_KEY, COUPON_KEY, coupons, DELIVERY_CHARGE, FREE_DELIVERY_ABOVE, ORDERS_KEY, PENDING_WISH_KEY, WISHLIST_KEY } from "../constants";
import { getProduct } from "../data/products.data";
import { notify, readStorage, writeStorage } from "../utils/helpers";
import { useAuth } from "./AuthContext";

const ShopContext = createContext();

export const useShop = () => useContext(ShopContext);

// every user gets their own cart and wishlist, guests have a temporary cart
const cartKey = (email) => `${CART_KEY}_${email}`
const wishKey = (email) => `${WISHLIST_KEY}_${email}`

// loads data for a user. If they were shopping as a guest, that cart is merged in.
const loadFor = (email) => {
    if (email === 'guest') {
        return { cart: readStorage(cartKey('guest'), []), wishlist: [] }
    }
    const guestCart = readStorage(cartKey('guest'), [])
    const cart = readStorage(cartKey(email), [])
    guestCart.forEach((item) => {
        const exists = cart.find((ele) => ele.id === item.id)
        if (exists) exists.qty = Math.min(exists.qty + item.qty, 10)
        else cart.push(item)
    })
    const wishlist = readStorage(wishKey(email), [])
    const pending = readStorage(PENDING_WISH_KEY, null)
    if (pending && !wishlist.includes(pending)) wishlist.push(pending)
    return { cart, wishlist }
}

export const ShopContextProvider = ({ children }) => {
    const { auth } = useAuth();
    const email = auth.isAuth ? auth.user.email : 'guest'
    const toast = useToast();
    const navigate = useNavigate();
    const location = useLocation();

    // cart is stored as [{ id, qty }]
    const [cart, setCart] = useState(() => loadFor(email).cart)
    const [wishlist, setWishlist] = useState(() => loadFor(email).wishlist)
    const [orders, setOrders] = useState(() => readStorage(ORDERS_KEY, []))
    const [couponCode, setCouponCode] = useState(() => readStorage(COUPON_KEY, ""))

    useEffect(() => writeStorage(ORDERS_KEY, orders), [orders])
    useEffect(() => writeStorage(COUPON_KEY, couponCode), [couponCode])

    // runs on login and logout
    useEffect(() => {
        const data = loadFor(email)
        setCart(data.cart)
        setWishlist(data.wishlist)
        if (email !== 'guest') {
            writeStorage(cartKey(email), data.cart)
            writeStorage(wishKey(email), data.wishlist)
            localStorage.removeItem(cartKey('guest'))
            localStorage.removeItem(PENDING_WISH_KEY)
        }
        else {
            setCouponCode("")
        }
    }, [email])

    const saveCart = (updater) => {
        setCart((prev) => {
            const next = updater(prev)
            writeStorage(cartKey(email), next)
            return next
        })
    }

    const addToCart = (id, qty = 1) => {
        saveCart((prev) => {
            const exists = prev.find((ele) => ele.id === id)
            if (exists) {
                return prev.map((ele) => ele.id === id ? { ...ele, qty: Math.min(ele.qty + qty, 10) } : ele)
            }
            return [...prev, { id, qty }]
        })
    }

    const removeFromCart = (id) => saveCart((prev) => prev.filter((ele) => ele.id !== id))

    const updateQty = (id, qty) => {
        if (qty < 1 || qty > 10) return;
        saveCart((prev) => prev.map((ele) => ele.id === id ? { ...ele, qty } : ele))
    }

    const clearCart = () => {
        saveCart(() => [])
        setCouponCode("")
    }

    // wishlist needs an account, guests are sent to login and the item is saved after
    const toggleWishlist = (id) => {
        if (!auth.isAuth) {
            writeStorage(PENDING_WISH_KEY, id)
            notify(toast, "Login to save items", "info", "Your item will be saved once you are in.")
            navigate('/login', { state: { from: location.pathname } })
            return;
        }
        setWishlist((prev) => {
            const next = prev.includes(id) ? prev.filter((ele) => ele !== id) : [...prev, id]
            writeStorage(wishKey(email), next)
            return next
        })
    }

    const isWished = (id) => wishlist.includes(id)

    // join cart with product data
    const cartItems = cart
        .map((ele) => ({ ...getProduct(ele.id), qty: ele.qty }))
        .filter((ele) => ele.title)

    const cartCount = cartItems.reduce((sum, ele) => sum + ele.qty, 0)
    const mrpTotal = cartItems.reduce((sum, ele) => sum + ele.originalPrice * ele.qty, 0)
    const subtotal = cartItems.reduce((sum, ele) => sum + ele.finalPrice * ele.qty, 0)
    const productDiscount = mrpTotal - subtotal

    const coupon = coupons[couponCode]
    let couponDiscount = 0
    let freeShipping = false
    if (coupon) {
        if (coupon.type === 'percent') {
            couponDiscount = Math.min(Math.round(subtotal * coupon.value / 100), coupon.max)
        }
        else if (coupon.type === 'flat' && subtotal >= coupon.min) {
            couponDiscount = coupon.value
        }
        else if (coupon.type === 'shipping') {
            freeShipping = true
        }
    }

    const afterDiscount = subtotal - couponDiscount
    const delivery = (cartItems.length === 0 || freeShipping || afterDiscount >= FREE_DELIVERY_ABOVE) ? 0 : DELIVERY_CHARGE
    const total = afterDiscount + delivery

    // returns an error message, or empty string if the coupon worked
    const applyCoupon = (code) => {
        const key = code.trim().toUpperCase()
        const found = coupons[key]
        if (!found) return "Invalid coupon code."
        if (found.type === 'flat' && subtotal < found.min) {
            return `Add items worth Rs.${found.min} to use this coupon.`
        }
        setCouponCode(key)
        return ""
    }

    const removeCoupon = () => setCouponCode("")

    const placeOrder = (user, address, payment) => {
        const order = {
            id: 'WV' + Date.now().toString().slice(-8),
            email: user.email,
            date: new Date().toISOString(),
            items: cartItems.map((ele) => ({
                id: ele.id, title: ele.title, price: ele.finalPrice, qty: ele.qty, image: ele.images[0]
            })),
            address,
            payment,
            subtotal, couponDiscount, delivery, total,
        }
        setOrders((prev) => [order, ...prev])
        clearCart()
        return order
    }

    // when the user changes their email, keep their old orders and saved items
    const relinkOrders = (oldEmail, newEmail) => {
        setOrders((prev) => prev.map((ele) => ele.email === oldEmail ? { ...ele, email: newEmail } : ele))
        writeStorage(cartKey(newEmail), readStorage(cartKey(oldEmail), []))
        writeStorage(wishKey(newEmail), readStorage(wishKey(oldEmail), []))
        localStorage.removeItem(cartKey(oldEmail))
        localStorage.removeItem(wishKey(oldEmail))
    }

    const value = {
        relinkOrders,
        cart, cartItems, cartCount, wishlist, orders,
        addToCart, removeFromCart, updateQty, clearCart,
        toggleWishlist, isWished,
        mrpTotal, subtotal, productDiscount, couponCode, couponDiscount, delivery, total,
        applyCoupon, removeCoupon, placeOrder,
    }

    return (
        <ShopContext.Provider value={value}>
            {children}
        </ShopContext.Provider>
    )
}
