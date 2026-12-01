import { Button, Flex, Heading, Text } from "@chakra-ui/react"
import { Link } from "react-router-dom"
import { Wrap } from "../Components/Wrap"

export const NotFound = () => {
    return (
        <Wrap py={{ base: "60px", md: "110px" }} textAlign='center'>
            <Heading fontSize={{ base: "88px", md: "140px" }} lineHeight='1' bgGradient='linear(to-r, #9e84ff, #22d3ee)' bgClip='text'>
                404
            </Heading>
            <Heading fontSize={{ base: "24px", md: "32px" }} mt='12px'>This track doesn't exist</Heading>
            <Text color='ink.muted' mt='8px'>The page you are looking for was moved or never existed.</Text>
            <Flex justify='center' gap='12px' mt='28px' wrap='wrap'>
                <Button as={Link} to='/' size='lg'>Go home</Button>
                <Button as={Link} to='/products' size='lg' variant='outline' borderColor='ink.line'>Browse products</Button>
            </Flex>
        </Wrap>
    )
}
