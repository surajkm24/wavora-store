import { Flex, Text } from "@chakra-ui/react"
import { Link } from "react-router-dom"

export const Logo = ({ size = 28 }) => {
    return (
        <Flex as={Link} to='/' align='center' gap='8px' aria-label='Wavora home'>
            <svg width={size} height={size} viewBox='0 0 64 64'>
                <defs>
                    <linearGradient id='logoGrad' x1='0' y1='0' x2='1' y2='1'>
                        <stop offset='0' stopColor='#7c5cff' />
                        <stop offset='1' stopColor='#22d3ee' />
                    </linearGradient>
                </defs>
                <rect x='6' y='26' width='8' height='12' rx='4' fill='url(#logoGrad)' />
                <rect x='19' y='16' width='8' height='32' rx='4' fill='url(#logoGrad)' />
                <rect x='32' y='6' width='8' height='52' rx='4' fill='url(#logoGrad)' />
                <rect x='45' y='18' width='8' height='28' rx='4' fill='url(#logoGrad)' />
            </svg>
            <Text fontFamily='heading' fontWeight={700} fontSize={size * 0.8} letterSpacing='-0.5px'>
                wavora
            </Text>
        </Flex>
    )
}
