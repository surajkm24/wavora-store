import { Box, Flex, Heading, Text } from "@chakra-ui/react"
import { reviews } from "../../data/products.data"
import { StarRating } from "../StarRating"
import { Wrap } from "../Wrap"

export const Testimonials = () => {
    return (
        <Wrap mt={{ base: "40px", md: "64px" }}>
            <Heading fontSize={{ base: "22px", md: "30px" }}>Loved by listeners</Heading>
            <Flex mt='20px' gap='16px' overflowX='auto' pb='12px' sx={{ scrollSnapType: 'x mandatory' }}>
                {reviews.map((item) => (
                    <Box key={item.name} bg='ink.card' border='1px solid' borderColor='ink.line' borderRadius='16px'
                        p='20px' minW={{ base: "260px", md: "320px" }} flexShrink={0} sx={{ scrollSnapAlign: 'start' }}>
                        <StarRating rating={item.rating} />
                        <Text mt='12px' fontSize='15px' color='#c4cbe0'>"{item.text}"</Text>
                        <Text mt='14px' fontWeight={600} fontSize='14px'>{item.name}</Text>
                        <Text fontSize='12px' color='ink.muted'>Verified buyer</Text>
                    </Box>
                ))}
            </Flex>
        </Wrap>
    )
}
