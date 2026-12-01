import { Box, Flex, Text } from "@chakra-ui/react"
import { FREE_DELIVERY_ABOVE } from "../constants"
import { useShop } from "../Context/ShopContext"
import { formatPrice } from "../utils/helpers"

const Row = ({ label, value, color, bold }) => (
    <Flex justify='space-between' py='6px' color={color} fontWeight={bold ? 700 : 400} fontSize={bold ? '18px' : '15px'}>
        <Text>{label}</Text>
        <Text>{value}</Text>
    </Flex>
)

// price box used on cart and checkout
export const OrderSummary = ({ children }) => {
    const { cartCount, mrpTotal, productDiscount, couponCode, couponDiscount, delivery, total, subtotal } = useShop();
    const left = FREE_DELIVERY_ABOVE - subtotal

    return (
        <Box bg='ink.card' border='1px solid' borderColor='ink.line' borderRadius='16px' p='20px'>
            <Text fontWeight={700} fontSize='18px' mb='10px'>Order summary</Text>
            <Row label={`Price (${cartCount} items)`} value={formatPrice(mrpTotal)} />
            <Row label='Product discount' value={`− ${formatPrice(productDiscount)}`} color='#4ade80' />
            {couponDiscount > 0 && (
                <Row label={`Coupon (${couponCode})`} value={`− ${formatPrice(couponDiscount)}`} color='#4ade80' />
            )}
            <Row label='Delivery' value={delivery === 0 ? 'FREE' : formatPrice(delivery)} />
            <Box borderTop='1px dashed' borderColor='ink.line' my='8px' />
            <Row label='Total' value={formatPrice(total)} bold />
            {delivery > 0 && left > 0 && (
                <Text fontSize='12px' color='ink.muted' mt='6px'>
                    Add {formatPrice(left)} more for free delivery.
                </Text>
            )}
            {children}
        </Box>
    )
}
