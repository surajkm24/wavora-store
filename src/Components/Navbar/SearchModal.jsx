import {
    Box, Flex, Image, Input, InputGroup, InputLeftElement, Modal, ModalBody, ModalContent,
    ModalOverlay, Text
} from "@chakra-ui/react"
import { useEffect, useState } from "react"
import { AiOutlineSearch } from "react-icons/ai"
import { Link, useNavigate } from "react-router-dom"
import { products } from "../../data/products.data"
import { formatPrice } from "../../utils/helpers"

export const SearchModal = ({ isOpen, onClose }) => {
    const [query, setQuery] = useState("")
    const navigate = useNavigate();

    useEffect(() => {
        if (!isOpen) setQuery("")
    }, [isOpen])

    const text = query.trim().toLowerCase()
    const results = text
        ? products.filter((item) => `${item.title} ${item.brand} ${item.category} ${item.info}`.toLowerCase().includes(text))
        : []

    const handleSubmit = (e) => {
        e.preventDefault();
        if (!text) return;
        navigate(`/products?q=${encodeURIComponent(query.trim())}`)
        onClose()
    }

    return (
        <Modal isOpen={isOpen} onClose={onClose} size='xl'>
            <ModalOverlay backdropFilter='blur(4px)' />
            <ModalContent mt={{ base: "70px", md: "90px" }} mx='12px' border='1px solid' borderColor='ink.line'>
                <ModalBody p='16px'>
                    <form onSubmit={handleSubmit}>
                        <InputGroup>
                            <InputLeftElement pointerEvents='none' color='ink.muted'>
                                <AiOutlineSearch size='20px' />
                            </InputLeftElement>
                            <Input placeholder='Search headphones, earbuds, brands...' value={query}
                                onChange={(e) => setQuery(e.target.value)} autoFocus />
                        </InputGroup>
                    </form>

                    {text && results.length === 0 && (
                        <Text textAlign='center' color='ink.muted' py='24px'>
                            Nothing found for "{query}"
                        </Text>
                    )}

                    <Box mt={results.length ? "12px" : 0} maxH='50vh' overflowY='auto'>
                        {results.slice(0, 6).map((item) => (
                            <Flex key={item.id} as={Link} to={`/product-details/${item.id}`} onClick={onClose}
                                align='center' gap='12px' p='8px' borderRadius='10px'
                                _hover={{ bg: 'whiteAlpha.100' }}>
                                <Image src={item.images[0]} w='56px' h='56px' objectFit='cover' borderRadius='8px' />
                                <Box flex='1' minW='0'>
                                    <Text fontWeight={600} noOfLines={1}>{item.title}</Text>
                                    <Text fontSize='13px' color='ink.muted'>{item.category}</Text>
                                </Box>
                                <Text fontWeight={600}>{formatPrice(item.finalPrice)}</Text>
                            </Flex>
                        ))}
                        {results.length > 6 && (
                            <Text as={Link} to={`/products?q=${encodeURIComponent(query.trim())}`} onClick={onClose}
                                display='block' textAlign='center' color='brand.300' pt='10px' fontSize='14px'>
                                See all {results.length} results
                            </Text>
                        )}
                    </Box>
                </ModalBody>
            </ModalContent>
        </Modal>
    )
}
