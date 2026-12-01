import { Box, Flex, Grid, Text } from "@chakra-ui/react"
import { BsBoxSeam, BsShieldCheck, BsArrowRepeat, BsLock } from "react-icons/bs"
import { Wrap } from "../Wrap"

const data = [
    { icon: <BsBoxSeam />, title: 'Free delivery', text: 'On orders above ₹999' },
    { icon: <BsShieldCheck />, title: '1 year warranty', text: 'On every product' },
    { icon: <BsArrowRepeat />, title: '7 day returns', text: 'No questions asked' },
    { icon: <BsLock />, title: 'Secure payments', text: 'UPI, cards and COD' },
]

export const Features = () => {
    return (
        <Wrap mt={{ base: "20px", md: "32px" }}>
            <Grid templateColumns={{ base: "1fr 1fr", md: "repeat(4, 1fr)" }} gap={{ base: "10px", md: "16px" }}>
                {data.map((item) => (
                    <Flex key={item.title} bg='ink.card' border='1px solid' borderColor='ink.line' borderRadius='14px'
                        p={{ base: "12px", md: "18px" }} gap='12px' align='center'>
                        <Box fontSize='24px' color='brand.300'>{item.icon}</Box>
                        <Box>
                            <Text fontWeight={600} fontSize={{ base: "13px", md: "15px" }}>{item.title}</Text>
                            <Text fontSize={{ base: "11px", md: "13px" }} color='ink.muted'>{item.text}</Text>
                        </Box>
                    </Flex>
                ))}
            </Grid>
        </Wrap>
    )
}
