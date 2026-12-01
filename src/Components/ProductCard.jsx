import { Badge, Box, Button, Flex, IconButton, Image, Text, useToast } from "@chakra-ui/react"
import { AiFillHeart, AiOutlineHeart } from "react-icons/ai"
import { Link } from "react-router-dom"
import { useShop } from "../Context/ShopContext"
import { discountPercent, formatPrice, notify } from "../utils/helpers"
import { StarRating } from "./StarRating"

export const ProductCard = ({ product }) => {
    const { addToCart, toggleWishlist, isWished } = useShop();
    const toast = useToast();
    const wished = isWished(product.id)

    const handleAdd = () => {
        addToCart(product.id)
        notify(toast, "Added to cart", "success", product.title)
    }

    return (
        <Flex direction='column' bg='ink.card' border='1px solid' borderColor='ink.line'
            borderRadius='16px' overflow='hidden' h='100%' transition='all 0.2s'
            _hover={{ borderColor: 'brand.400', transform: 'translateY(-4px)' }}>
            <Box position='relative'>
                <Link to={`/product-details/${product.id}`}>
                    <Image src={product.images[0]} alt={product.title} w='100%' h={{ base: "150px", md: "200px" }}
                        objectFit='cover' loading='lazy' />
                </Link>
                <Badge position='absolute' top='10px' left='10px' bg='#ff7a59' color='white'
                    borderRadius='6px' px='8px' py='2px'>
                    {discountPercent(product)}% OFF
                </Badge>
                <IconButton aria-label='wishlist' position='absolute' top='8px' right='8px'
                    size='sm' borderRadius='full' bg='blackAlpha.600' color={wished ? '#ff5d7a' : 'white'}
                    _hover={{ bg: 'blackAlpha.800' }} onClick={() => toggleWishlist(product.id)}
                    icon={wished ? <AiFillHeart size='18px' /> : <AiOutlineHeart size='18px' />} />
                {product.tag && (
                    <Badge position='absolute' bottom='10px' left='10px' bg='whiteAlpha.900' color='black'
                        borderRadius='6px' px='8px' textTransform='capitalize'>
                        {product.tag === 'bestseller' ? 'Best Seller' : product.tag}
                    </Badge>
                )}
            </Box>
            <Flex direction='column' p={{ base: "12px", md: "16px" }} gap='6px' flex='1'>
                <Text fontSize='12px' color='brand.300' fontWeight={600}>{product.brand}</Text>
                <Text as={Link} to={`/product-details/${product.id}`} fontWeight={600}
                    fontSize={{ base: "14px", md: "16px" }} noOfLines={1} _hover={{ color: 'brand.200' }}>
                    {product.title}
                </Text>
                <Text fontSize='13px' color='ink.muted' noOfLines={1}>{product.info}</Text>
                <StarRating rating={product.rating} reviews={product.reviews} />
                <Flex align='baseline' gap='8px' mt='auto' pt='6px' wrap='wrap'>
                    <Text fontWeight={700} fontSize={{ base: "16px", md: "18px" }}>
                        {formatPrice(product.finalPrice)}
                    </Text>
                    <Text fontSize='13px' color='ink.muted' textDecoration='line-through'>
                        {formatPrice(product.originalPrice)}
                    </Text>
                </Flex>
                <Button size='sm' mt='6px' onClick={handleAdd}>
                    Add to cart
                </Button>
            </Flex>
        </Flex>
    )
}
