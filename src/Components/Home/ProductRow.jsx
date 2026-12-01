import { Box, Button, Flex, Grid, Heading, Text } from "@chakra-ui/react"
import { Link } from "react-router-dom"
import { ProductCard } from "../ProductCard"
import { Wrap } from "../Wrap"

export const ProductRow = ({ title, subtitle, products, link }) => {
    return (
        <Wrap mt={{ base: "40px", md: "64px" }}>
            <Flex justify='space-between' align='flex-end'>
                <Box>
                    <Heading fontSize={{ base: "22px", md: "30px" }}>{title}</Heading>
                    <Text color='ink.muted' fontSize={{ base: "13px", md: "15px" }} mt='4px'>{subtitle}</Text>
                </Box>
                <Button as={Link} to={link} variant='link' size='sm' colorScheme='brand'>
                    View all
                </Button>
            </Flex>
            <Grid mt='20px' templateColumns={{ base: "1fr 1fr", lg: "repeat(4, 1fr)" }}
                gap={{ base: "12px", md: "20px" }}>
                {products.map((item) => (
                    <ProductCard key={item.id} product={item} />
                ))}
            </Grid>
        </Wrap>
    )
}
