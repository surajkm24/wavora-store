import {
    Badge, Box, Drawer, DrawerBody, DrawerCloseButton, DrawerContent, DrawerHeader, DrawerOverlay,
    Flex, IconButton, Stack, Text, useDisclosure
} from "@chakra-ui/react"
import { AiOutlineHeart, AiOutlineMenu, AiOutlineSearch, AiOutlineShoppingCart } from 'react-icons/ai'
import { Link, NavLink } from 'react-router-dom'
import { useShop } from "../../Context/ShopContext"
import { useAuth } from "../../Context/AuthContext"
import { Logo } from "../Logo"
import { Wrap } from "../Wrap"
import { ProfileMenu } from "./ProfileMenu"
import { SearchModal } from "./SearchModal"

const links = [
    { label: 'Headphones', to: '/products/headphones' },
    { label: 'Earbuds', to: '/products/earbuds' },
    { label: 'Earphones', to: '/products/earphones' },
    { label: 'Neckbands', to: '/products/neckbands' },
    { label: 'All Products', to: '/products' },
]

const CountIcon = ({ count, children }) => (
    <Box position='relative'>
        {children}
        {count > 0 && (
            <Badge position='absolute' top='-4px' right='-4px' bg='#ff7a59' color='white'
                borderRadius='full' minW='18px' textAlign='center' fontSize='11px'>
                {count}
            </Badge>
        )}
    </Box>
)

export const Navbar = () => {
    const { cartCount, wishlist } = useShop();
    const { auth } = useAuth();
    const menu = useDisclosure();
    const search = useDisclosure();

    return (
        <Box position='sticky' top='0' zIndex={100}>
            <Box bg='brand.700' textAlign='center' py='6px' px='10px'>
                <Text fontSize={{ base: "11px", md: "13px" }}>
                    Free delivery above ₹999 &nbsp;|&nbsp; Use code <b>WAVE10</b> for 10% off
                </Text>
            </Box>
            <Box bg='rgba(11,15,26,0.88)' backdropFilter='blur(12px)' borderBottom='1px solid'
                borderColor='ink.line'>
                <Wrap>
                    <Flex h={{ base: "58px", md: "68px" }} align='center' justify='space-between' gap='10px'>
                        <Flex align='center' gap='6px'>
                            <IconButton aria-label='menu' icon={<AiOutlineMenu size='20px' />}
                                variant='ghost' display={{ base: "inline-flex", lg: "none" }}
                                onClick={menu.onOpen} />
                            <Logo />
                        </Flex>

                        <Flex gap='28px' display={{ base: "none", lg: "flex" }}>
                            {links.map((item) => (
                                <NavLink key={item.to} to={item.to} end
                                    style={({ isActive }) => ({
                                        fontSize: '15px',
                                        fontWeight: 500,
                                        color: isActive ? '#9e84ff' : '#c4cbe0',
                                    })}>
                                    {item.label}
                                </NavLink>
                            ))}
                        </Flex>

                        <Flex align='center' gap={{ base: "0px", md: "6px" }}>
                            <IconButton aria-label='search' variant='ghost' icon={<AiOutlineSearch size='22px' />}
                                onClick={search.onOpen} />
                            <Box display={{ base: "none", sm: "block" }}>
                                <IconButton as={Link} to='/wishlist' aria-label='wishlist' variant='ghost'
                                    icon={<CountIcon count={wishlist.length}><AiOutlineHeart size='22px' /></CountIcon>} />
                            </Box>
                            <IconButton as={Link} to='/cart' aria-label='cart' variant='ghost'
                                icon={<CountIcon count={cartCount}><AiOutlineShoppingCart size='22px' /></CountIcon>} />
                            <ProfileMenu />
                        </Flex>
                    </Flex>
                </Wrap>
            </Box>

            <SearchModal isOpen={search.isOpen} onClose={search.onClose} />

            <Drawer isOpen={menu.isOpen} onClose={menu.onClose} placement='left'>
                <DrawerOverlay />
                <DrawerContent maxW='290px'>
                    <DrawerCloseButton />
                    <DrawerHeader>
                        <Logo />
                    </DrawerHeader>
                    <DrawerBody>
                        <Stack spacing={1} mt='10px'>
                            {links.map((item) => (
                                <Text key={item.to} as={Link} to={item.to} onClick={menu.onClose}
                                    py='12px' borderBottom='1px solid' borderColor='ink.line' fontWeight={500}>
                                    {item.label}
                                </Text>
                            ))}
                            <Text as={Link} to='/wishlist' onClick={menu.onClose} py='12px'
                                borderBottom='1px solid' borderColor='ink.line' fontWeight={500}>
                                Wishlist ({wishlist.length})
                            </Text>
                            <Text as={Link} to='/orders' onClick={menu.onClose} py='12px'
                                borderBottom='1px solid' borderColor='ink.line' fontWeight={500}>
                                My Orders
                            </Text>
                            <Text as={Link} to={auth.isAuth ? '/account' : '/login'} onClick={menu.onClose}
                                py='12px' fontWeight={500} color='brand.300'>
                                {auth.isAuth ? `Hi, ${auth.user.fName}` : 'Login / Signup'}
                            </Text>
                        </Stack>
                    </DrawerBody>
                </DrawerContent>
            </Drawer>
        </Box>
    )
}
