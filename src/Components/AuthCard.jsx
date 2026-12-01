import { Box, Heading, Text } from "@chakra-ui/react"
import { Wrap } from "./Wrap"

// centered card used by login, signup and forgot password
export const AuthCard = ({ title, subtitle, children }) => {
    return (
        <Wrap py={{ base: "28px", md: "64px" }}>
            <Box maxW='440px' mx='auto' bg='ink.card' border='1px solid' borderColor='ink.line' borderRadius='20px'
                p={{ base: "24px 18px", md: "36px" }}>
                <Heading textAlign='center' fontSize={{ base: "26px", md: "30px" }}>{title}</Heading>
                <Text textAlign='center' color='ink.muted' mt='6px' mb='24px' fontSize='14px'>{subtitle}</Text>
                {children}
            </Box>
        </Wrap>
    )
}
