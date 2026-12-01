import {
    Box, Button, Flex, FormControl, FormErrorMessage, FormLabel, Grid, GridItem, Heading, Image, Input,
    Radio, RadioGroup, Stack, Text, Textarea, useToast
} from "@chakra-ui/react"
import { useState } from "react"
import { Link, Navigate, useNavigate } from "react-router-dom"
import { OrderSummary } from "../Components/OrderSummary"
import { Wrap } from "../Components/Wrap"
import { useAuth } from "../Context/AuthContext"
import { useShop } from "../Context/ShopContext"
import { formatPrice, notify } from "../utils/helpers"

const emptyAddress = { name: "", phone: "", address: "", city: "", state: "", pincode: "" }

const validate = (a, payment, card) => {
    const errors = {}
    if (!a.name.trim()) errors.name = "Name is required"
    if (!/^[6-9][0-9]{9}$/.test(a.phone)) errors.phone = "Enter a valid 10 digit mobile number"
    if (a.address.trim().length < 8) errors.address = "Enter your full address"
    if (!a.city.trim()) errors.city = "City is required"
    if (!a.state.trim()) errors.state = "State is required"
    if (!/^[1-9][0-9]{5}$/.test(a.pincode)) errors.pincode = "Enter a valid 6 digit pincode"
    if (payment === 'upi' && !/^[\w.\-]{2,}@[\w]{2,}$/.test(card.upi)) errors.upi = "Enter a valid UPI id (like name@bank)"
    if (payment === 'card') {
        if (card.number.replace(/\s/g, '').length !== 16) errors.number = "Card number must be 16 digits"
        if (!/^(0[1-9]|1[0-2])\/\d{2}$/.test(card.expiry)) errors.expiry = "Use MM/YY"
        if (!/^\d{3}$/.test(card.cvv)) errors.cvv = "3 digits"
    }
    return errors
}

