import { IconButton, Menu, MenuButton, MenuDivider, MenuItem, MenuList, Text, useToast } from "@chakra-ui/react"
import { AiOutlineUser } from "react-icons/ai"
import { Link, useNavigate } from "react-router-dom"
import { useAuth } from "../../Context/AuthContext"
import { logout } from "../../controllers/auth.controllers"

export const ProfileMenu = () => {
    const { auth, setAuth } = useAuth();
    const toast = useToast();
    const navigate = useNavigate();

    const handleLogout = () => {
        logout(toast, setAuth)
        navigate('/')
    }

    return (
        <Menu placement='bottom-end'>
            <MenuButton as={IconButton} aria-label='account' variant='ghost'
                icon={<AiOutlineUser size='22px' />} />
            <MenuList minW='200px' zIndex={200}>
                <Text px='12px' py='6px' fontWeight={600}>
                    {auth.isAuth ? `Hello ${auth.user.fName}` : "Hi there!"}
                </Text>
                <MenuDivider />
                {auth.isAuth ? (
                    <>
                        <MenuItem as={Link} to='/account'>My Account</MenuItem>
                        <MenuItem as={Link} to='/orders'>My Orders</MenuItem>
                        <MenuItem as={Link} to='/wishlist'>Wishlist</MenuItem>
                        <MenuDivider />
                        <MenuItem onClick={handleLogout} color='#ff7a8a'>Logout</MenuItem>
                    </>
                ) : (
                    <>
                        <MenuItem as={Link} to='/login'>Login</MenuItem>
                        <MenuItem as={Link} to='/signup'>Create account</MenuItem>
                    </>
                )}
            </MenuList>
        </Menu>
    )
}
