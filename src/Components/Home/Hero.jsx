import { Box, Button, Flex, Heading, Image, Text } from "@chakra-ui/react"
import { Link } from "react-router-dom"
import heroImg from "../../assets/products/dark-overear.jpg"
import { Wrap } from "../Wrap"

const stats = [
    { value: '50 Hrs', label: 'Battery life' },
    { value: '1 Year', label: 'Warranty' },
    { value: '4.6★', label: 'Avg. rating' },
]

export const Hero = () => {
    return (
        <Wrap pt={{ base: "20px", md: "32px" }}>
            <Flex bg='linear-gradient(135deg, #1a1440 0%, #0f1630 55%, #0b2a3a 100%)' borderRadius='24px'
                overflow='hidden' border='1px solid' borderColor='ink.line' position='relative'
                direction={{ base: "column", md: "row" }} align='center'>
                <Box p={{ base: "28px 22px 8px", md: "56px 0 56px 56px", lg: "72px 0 72px 72px" }}
                    flex='1' zIndex={1}>
                    <Text color='#22d3ee' fontWeight={600} fontSize={{ base: "13px", md: "14px" }} letterSpacing='2px'>
                        NEW  ·  NIMBUS STUDIO 660 ANC
                    </Text>
                    <Heading mt='14px' fontSize={{ base: "34px", sm: "42px", lg: "58px" }} lineHeight='1.1'>
                        Hear every beat.<br />
                        <Text as='span' bgGradient='linear(to-r, #9e84ff, #22d3ee)' bgClip='text'>
                            Lose the noise.
                        </Text>
                    </Heading>
                    <Text mt='16px' color='#b6bfd8' maxW='460px' fontSize={{ base: "15px", md: "17px" }}>
                        Premium sound without the premium price tag. Headphones, earbuds and more,
                        starting at just ₹449.
                    </Text>
                    <Flex gap='12px' mt='26px' wrap='wrap'>
                        <Button as={Link} to='/products' size='lg'>Shop now</Button>
                        <Button as={Link} to='/products/headphones' size='lg' variant='outline'
                            borderColor='whiteAlpha.400' colorScheme='whiteAlpha' color='white'>
                            Explore headphones
                        </Button>
                    </Flex>
                    <Flex gap={{ base: "20px", md: "36px" }} mt='34px' mb={{ base: "20px", md: "0" }}>
                        {stats.map((item) => (
                            <Box key={item.label}>
                                <Text fontFamily='heading' fontWeight={700} fontSize={{ base: "18px", md: "24px" }}>
                                    {item.value}
                                </Text>
                                <Text fontSize='12px' color='ink.muted'>{item.label}</Text>
                            </Box>
                        ))}
                    </Flex>
                </Box>
                <Box flex='1' w='100%' alignSelf='stretch' position='relative' minH={{ base: "240px", md: "auto" }}>
                    <Image src={heroImg} alt='Over-ear headphones' w='100%' h='100%' objectFit='cover'
                        position='absolute' inset='0'
                        style={{ maskImage: 'linear-gradient(to left, black 60%, transparent)', WebkitMaskImage: 'linear-gradient(to left, black 60%, transparent)' }} />
                </Box>
            </Flex>
        </Wrap>
    )
}
