import { Box } from "@chakra-ui/react"

// page width + side padding, used on every section
export const Wrap = ({ children, ...rest }) => {
    return (
        <Box maxW='1280px' mx='auto' px={{ base: "16px", md: "24px", lg: "32px" }} {...rest}>
            {children}
        </Box>
    )
}