export const Checkout = () => {
    const { auth } = useAuth();
    const { cartItems, placeOrder } = useShop();
    const [address, setAddress] = useState({ ...emptyAddress, name: `${auth.user.fName} ${auth.user.lName}` })
    const [payment, setPayment] = useState('upi')
    const [card, setCard] = useState({ upi: "", number: "", expiry: "", cvv: "" })
    const [errors, setErrors] = useState({})
    const toast = useToast();
    const navigate = useNavigate();

    // after placing the order the cart is empty, so dont bounce to cart
    const [placed, setPlaced] = useState(false)
    if (cartItems.length === 0 && !placed) {
        return <Navigate to='/cart' replace />
    }

    const handleChange = (e) => {
        setAddress((prev) => ({ ...prev, [e.target.name]: e.target.value }))
    }

    const handleCard = (e) => {
        let { name, value } = e.target
        if (name === 'number') value = value.replace(/\D/g, '').slice(0, 16).replace(/(.{4})/g, '$1 ').trim()
        if (name === 'cvv') value = value.replace(/\D/g, '').slice(0, 3)
        setCard((prev) => ({ ...prev, [name]: value }))
    }

    const handleSubmit = (e) => {
        e.preventDefault();
        const found = validate(address, payment, card)
        setErrors(found)
        if (Object.keys(found).length > 0) {
            notify(toast, "Please fix the highlighted fields.", "error")
            return;
        }
        setPlaced(true)
        const order = placeOrder(auth.user, address, payment)
        navigate(`/order-success/${order.id}`, { replace: true })
    }

    return (
        <Wrap py={{ base: "20px", md: "36px" }}>
            <Heading fontSize={{ base: "26px", md: "36px" }}>Checkout</Heading>
            <form onSubmit={handleSubmit} noValidate>
                <Grid mt='24px' templateColumns={{ base: "1fr", lg: "1fr 380px" }} gap='28px' alignItems='start'>
                    <Flex direction='column' gap='20px'>
                        <Box bg='ink.card' border='1px solid' borderColor='ink.line' borderRadius='16px' p={{ base: "16px", md: "24px" }}>
                            <Text fontWeight={700} fontSize='18px' mb='16px'>1. Delivery address</Text>
                            <Grid templateColumns={{ base: "1fr", md: "1fr 1fr" }} gap='14px'>
                                <FormControl isInvalid={errors.name}>
                                    <FormLabel fontSize='14px'>Full name</FormLabel>
                                    <Input name='name' value={address.name} onChange={handleChange} />
                                    <FormErrorMessage>{errors.name}</FormErrorMessage>
                                </FormControl>
                                <FormControl isInvalid={errors.phone}>
                                    <FormLabel fontSize='14px'>Mobile number</FormLabel>
                                    <Input name='phone' value={address.phone} maxLength={10} inputMode='numeric'
                                        onChange={(e) => setAddress((prev) => ({ ...prev, phone: e.target.value.replace(/\D/g, '') }))} />
                                    <FormErrorMessage>{errors.phone}</FormErrorMessage>
                                </FormControl>
                                <GridItem colSpan={{ base: 1, md: 2 }}>
                                    <FormControl isInvalid={errors.address}>
                                        <FormLabel fontSize='14px'>Address</FormLabel>
                                        <Textarea name='address' rows={3} value={address.address} onChange={handleChange}
                                            placeholder='House no, street, area' />
                                        <FormErrorMessage>{errors.address}</FormErrorMessage>
                                    </FormControl>
                                </GridItem>
                                <FormControl isInvalid={errors.city}>
                                    <FormLabel fontSize='14px'>City</FormLabel>
                                    <Input name='city' value={address.city} onChange={handleChange} />
                                    <FormErrorMessage>{errors.city}</FormErrorMessage>
                                </FormControl>
                                <FormControl isInvalid={errors.state}>
                                    <FormLabel fontSize='14px'>State</FormLabel>
                                    <Input name='state' value={address.state} onChange={handleChange} />
                                    <FormErrorMessage>{errors.state}</FormErrorMessage>
                                </FormControl>
                                <FormControl isInvalid={errors.pincode}>
                                    <FormLabel fontSize='14px'>Pincode</FormLabel>
                                    <Input name='pincode' value={address.pincode} maxLength={6} inputMode='numeric'
                                        onChange={(e) => setAddress((prev) => ({ ...prev, pincode: e.target.value.replace(/\D/g, '') }))} />
                                    <FormErrorMessage>{errors.pincode}</FormErrorMessage>
                                </FormControl>
                            </Grid>
                        </Box>

                        <Box bg='ink.card' border='1px solid' borderColor='ink.line' borderRadius='16px' p={{ base: "16px", md: "24px" }}>
                            <Text fontWeight={700} fontSize='18px' mb='16px'>2. Payment</Text>
                            <RadioGroup value={payment} onChange={setPayment} colorScheme='brand'>
                                <Stack spacing='12px'>
                                    <Radio value='upi'>UPI</Radio>
                                    <Radio value='card'>Credit / Debit card</Radio>
                                    <Radio value='cod'>Cash on delivery</Radio>
                                </Stack>
                            </RadioGroup>

                            {payment === 'upi' && (
                                <FormControl mt='16px' isInvalid={errors.upi}>
                                    <Input name='upi' placeholder='yourname@bank' value={card.upi} onChange={handleCard} />
                                    <FormErrorMessage>{errors.upi}</FormErrorMessage>
                                </FormControl>
                            )}
                            {payment === 'card' && (
                                <Grid mt='16px' templateColumns='1fr 1fr' gap='14px'>
                                    <GridItem colSpan={2}>
                                        <FormControl isInvalid={errors.number}>
                                            <Input name='number' placeholder='Card number' inputMode='numeric'
                                                value={card.number} onChange={handleCard} />
                                            <FormErrorMessage>{errors.number}</FormErrorMessage>
                                        </FormControl>
                                    </GridItem>
                                    <FormControl isInvalid={errors.expiry}>
                                        <Input name='expiry' placeholder='MM/YY' maxLength={5} value={card.expiry} onChange={handleCard} />
                                        <FormErrorMessage>{errors.expiry}</FormErrorMessage>
                                    </FormControl>
                                    <FormControl isInvalid={errors.cvv}>
                                        <Input name='cvv' placeholder='CVV' type='password' inputMode='numeric'
                                            value={card.cvv} onChange={handleCard} />
                                        <FormErrorMessage>{errors.cvv}</FormErrorMessage>
                                    </FormControl>
                                </Grid>
                            )}
                            <Text fontSize='12px' color='ink.muted' mt='14px'>
                                This is a demo store. No payment is processed, so never enter real card details.
                            </Text>
                        </Box>
                    </Flex>

                    <Flex direction='column' gap='16px' position={{ lg: "sticky" }} top='100px'>
                        <Box bg='ink.card' border='1px solid' borderColor='ink.line' borderRadius='16px' p='20px'>
                            <Text fontWeight={700} mb='12px'>Items ({cartItems.length})</Text>
                            <Flex direction='column' gap='10px'>
                                {cartItems.map((item) => (
                                    <Flex key={item.id} gap='12px' align='center'>
                                        <Image src={item.images[0]} w='48px' h='48px' borderRadius='8px' objectFit='cover' />
                                        <Text flex='1' fontSize='14px' noOfLines={1}>{item.title} × {item.qty}</Text>
                                        <Text fontSize='14px' fontWeight={600}>{formatPrice(item.finalPrice * item.qty)}</Text>
                                    </Flex>
                                ))}
                            </Flex>
                        </Box>
                        <OrderSummary>
                            <Button type='submit' w='100%' size='lg' mt='16px'>Place order</Button>
                            <Button as={Link} to='/cart' w='100%' mt='10px' variant='ghost'>Back to cart</Button>
                        </OrderSummary>
                    </Flex>
                </Grid>
            </form>
        </Wrap>
    )
}
