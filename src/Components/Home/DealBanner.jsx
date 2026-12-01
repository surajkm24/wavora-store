import { Box, Button, Flex, Heading, Text } from "@chakra-ui/react"
import { useEffect, useState } from "react"
import { Link } from "react-router-dom"
import { Wrap } from "../Wrap"

// time left till midnight, resets every day
const getTimeLeft = () => {
    const now = new Date()
    const end = new Date()
    end.setHours(24, 0, 0, 0)
    const diff = Math.max(end - now, 0)
    return {
        hours: Math.floor(diff / 3600000),
        minutes: Math.floor((diff % 3600000) / 60000),
        seconds: Math.floor((diff % 60000) / 1000),
    }
}

const TimeBox = ({ value, label }) => (
    <Box bg='blackAlpha.500' borderRadius='12px' w={{ base: "62px", md: "76px" }} py='10px' textAlign='center'>
        <Text fontFamily='heading' fontWeight={700} fontSize={{ base: "22px", md: "30px" }}>
            {String(value).padStart(2, '0')}
        </Text>
        <Text fontSize='11px' color='whiteAlpha.700'>{label}</Text>
    </Box>
)

export const DealBanner = () => {
    const [time, setTime] = useState(getTimeLeft())

    useEffect(() => {
        const timer = setInterval(() => setTime(getTimeLeft()), 1000)
        return () => clearInterval(timer)
    }, [])

    return (
        <Wrap mt={{ base: "40px", md: "64px" }}>
            <Flex bg='linear-gradient(120deg, #4d33b8, #7c5cff 50%, #22a8c9)' borderRadius='24px'
                p={{ base: "28px 20px", md: "44px 56px" }} justify='space-between' align='center'
                direction={{ base: "column", md: "row" }} gap='24px' textAlign={{ base: "center", md: "left" }}>
                <Box>
                    <Text fontWeight={600} letterSpacing='2px' fontSize='13px'>DEAL OF THE DAY</Text>
                    <Heading mt='8px' fontSize={{ base: "26px", md: "40px" }}>Up to 70% off on earbuds</Heading>
                    <Text mt='8px' color='whiteAlpha.900'>Use code <b>WAVE10</b> at checkout for an extra 10% off.</Text>
                    <Button as={Link} to='/products/earbuds' mt='20px' bg='white' color='brand.700'
                        _hover={{ bg: 'whiteAlpha.900' }}>
                        Grab the deal
                    </Button>
                </Box>
                <Flex gap='10px'>
                    <TimeBox value={time.hours} label='Hours' />
                    <TimeBox value={time.minutes} label='Mins' />
                    <TimeBox value={time.seconds} label='Secs' />
                </Flex>
            </Flex>
        </Wrap>
    )
}
