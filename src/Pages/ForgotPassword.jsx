import { Button, Flex, Input, Text, VStack, useToast } from "@chakra-ui/react"
import { useState } from "react"
import { Link, Navigate, useNavigate } from "react-router-dom"
import { AuthCard } from "../Components/AuthCard"
import { PasswordInput } from "../Components/PasswordInput"
import { useAuth } from "../Context/AuthContext"
import { changePassword, verifyEmail } from "../controllers/auth.controllers"

export const ForgotPassword = () => {
    const [{ email, password }, setData] = useState({ email: "", password: "" })
    const [emailVerified, setEmailVerified] = useState(false)
    const { auth } = useAuth();
    const toast = useToast();
    const navigate = useNavigate();

    if (auth.isAuth) {
        return <Navigate to='/' />
    }

    const handleEmail = (e) => {
        e.preventDefault();
        if (verifyEmail(email, toast)) setEmailVerified(true)
    }

    const handlePassword = (e) => {
        e.preventDefault();
        if (changePassword(email, password, toast)) navigate('/login')
    }

    return (
        <AuthCard title='Recover password'
            subtitle={emailVerified ? "Choose a new password for your account." : "Enter the email you signed up with."}>
            {emailVerified ? (
                <form onSubmit={handlePassword}>
                    <VStack spacing={4}>
                        <PasswordInput placeholder='New password (min 8 characters)' value={password}
                            onChange={(e) => setData(prev => ({ ...prev, password: e.target.value.trim() }))} />
                        <Button w='100%' size='lg' type='submit'>Update password</Button>
                    </VStack>
                </form>
            ) : (
                <form onSubmit={handleEmail}>
                    <VStack spacing={4}>
                        <Input placeholder='Email address' type='email' value={email} required
                            onChange={(e) => setData(prev => ({ ...prev, email: e.target.value.trim() }))} />
                        <Button w='100%' size='lg' type='submit'>Continue</Button>
                    </VStack>
                </form>
            )}
            <Flex justify='center' mt='20px' gap='6px' fontSize='14px'>
                <Text color='ink.muted'>Remembered it?</Text>
                <Text as={Link} to='/login' color='brand.300' fontWeight={600}>Back to login</Text>
            </Flex>
        </AuthCard>
    )
}
