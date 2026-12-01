import { Box, Button, Flex, Heading, Text } from "@chakra-ui/react"
import { BsCheckLg } from "react-icons/bs"
import { Link, useParams } from "react-router-dom"
import { Wrap } from "../Components/Wrap"
import { useShop } from "../Context/ShopContext"
import { formatPrice } from "../utils/helpers"

export const OrderSuccess = () => {
    const { orderId } = useParams();
    const { orders } = useShop();
    const order = orders.find((item) => item.id === orderId)

    if (!order) {
        return (
            <Wrap py='80px' textAlign='center'>
                <Heading fontSize='28px'>Order not found</Heading>
                <Button as={Link} to='/orders' mt='20px'>Go to my orders</Button>
            </Wrap>
        )
    }

    const eta = new Date(new Date(order.date).getTime() + 5 * 86400000)

    return (
        <Wrap py={{ base: "36px", md: "64px" }}>
            <Box maxW='560px' mx='auto' textAlign='center' bg='ink.card' border='1px solid' borderColor='ink.line'
                borderRadius='24px' p={{ base: "28px 20px", md: "44px" }}>
                <Flex w='72px' h='72px' mx='auto' borderRadius='full' bg='rgba(74,222,128,0.15)' color='#4ade80'
                    align='center' justify='center' fontSize='34px'>
                    <BsCheckLg />
                </Flex>
                <Heading mt='20px' fontSize={{ base: "26px", md: "32px" }}>Order placed!</Heading>
                <Text color='ink.muted' mt='8px'>Thanks for shopping with Wavora. A confirmation is on its way.</Text>

                <Box mt='24px' textAlign='left' bg='whiteAlpha.50' borderRadius='14px' p='16px'>
                    <Flex justify='space-between' py='4px'><Text color='ink.muted'>Order ID</Text><Text fontWeight={700}>{order.id}</Text></Flex>
                    <Flex justify='space-between' py='4px'><Text color='ink.muted'>Total paid</Text><Text fontWeight={700}>{formatPrice(order.total)}</Text></Flex>
                    <Flex justify='space-between' py='4px'><Text color='ink.muted'>Payment</Text><Text fontWeight={700} textTransform='uppercase'>{order.payment}</Text></Flex>
                    <Flex justify='space-between' py='4px'>
                        <Text color='ink.muted'>Arriving by</Text>
                        <Text fontWeight={700}>{eta.toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' })}</Text>
                    </Flex>
                </Box>

                <Flex gap='12px' mt='28px' direction={{ base: "column", sm: "row" }}>
                    <Button as={Link} to='/orders' flex='1'>View my orders</Button>
                    <Button as={Link} to='/products' flex='1' variant='outline' borderColor='ink.line'>Keep shopping</Button>
                </Flex>
            </Box>
        </Wrap>
    )
}
