import { Button, Grid, Heading, Text } from "@chakra-ui/react"
import { Link } from "react-router-dom"
import { ProductCard } from "../Components/ProductCard"
import { Wrap } from "../Components/Wrap"
import { useShop } from "../Context/ShopContext"
import { getProduct } from "../data/products.data"

export const Wishlist = () => {
    const { wishlist } = useShop();
    const items = wishlist.map((id) => getProduct(id)).filter(Boolean)

    return (
        <Wrap py={{ base: "20px", md: "36px" }}>
            <Heading fontSize={{ base: "26px", md: "36px" }}>My wishlist</Heading>
            {items.length === 0 ? (
                <Wrap py='60px' textAlign='center'>
                    <Text fontSize='56px'>💜</Text>
                    <Heading fontSize='24px' mt='8px'>Nothing saved yet</Heading>
                    <Text color='ink.muted' mt='8px'>Tap the heart on any product to save it here.</Text>
                    <Button as={Link} to='/products' mt='24px'>Browse products</Button>
                </Wrap>
            ) : (
                <Grid mt='24px' templateColumns={{ base: "1fr 1fr", md: "repeat(3, 1fr)", lg: "repeat(4, 1fr)" }}
                    gap={{ base: "12px", md: "20px" }}>
                    {items.map((item) => (
                        <ProductCard key={item.id} product={item} />
                    ))}
                </Grid>
            )}
        </Wrap>
    )
}
