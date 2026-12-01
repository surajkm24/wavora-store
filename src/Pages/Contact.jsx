import { Box, Button, Flex, FormControl, FormErrorMessage, FormLabel, Grid, Heading, Input, Text, Textarea, useToast } from "@chakra-ui/react"
import { useState } from "react"
import { BsClock, BsEnvelope, BsGeoAlt } from "react-icons/bs"
import { Wrap } from "../Components/Wrap"
import { isValidEmail, notify } from "../utils/helpers"

const info = [
    { icon: <BsEnvelope />, title: 'Email', text: 'hello@wavora.example' },
    { icon: <BsClock />, title: 'Support hours', text: 'Mon to Sat, 10am to 7pm' },
    { icon: <BsGeoAlt />, title: 'Office', text: 'Bengaluru, India (demo address)' },
]

export const Contact = () => {
    const [form, setForm] = useState({ name: "", email: "", message: "" })
    const [errors, setErrors] = useState({})
    const toast = useToast();

    const handleSubmit = (e) => {
        e.preventDefault();
        const found = {}
        if (!form.name.trim()) found.name = "Please enter your name"
        if (!isValidEmail(form.email)) found.email = "Enter a valid email"
        if (form.message.trim().length < 10) found.message = "Message should be at least 10 characters"
        setErrors(found)
        if (Object.keys(found).length) return;
        notify(toast, "Message sent!", "success", "We will get back to you within 2 working days.")
        setForm({ name: "", email: "", message: "" })
    }

    return (
        <Wrap py={{ base: "28px", md: "56px" }}>
            <Heading fontSize={{ base: "30px", md: "44px" }}>Contact us</Heading>
            <Text color='ink.muted' mt='8px'>Questions about an order or a product? Drop us a line.</Text>

            <Grid mt='32px' templateColumns={{ base: "1fr", md: "1fr 1.4fr" }} gap={{ base: "24px", md: "40px" }} alignItems='start'>
                <Flex direction='column' gap='14px'>
                    {info.map((item) => (
                        <Flex key={item.title} gap='14px' align='center' bg='ink.card' border='1px solid' borderColor='ink.line'
                            borderRadius='14px' p='16px'>
                            <Box fontSize='22px' color='brand.300'>{item.icon}</Box>
                            <Box>
                                <Text fontWeight={600}>{item.title}</Text>
                                <Text fontSize='14px' color='ink.muted'>{item.text}</Text>
                            </Box>
                        </Flex>
                    ))}
                </Flex>

                <Box bg='ink.card' border='1px solid' borderColor='ink.line' borderRadius='16px' p={{ base: "18px", md: "28px" }}>
                    <form onSubmit={handleSubmit} noValidate>
                        <Flex direction='column' gap='16px'>
                            <FormControl isInvalid={errors.name}>
                                <FormLabel fontSize='14px'>Name</FormLabel>
                                <Input value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} />
                                <FormErrorMessage>{errors.name}</FormErrorMessage>
                            </FormControl>
                            <FormControl isInvalid={errors.email}>
                                <FormLabel fontSize='14px'>Email</FormLabel>
                                <Input type='email' value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} />
                                <FormErrorMessage>{errors.email}</FormErrorMessage>
                            </FormControl>
                            <FormControl isInvalid={errors.message}>
                                <FormLabel fontSize='14px'>Message</FormLabel>
                                <Textarea rows={5} value={form.message} onChange={(e) => setForm({ ...form, message: e.target.value })} />
                                <FormErrorMessage>{errors.message}</FormErrorMessage>
                            </FormControl>
                            <Button type='submit' size='lg'>Send message</Button>
                        </Flex>
                    </form>
                </Box>
            </Grid>
        </Wrap>
    )
}
