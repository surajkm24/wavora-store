export const USERS_KEY = 'wavora_users'
export const CURRENT_USER_KEY = 'wavora_current_user'
export const CART_KEY = 'wavora_cart'
export const WISHLIST_KEY = 'wavora_wishlist'
export const ORDERS_KEY = 'wavora_orders'
export const COUPON_KEY = 'wavora_coupon'
export const PENDING_WISH_KEY = 'wavora_pending_wish'

export const FREE_DELIVERY_ABOVE = 999
export const DELIVERY_CHARGE = 79

export const coupons = {
    WAVE10: { label: '10% off (max Rs.500)', type: 'percent', value: 10, max: 500 },
    NEW200: { label: 'Rs.200 off on orders above Rs.1499', type: 'flat', value: 200, min: 1499 },
    FREESHIP: { label: 'Free delivery', type: 'shipping', value: 0 },
}
