import { Box, Button, Flex, FormControl, FormLabel, Grid, Heading, Input, Text, useToast } from "@chakra-ui/react"
import { useState } from "react"
import { Link, useNavigate } from "react-router-dom"
import { PasswordInput } from "../Components/PasswordInput"
import { Wrap } from "../Components/Wrap"
import { useAuth } from "../Context/AuthContext"
import { changeOwnPassword, logout, updateProfile } from "../controllers/auth.controllers"
import { useShop } from "../Context/ShopContext"

const Card = ({ title, children }) => (
    <Box bg='ink.card' border='1px solid' borderColor='ink.line' borderRadius='16px' p={{ base: "18px", md: "26px" }}>
        <Text fontWeight={700} fontSize='18px' mb='16px'>{title}</Text>
        {children}
    </Box>
)

export const Account = () => {
    const { auth, setAuth } = useAuth();
    const { orders, wishlist, relinkOrders } = useShop();
    const user = auth.user
    const [profile, setProfile] = useState({ fName: user.fName, lName: user.lName, email: user.email })
    const [passwords, setPasswords] = useState({ current: "", next: "" })
    const toast = useToast();
    const navigate = useNavigate();

    const myOrders = orders.filter((item) => item.email === user.email)

    const saveProfile = (e) => {
        e.preventDefault();
        const changes = { fName: profile.fName.trim(), lName: profile.lName.trim(), email: profile.email.trim() }
        const ok = updateProfile(user.email, changes, toast, setAuth)
        if (ok && changes.email !== user.email) {
            relinkOrders(user.email, changes.email)
        }
    }

    const savePassword = (e) => {
        e.preventDefault();
        if (changeOwnPassword(user, passwords.current, passwords.next, toast, setAuth)) {
            setPasswords({ current: "", next: "" })
        }
    }

    const handleLogout = () => {
        logout(toast, setAuth)
        navigate('/')
    }

    return (
        <Wrap py={{ base: "20px", md: "36px" }}>
            <Flex justify='space-between' align='center' wrap='wrap' gap='12px'>
                <Box>
                    <Heading fontSize={{ base: "26px", md: "36px" }}>My account</Heading>
                    <Text color='ink.muted' mt='4px'>Hi {user.fName}, manage your details here.</Text>
                </Box>
                <Button variant='outline' borderColor='ink.line' color='#ff7a8a' onClick={handleLogout}>Logout</Button>
            </Flex>

            <Grid mt='24px' templateColumns={{ base: "1fr 1fr", md: "repeat(2, 1fr)" }} gap='14px'>
                <Box as={Link} to='/orders' bg='ink.card' border='1px solid' borderColor='ink.line' borderRadius='16px' p='18px'
                    _hover={{ borderColor: 'brand.400' }}>
                    <Text fontFamily='heading' fontWeight={700} fontSize='28px'>{myOrders.length}</Text>
                    <Text color='ink.muted' fontSize='14px'>Orders</Text>
                </Box>
                <Box as={Link} to='/wishlist' bg='ink.card' border='1px solid' borderColor='ink.line' borderRadius='16px' p='18px'
                    _hover={{ borderColor: 'brand.400' }}>
                    <Text fontFamily='heading' fontWeight={700} fontSize='28px'>{wishlist.length}</Text>
                    <Text color='ink.muted' fontSize='14px'>Wishlist items</Text>
                </Box>
            </Grid>

            <Grid mt='20px' templateColumns={{ base: "1fr", lg: "1fr 1fr" }} gap='20px' alignItems='start'>
                <Card title='Personal details'>
                    <form onSubmit={saveProfile}>
                        <Grid templateColumns='1fr 1fr' gap='14px'>
                            <FormControl>
                                <FormLabel fontSize='14px'>First name</FormLabel>
                                <Input value={profile.fName} onChange={(e) => setProfile({ ...profile, fName: e.target.value })} />
                            </FormControl>
                            <FormControl>
                                <FormLabel fontSize='14px'>Last name</FormLabel>
                                <Input value={profile.lName} onChange={(e) => setProfile({ ...profile, lName: e.target.value })} />
                            </FormControl>
                        </Grid>
                        <FormControl mt='14px'>
                            <FormLabel fontSize='14px'>Email</FormLabel>
                            <Input type='email' value={profile.email} onChange={(e) => setProfile({ ...profile, email: e.target.value })} />
                        </FormControl>
                        <Button type='submit' mt='20px'>Save changes</Button>
                    </form>
                </Card>

                <Card title='Change password'>
                    <form onSubmit={savePassword}>
                        <FormControl>
                            <FormLabel fontSize='14px'>Current password</FormLabel>
                            <PasswordInput value={passwords.current} placeholder='Current password'
                                onChange={(e) => setPasswords({ ...passwords, current: e.target.value })} />
                        </FormControl>
                        <FormControl mt='14px'>
                            <FormLabel fontSize='14px'>New password</FormLabel>
                            <PasswordInput value={passwords.next} placeholder='At least 8 characters'
                                onChange={(e) => setPasswords({ ...passwords, next: e.target.value })} />
                        </FormControl>
                        <Button type='submit' mt='20px'>Update password</Button>
                    </form>
                </Card>
            </Grid>
        </Wrap>
    )
}
