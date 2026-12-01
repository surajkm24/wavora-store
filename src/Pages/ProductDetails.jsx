import {
    Badge, Box, Button, Flex, Grid, Heading, Image, Input, Tab, TabList, TabPanel, TabPanels,
    Tabs, Text, useToast
} from "@chakra-ui/react"
import { useEffect, useState } from "react"
import { AiFillHeart, AiOutlineHeart } from "react-icons/ai"
import { BsBoxSeam, BsCheck2Circle, BsShieldCheck } from "react-icons/bs"
import { Link, useNavigate, useParams } from "react-router-dom"
import { ProductCard } from "../Components/ProductCard"
import { StarRating } from "../Components/StarRating"
import { Wrap } from "../Components/Wrap"
import { useShop } from "../Context/ShopContext"
import { getProduct, products, reviews } from "../data/products.data"
import { discountPercent, formatPrice, notify } from "../utils/helpers"

export const ProductDetails = () => {
    const { id } = useParams();
    const product = getProduct(id)
    const [activeImg, setActiveImg] = useState(0)
    const [qty, setQty] = useState(1)
    const [pincode, setPincode] = useState("")
    const [delivery, setDelivery] = useState("")
    const { addToCart, toggleWishlist, isWished } = useShop();
    const toast = useToast();
    const navigate = useNavigate();

    useEffect(() => {
        setActiveImg(0)
        setQty(1)
        setDelivery("")
        setPincode("")
    }, [id])

    if (!product) {
        return (
            <Wrap py='80px' textAlign='center'>
                <Heading fontSize='28px'>Product not found</Heading>
                <Text color='ink.muted' mt='8px'>It may have been removed.</Text>
                <Button as={Link} to='/products' mt='20px'>Browse products</Button>
            </Wrap>
        )
    }

    const wished = isWished(product.id)
    const related = products.filter((item) => item.category === product.category && item.id !== product.id).slice(0, 4)

    const handleAdd = () => {
        addToCart(product.id, qty)
        notify(toast, "Added to cart", "success", `${qty} x ${product.title}`)
    }

    const handleBuyNow = () => {
        addToCart(product.id, qty)
        navigate('/checkout')
    }

    const checkPincode = () => {
        if (!/^[1-9][0-9]{5}$/.test(pincode)) {
            setDelivery("error")
            return
        }
        setDelivery("ok")
    }

    const specs = [
        ['Brand', product.brand],
        ['Category', product.category],
        ['Type', product.type],
        ['Connectivity', product.connectivity],
        ['Playtime', product.playtime],
        ['Warranty', '1 Year'],
    ]

    return (
        <Wrap py={{ base: "20px", md: "36px" }}>
            <Text fontSize='13px' color='ink.muted' mb='16px'>
                <Link to='/'>Home</Link> / <Link to={`/products/${product.category.toLowerCase()}`}>{product.category}</Link> / {product.title}
            </Text>

            <Grid templateColumns={{ base: "1fr", md: "1fr 1fr" }} gap={{ base: "24px", lg: "56px" }}>
                <Box>
                    <Box bg='ink.card' border='1px solid' borderColor='ink.line' borderRadius='20px' overflow='hidden'>
                        <Image src={product.images[activeImg]} alt={product.title} w='100%'
                            h={{ base: "280px", md: "420px" }} objectFit='cover' />
                    </Box>
                    <Flex gap='10px' mt='12px'>
                        {product.images.map((img, i) => (
                            <Image key={i} src={img} alt='' w='80px' h='64px' objectFit='cover' borderRadius='10px'
                                cursor='pointer' border='2px solid' borderColor={i === activeImg ? 'brand.400' : 'transparent'}
                                opacity={i === activeImg ? 1 : 0.6} onClick={() => setActiveImg(i)} />
                        ))}
                    </Flex>
                </Box>

                <Box>
                    <Text color='brand.300' fontWeight={600} fontSize='14px'>{product.brand}</Text>
                    <Heading mt='4px' fontSize={{ base: "26px", md: "34px" }}>{product.title}</Heading>
                    <Text color='ink.muted' mt='6px'>{product.info}</Text>
                    <Box mt='12px'>
                        <StarRating rating={product.rating} reviews={product.reviews} size='16px' />
                    </Box>

                    <Flex align='baseline' gap='12px' mt='20px' wrap='wrap'>
                        <Text fontFamily='heading' fontWeight={700} fontSize='34px'>{formatPrice(product.finalPrice)}</Text>
                        <Text color='ink.muted' textDecoration='line-through' fontSize='18px'>
                            {formatPrice(product.originalPrice)}
                        </Text>
                        <Badge bg='#ff7a59' color='white' px='8px' borderRadius='6px'>
                            {discountPercent(product)}% OFF
                        </Badge>
                    </Flex>
                    <Text fontSize='12px' color='ink.muted'>Inclusive of all taxes</Text>

                    <Text mt='20px' color='#c4cbe0'>{product.description}</Text>

                    <Flex mt='24px' align='center' justify='space-between'>
                        <Flex align='center' border='1px solid' borderColor='ink.line' borderRadius='10px'>
                            <Button variant='ghost' onClick={() => setQty(Math.max(1, qty - 1))}>−</Button>
                            <Text w='34px' textAlign='center' fontWeight={600}>{qty}</Text>
                            <Button variant='ghost' onClick={() => setQty(Math.min(10, qty + 1))}>+</Button>
                        </Flex>
                        <Button variant='outline' borderColor='ink.line' color={wished ? '#ff5d7a' : 'white'}
                            onClick={() => toggleWishlist(product.id)}
                            leftIcon={wished ? <AiFillHeart size='20px' /> : <AiOutlineHeart size='20px' />}>
                            {wished ? 'Saved' : 'Save'}
                        </Button>
                    </Flex>
                    <Flex mt='14px' gap='12px'>
                        <Button flex='1' size='lg' onClick={handleAdd}>Add to cart</Button>
                        <Button flex='1' size='lg' variant='outline' onClick={handleBuyNow}>Buy now</Button>
                    </Flex>

                    <Box mt='24px' p='16px' bg='ink.card' border='1px solid' borderColor='ink.line' borderRadius='14px'>
                        <Text fontWeight={600} mb='8px' fontSize='14px'>Check delivery</Text>
                        <Flex gap='8px'>
                            <Input placeholder='Enter pincode' maxLength={6} value={pincode}
                                onChange={(e) => setPincode(e.target.value.replace(/\D/g, ''))} />
                            <Button onClick={checkPincode}>Check</Button>
                        </Flex>
                        {delivery === 'ok' && (
                            <Text color='#4ade80' fontSize='14px' mt='8px'>Delivery in 3-5 days to {pincode}.</Text>
                        )}
                        {delivery === 'error' && (
                            <Text color='#ff7a8a' fontSize='14px' mt='8px'>Please enter a valid 6 digit pincode.</Text>
                        )}
                    </Box>

                    <Flex mt='16px' gap='20px' wrap='wrap' color='ink.muted' fontSize='13px'>
                        <Flex align='center' gap='6px'><BsShieldCheck /> 1 year warranty</Flex>
                        <Flex align='center' gap='6px'><BsBoxSeam /> Free delivery above ₹999</Flex>
                        <Flex align='center' gap='6px'><BsCheck2Circle /> 7 day returns</Flex>
                    </Flex>
                </Box>
            </Grid>

            <Tabs mt={{ base: "36px", md: "56px" }} colorScheme='brand'>
                <TabList borderColor='ink.line'>
                    <Tab>Features</Tab>
                    <Tab>Specifications</Tab>
                    <Tab>Reviews</Tab>
                </TabList>
                <TabPanels>
                    <TabPanel px='0' pt='20px'>
                        <Flex direction='column' gap='10px'>
                            {product.features.map((item) => (
                                <Flex key={item} gap='10px' align='center'>
                                    <Box color='brand.300'><BsCheck2Circle /></Box>
                                    <Text>{item}</Text>
                                </Flex>
                            ))}
                        </Flex>
                    </TabPanel>
                    <TabPanel px='0' pt='20px'>
                        <Box maxW='560px' border='1px solid' borderColor='ink.line' borderRadius='12px' overflow='hidden'>
                            {specs.map(([label, value], i) => (
                                <Flex key={label} px='16px' py='12px' bg={i % 2 ? 'transparent' : 'ink.card'}>
                                    <Text w='140px' color='ink.muted' fontSize='14px'>{label}</Text>
                                    <Text fontSize='14px'>{value}</Text>
                                </Flex>
                            ))}
                        </Box>
                    </TabPanel>
                    <TabPanel px='0' pt='20px'>
                        <Flex direction='column' gap='14px' maxW='700px'>
                            {reviews.map((item) => (
                                <Box key={item.name} p='16px' bg='ink.card' border='1px solid' borderColor='ink.line'
                                    borderRadius='12px'>
                                    <Flex justify='space-between' align='center'>
                                        <Text fontWeight={600}>{item.name}</Text>
                                        <StarRating rating={item.rating} />
                                    </Flex>
                                    <Text mt='8px' color='#c4cbe0' fontSize='14px'>{item.text}</Text>
                                </Box>
                            ))}
                        </Flex>
                    </TabPanel>
                </TabPanels>
            </Tabs>

            {related.length > 0 && (
                <Box mt={{ base: "36px", md: "56px" }}>
                    <Heading fontSize={{ base: "22px", md: "28px" }}>You may also like</Heading>
                    <Grid mt='20px' templateColumns={{ base: "1fr 1fr", lg: "repeat(4, 1fr)" }} gap={{ base: "12px", md: "20px" }}>
                        {related.map((item) => (
                            <ProductCard key={item.id} product={item} />
                        ))}
                    </Grid>
                </Box>
            )}
        </Wrap>
    )
}
