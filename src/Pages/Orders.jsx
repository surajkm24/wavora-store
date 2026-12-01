import { Badge, Box, Button, Flex, Heading, Image, Text } from "@chakra-ui/react"
import { Link } from "react-router-dom"
import { Wrap } from "../Components/Wrap"
import { useAuth } from "../Context/AuthContext"
import { useShop } from "../Context/ShopContext"
import { formatPrice } from "../utils/helpers"

// no backend so status is just worked out from how old the order is
const getStatus = (date) => {
    const days = (Date.now() - new Date(date).getTime()) / 86400000
    if (days < 1) return { label: 'Order placed', color: 'blue' }
    if (days < 3) return { label: 'Shipped', color: 'orange' }
    if (days < 5) return { label: 'Out for delivery', color: 'purple' }
    return { label: 'Delivered', color: 'green' }
}

export const Orders = () => {
    const { auth } = useAuth();
    const { orders } = useShop();
    const myOrders = orders.filter((item) => item.email === auth.user.email)

    return (
        <Wrap py={{ base: "20px", md: "36px" }}>
            <Heading fontSize={{ base: "26px", md: "36px" }}>My orders</Heading>

            {myOrders.length === 0 ? (
                <Box textAlign='center' py='60px'>
                    <Text fontSize='56px'>📦</Text>
                    <Heading fontSize='24px' mt='8px'>No orders yet</Heading>
                    <Text color='ink.muted' mt='8px'>When you place an order it will show up here.</Text>
                    <Button as={Link} to='/products' mt='24px'>Start shopping</Button>
                </Box>
            ) : (
                <Flex direction='column' gap='16px' mt='24px'>
                    {myOrders.map((order) => {
                        const status = getStatus(order.date)
                        return (
                            <Box key={order.id} bg='ink.card' border='1px solid' borderColor='ink.line' borderRadius='16px' overflow='hidden'>
                                <Flex justify='space-between' align='center' wrap='wrap' gap='8px' p='16px'
                                    bg='whiteAlpha.50' borderBottom='1px solid' borderColor='ink.line'>
                                    <Box>
                                        <Text fontWeight={700}>Order {order.id}</Text>
                                        <Text fontSize='13px' color='ink.muted'>
                                            {new Date(order.date).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' })}
                                            {' · '}Total {formatPrice(order.total)}
                                        </Text>
                                    </Box>
                                    <Badge colorScheme={status.color} px='10px' py='4px' borderRadius='full'>{status.label}</Badge>
                                </Flex>
                                <Flex direction='column' gap='12px' p='16px'>
                                    {order.items.map((item) => (
                                        <Flex key={item.id} gap='14px' align='center'>
                                            <Image src={item.image} w='64px' h='64px' objectFit='cover' borderRadius='10px' />
                                            <Box flex='1' minW='0'>
                                                <Text as={Link} to={`/product-details/${item.id}`} fontWeight={600} noOfLines={1}>
                                                    {item.title}
                                                </Text>
                                                <Text fontSize='13px' color='ink.muted'>Qty {item.qty}</Text>
                                            </Box>
                                            <Text fontWeight={600}>{formatPrice(item.price * item.qty)}</Text>
                                        </Flex>
                                    ))}
                                    <Text fontSize='13px' color='ink.muted' pt='6px'>
                                        Delivering to {order.address.name}, {order.address.city} - {order.address.pincode}
                                    </Text>
                                </Flex>
                            </Box>
                        )
                    })}
                </Flex>
            )}
        </Wrap>
    )
}
