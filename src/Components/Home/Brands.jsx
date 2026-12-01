import { Box, Grid, Heading, Text } from "@chakra-ui/react"
import { Link } from "react-router-dom"
import { Wrap } from "../Wrap"

const brandList = [
    { name: 'Wavora', text: 'Our own range. Loud, light and affordable.' },
    { name: 'Nimbus', text: 'Calm, warm sound for long listening.' },
    { name: 'Kairo', text: 'Big bass and big battery.' },
]

export const Brands = () => {
    return (
        <Wrap mt={{ base: "40px", md: "64px" }}>
            <Heading fontSize={{ base: "22px", md: "30px" }}>Brands we love</Heading>
            <Grid mt='20px' templateColumns={{ base: "1fr", sm: "repeat(3, 1fr)" }} gap={{ base: "12px", md: "20px" }}>
                {brandList.map((item) => (
                    <Box key={item.name} as={Link} to={`/products?brand=${item.name}`} bg='ink.card' border='1px solid'
                        borderColor='ink.line' borderRadius='18px' p='24px' textAlign='center'
                        transition='all 0.2s' _hover={{ borderColor: 'brand.400' }}>
                        <Text fontFamily='heading' fontWeight={700} fontSize='28px' letterSpacing='-0.5px'
                            bgGradient='linear(to-r, #9e84ff, #22d3ee)' bgClip='text'>
                            {item.name}
                        </Text>
                        <Text color='ink.muted' fontSize='14px' mt='6px'>{item.text}</Text>
                    </Box>
                ))}
            </Grid>
        </Wrap>
    )
}
