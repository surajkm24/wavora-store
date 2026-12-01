import { Box, Heading, Text } from "@chakra-ui/react"
import { useEffect } from "react"
import { Wrap } from "../Components/Wrap"
import { pages } from "../data/pages.data"

export const StaticPage = ({ page }) => {
    const data = pages[page]

    useEffect(() => {
        document.title = `${data.title} | Wavora`
        return () => { document.title = 'Wavora | Audio that moves you' }
    }, [data])

    return (
        <Wrap py={{ base: "28px", md: "56px" }}>
            <Box maxW='760px' mx='auto'>
                <Heading fontSize={{ base: "30px", md: "44px" }}>{data.title}</Heading>
                <Text color='ink.muted' fontSize={{ base: "16px", md: "18px" }} mt='8px'>{data.intro}</Text>
                {data.sections.map((item) => (
                    <Box key={item.heading} mt='32px'>
                        <Heading fontSize='22px'>{item.heading}</Heading>
                        <Text mt='8px' color='#c4cbe0' lineHeight='1.8'>{item.text}</Text>
                    </Box>
                ))}
            </Box>
        </Wrap>
    )
}
