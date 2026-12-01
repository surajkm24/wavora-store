import { Box, Grid, Heading, Image, Text } from "@chakra-ui/react"
import { Link } from "react-router-dom"
import { categories } from "../../data/products.data"
import { Wrap } from "../Wrap"

export const Categories = () => {
    return (
        <Wrap mt={{ base: "40px", md: "64px" }}>
            <Heading fontSize={{ base: "22px", md: "30px" }}>Shop by category</Heading>
            <Grid mt='20px' templateColumns={{ base: "1fr 1fr", md: "repeat(4, 1fr)" }} gap={{ base: "12px", md: "20px" }}>
                {categories.map((item) => (
                    <Box key={item.slug} as={Link} to={`/products/${item.slug}`} position='relative' overflow='hidden'
                        borderRadius='18px' h={{ base: "160px", md: "230px" }} role='group'
                        border='1px solid' borderColor='ink.line'>
                        <Image src={item.img} alt={item.name} w='100%' h='100%' objectFit='cover'
                            transition='transform 0.4s' _groupHover={{ transform: 'scale(1.08)' }} />
                        <Box position='absolute' inset='0' bgGradient='linear(to-t, blackAlpha.800, transparent 65%)' />
                        <Box position='absolute' bottom='14px' left='16px'>
                            <Text fontFamily='heading' fontWeight={600} fontSize={{ base: "17px", md: "22px" }}>
                                {item.name}
                            </Text>
                            <Text fontSize='12px' color='whiteAlpha.800'>{item.text}</Text>
                        </Box>
                    </Box>
                ))}
            </Grid>
        </Wrap>
    )
}
