import { Box, Button, Flex, Grid, IconButton, Input, Stack, Text, useToast } from "@chakra-ui/react"
import { useState } from "react"
import { FaCcAmex, FaCcMastercard, FaCcPaypal, FaCcVisa, FaGithub, FaInstagram, FaLinkedinIn, FaTwitter, FaYoutube } from "react-icons/fa"
import { Link } from "react-router-dom"
import { subscribeForEmails } from "../../controllers/subscribe.controllers"
import { footerLinks } from "../../data/footer.data"
import { Logo } from "../Logo"
import { Wrap } from "../Wrap"

const socials = [
    { icon: <FaInstagram />, label: 'Instagram' },
    { icon: <FaTwitter />, label: 'Twitter' },
    { icon: <FaYoutube />, label: 'YouTube' },
    { icon: <FaLinkedinIn />, label: 'LinkedIn' },
    { icon: <FaGithub />, label: 'GitHub' },
]

export const Footer = () => {
    const [email, setEmail] = useState('');
    const toast = useToast();

    const handleSubscribe = (e) => {
        e.preventDefault();
        if (subscribeForEmails(email, toast)) setEmail('')
    }

    return (
        <Box bg='#080b14' borderTop='1px solid' borderColor='ink.line' mt='60px'>
            <Wrap py={{ base: "36px", md: "56px" }}>
                <Grid templateColumns={{ base: "1fr", md: "1fr 1fr", lg: "1.4fr 2fr" }} gap={{ base: "32px", lg: "60px" }}>
                    <Box>
                        <Logo size={32} />
                        <Text color='ink.muted' fontSize='14px' mt='14px' maxW='380px'>
                            Headphones, earbuds and earphones for loud days and quiet nights.
                            Sign up and get new drops and offers in your inbox.
                        </Text>
                        <form onSubmit={handleSubscribe}>
                            <Flex mt='16px' gap='8px' maxW='420px'>
                                <Input placeholder='Email address' type='email' value={email}
                                    onChange={(e) => setEmail(e.target.value)} />
                                <Button type='submit' px='24px'>Join</Button>
                            </Flex>
                        </form>
                        <Flex gap='8px' mt='20px'>
                            {socials.map((item) => (
                                <IconButton key={item.label} aria-label={item.label} icon={item.icon}
                                    variant='outline' borderColor='ink.line' borderRadius='full' size='sm' />
                            ))}
                        </Flex>
                    </Box>

                    <Grid templateColumns={{ base: "1fr 1fr", sm: "repeat(3, 1fr)" }} gap='24px'>
                        {footerLinks.map((col) => (
                            <Box key={col.title}>
                                <Text fontWeight={600} mb='12px'>{col.title}</Text>
                                <Stack spacing='8px'>
                                    {col.links.map((item) => (
                                        <Text key={item.label} as={Link} to={item.to} fontSize='14px' color='ink.muted'
                                            _hover={{ color: 'white' }}>
                                            {item.label}
                                        </Text>
                                    ))}
                                </Stack>
                            </Box>
                        ))}
                    </Grid>
                </Grid>

                <Flex mt='40px' pt='20px' borderTop='1px solid' borderColor='ink.line' justify='space-between'
                    align='center' direction={{ base: "column", md: "row" }} gap='14px'>
                    <Flex fontSize='34px' color='ink.muted' gap='10px'>
                        <FaCcVisa /> <FaCcMastercard /> <FaCcAmex /> <FaCcPaypal />
                        <Text fontSize='13px' fontWeight={700} alignSelf='center' border='1px solid'
                            borderColor='ink.muted' px='6px' borderRadius='4px'>UPI</Text>
                    </Flex>
                    <Text fontSize='12px' color='ink.muted' textAlign={{ base: "center", md: "right" }} maxW='520px'>
                        © {new Date().getFullYear()} Wavora. This is a demo store built as a portfolio project.
                        Products, brands and orders are fictional and no real payment is taken.
                    </Text>
                </Flex>
            </Wrap>
        </Box>
    )
}
