import { Button, Flex, Grid, Input, Text, VStack, useToast } from "@chakra-ui/react"
import { useState } from "react";
import { Link, Navigate, useLocation } from "react-router-dom";
import { AuthCard } from "../Components/AuthCard";
import { PasswordInput } from "../Components/PasswordInput";
import { handleSignupValidation, signupUser } from "../controllers/auth.controllers";
import { useAuth } from "../Context/AuthContext";

export const Signup = () => {
    const [{ email, password, fName, lName }, setFormData] = useState({
        email: "", password: "",
        fName: "", lName: ""
    })
    const toast = useToast();
    const { auth, setAuth } = useAuth();
    const location = useLocation();
    const from = location.state?.from || '/'

    const handleChange = (key) => (e) => {
        setFormData(prev => ({ ...prev, [key]: e.target.value.trim() }))
    }

    const handleSubmit = (e) => {
        e.preventDefault();
        let temp = handleSignupValidation(fName, lName, email, password, toast);
        if (temp) {
            signupUser(fName, lName, email, password, toast, setAuth)
        }
    }

    if (auth.isAuth) {
        return <Navigate to={from} replace />
    }

    return (
        <AuthCard title='Create account' subtitle='Join Wavora and start shopping.'>
            <form onSubmit={handleSubmit}>
                <VStack spacing={4}>
                    <Grid templateColumns='1fr 1fr' gap='12px' w='100%'>
                        <Input placeholder='First name' value={fName} onChange={handleChange('fName')} />
                        <Input placeholder='Last name' value={lName} onChange={handleChange('lName')} />
                    </Grid>
                    <Input placeholder='Email address' type='email' value={email} onChange={handleChange('email')} />
                    <PasswordInput value={password} onChange={handleChange('password')}
                        placeholder='Password (min 8 characters)' />
                </VStack>
                <Button w='100%' size='lg' mt='24px' type='submit'>Create account</Button>
            </form>
            <Flex justify='center' mt='20px' gap='6px' fontSize='14px'>
                <Text color='ink.muted'>Already have an account?</Text>
                <Text as={Link} to='/login' state={location.state} color='brand.300' fontWeight={600}>Login</Text>
            </Flex>
        </AuthCard>
    )
}
