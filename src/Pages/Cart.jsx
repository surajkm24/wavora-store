import { Box, Button, Flex, Grid, Heading, IconButton, Image, Input, Text } from "@chakra-ui/react"
import { useState } from "react"
import { AiOutlineDelete } from "react-icons/ai"
import { Link, useNavigate } from "react-router-dom"
import { OrderSummary } from "../Components/OrderSummary"
import { Wrap } from "../Components/Wrap"
import { coupons } from "../constants"
import { useShop } from "../Context/ShopContext"
import { formatPrice } from "../utils/helpers"

export const Cart = () => {
    const { cartItems, updateQty, removeFromCart, couponCode, applyCoupon, removeCoupon } = useShop();
    const [code, setCode] = useState("")
    const [error, setError] = useState("")
    const navigate = useNavigate();

    const handleApply = () => {
        if (!code.trim()) return;
        const msg = applyCoupon(code)
        setError(msg)
        if (!msg) setCode("")
    }

    if (cartItems.length === 0) {
        return (
            <Wrap py='80px' textAlign='center'>
                <Text fontSize='56px'>🛒</Text>
                <Heading fontSize='28px' mt='8px'>Your cart is empty</Heading>
                <Text color='ink.muted' mt='8px'>Looks like you have not added anything yet.</Text>
                <Button as={Link} to='/products' mt='24px' size='lg'>Start shopping</Button>
            </Wrap>
        )
    }

    return (
        <Wrap py={{ base: "20px", md: "36px" }}>
            <Heading fontSize={{ base: "26px", md: "36px" }}>Shopping cart</Heading>
            <Grid mt='24px' templateColumns={{ base: "1fr", lg: "1fr 380px" }} gap='28px' alignItems='start'>
                <Flex direction='column' gap='14px'>
                    {cartItems.map((item) => (
                        <Flex key={item.id} bg='ink.card' border='1px solid' borderColor='ink.line' borderRadius='16px'
                            p={{ base: "12px", md: "16px" }} gap={{ base: "12px", md: "20px" }}>
                            <Link to={`/product-details/${item.id}`}>
                                <Image src={item.images[0]} alt={item.title} w={{ base: "88px", md: "130px" }}
                                    h={{ base: "88px", md: "110px" }} objectFit='cover' borderRadius='12px' />
                            </Link>
                            <Flex flex='1' direction='column' minW='0'>
                                <Flex justify='space-between' gap='8px'>
                                    <Box minW='0'>
                                        <Text fontWeight={600} noOfLines={2} as={Link} to={`/product-details/${item.id}`}>
                                            {item.title}
                                        </Text>
                                        <Text fontSize='13px' color='ink.muted' noOfLines={1}>{item.info}</Text>
                                    </Box>
                                    <IconButton aria-label='remove' variant='ghost' size='sm' color='#ff7a8a'
                                        icon={<AiOutlineDelete size='20px' />} onClick={() => removeFromCart(item.id)} />
                                </Flex>
                                <Flex mt='auto' pt='10px' justify='space-between' align='center' wrap='wrap' gap='8px'>
                                    <Flex align='center' border='1px solid' borderColor='ink.line' borderRadius='8px'>
                                        <Button size='sm' variant='ghost' onClick={() => updateQty(item.id, item.qty - 1)}>−</Button>
                                        <Text w='28px' textAlign='center' fontWeight={600}>{item.qty}</Text>
                                        <Button size='sm' variant='ghost' onClick={() => updateQty(item.id, item.qty + 1)}>+</Button>
                                    </Flex>
                                    <Box textAlign='right'>
                                        <Text fontWeight={700} fontSize='18px'>{formatPrice(item.finalPrice * item.qty)}</Text>
                                        <Text fontSize='12px' color='ink.muted' textDecoration='line-through'>
                                            {formatPrice(item.originalPrice * item.qty)}
                                        </Text>
                                    </Box>
                                </Flex>
                            </Flex>
                        </Flex>
                    ))}
                </Flex>

                <Flex direction='column' gap='16px' position={{ lg: "sticky" }} top='100px'>
                    <Box bg='ink.card' border='1px solid' borderColor='ink.line' borderRadius='16px' p='20px'>
                        <Text fontWeight={700} mb='10px'>Have a coupon?</Text>
                        {couponCode ? (
                            <Flex justify='space-between' align='center' bg='whiteAlpha.100' p='10px 14px' borderRadius='10px'>
                                <Box>
                                    <Text fontWeight={700} color='#4ade80'>{couponCode} applied</Text>
                                    <Text fontSize='12px' color='ink.muted'>{coupons[couponCode]?.label}</Text>
                                </Box>
                                <Button size='sm' variant='ghost' onClick={removeCoupon}>Remove</Button>
                            </Flex>
                        ) : (
                            <>
                                <Flex gap='8px'>
                                    <Input placeholder='Enter code' value={code} textTransform='uppercase'
                                        onChange={(e) => { setCode(e.target.value); setError("") }} />
                                    <Button onClick={handleApply}>Apply</Button>
                                </Flex>
                                {error && <Text color='#ff7a8a' fontSize='13px' mt='6px'>{error}</Text>}
                                <Text fontSize='12px' color='ink.muted' mt='8px'>Try WAVE10, NEW200 or FREESHIP</Text>
                            </>
                        )}
                    </Box>
                    <OrderSummary>
                        <Button w='100%' size='lg' mt='16px' onClick={() => navigate('/checkout')}>
                            Proceed to checkout
                        </Button>
                        <Button as={Link} to='/products' w='100%' mt='10px' variant='ghost'>
                            Continue shopping
                        </Button>
                    </OrderSummary>
                </Flex>
            </Grid>
        </Wrap>
    )
}
