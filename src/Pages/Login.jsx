import { Button, Flex, Input, Text, VStack, useToast } from "@chakra-ui/react"
import { useState } from "react";
import { Link, Navigate, useLocation } from "react-router-dom";
import { AuthCard } from "../Components/AuthCard";
import { PasswordInput } from "../Components/PasswordInput";
import { handleLoginValidation, loginUser } from "../controllers/auth.controllers";
import { useAuth } from "../Context/AuthContext";

export const Login = () => {
    const [{ email, password }, setFormData] = useState({ email: "", password: "" })
    const toast = useToast();
    const { auth, setAuth } = useAuth();
    const location = useLocation();
    const from = location.state?.from || '/'

    const handleSubmit = (e) => {
        e.preventDefault();
        let temp = handleLoginValidation(email, password, toast);
        if (temp) {
            loginUser(email, password, toast, setAuth)
        }
    }

    if (auth.isAuth) {
        return <Navigate to={from} replace />
    }

    return (
        <AuthCard title='Welcome back' subtitle='Login to see your orders and wishlist.'>
            <form onSubmit={handleSubmit}>
                <VStack spacing={4}>
                    <Input placeholder='Email address' value={email} type='email'
                        onChange={(e) => setFormData(prev => ({ ...prev, email: e.target.value.trim() }))} />
                    <PasswordInput value={password}
                        onChange={(e) => setFormData(prev => ({ ...prev, password: e.target.value.trim() }))} />
                </VStack>
                <Flex justify='flex-end' mt='10px'>
                    <Text as={Link} to='/change-password' fontSize='13px' color='brand.300'>
                        Forgot password?
                    </Text>
                </Flex>
                <Button w='100%' size='lg' mt='20px' type='submit'>Login</Button>
            </form>
            <Flex justify='center' mt='20px' gap='6px' fontSize='14px'>
                <Text color='ink.muted'>New here?</Text>
                <Text as={Link} to='/signup' state={location.state} color='brand.300' fontWeight={600}>
                    Create an account
                </Text>
            </Flex>
        </AuthCard>
    )
}
