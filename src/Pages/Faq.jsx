import { Accordion, AccordionButton, AccordionIcon, AccordionItem, AccordionPanel, Box, Button, Heading, Text } from "@chakra-ui/react"
import { Link } from "react-router-dom"
import { Wrap } from "../Components/Wrap"
import { faqs } from "../data/pages.data"

export const Faq = () => {
    return (
        <Wrap py={{ base: "28px", md: "56px" }}>
            <Box maxW='760px' mx='auto'>
                <Heading fontSize={{ base: "30px", md: "44px" }}>FAQs</Heading>
                <Text color='ink.muted' mt='8px'>Quick answers to the things people ask us the most.</Text>
                <Accordion allowToggle mt='28px'>
                    {faqs.map((item) => (
                        <AccordionItem key={item.q} border='1px solid' borderColor='ink.line' borderRadius='12px' mb='10px'
                            bg='ink.card' overflow='hidden'>
                            <AccordionButton py='16px' _hover={{ bg: 'whiteAlpha.50' }}>
                                <Box flex='1' textAlign='left' fontWeight={600}>{item.q}</Box>
                                <AccordionIcon />
                            </AccordionButton>
                            <AccordionPanel pb='16px' color='#c4cbe0'>{item.a}</AccordionPanel>
                        </AccordionItem>
                    ))}
                </Accordion>
                <Box mt='32px' textAlign='center'>
                    <Text color='ink.muted'>Still need help?</Text>
                    <Button as={Link} to='/contact' mt='10px'>Contact us</Button>
                </Box>
            </Box>
        </Wrap>
    )
}
