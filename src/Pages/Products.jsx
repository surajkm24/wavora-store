import {
    Box, Button, Drawer, DrawerBody, DrawerCloseButton, DrawerContent, DrawerHeader, DrawerOverlay,
    Flex, Grid, Heading, Select, Text, useDisclosure
} from "@chakra-ui/react"
import { useEffect, useMemo, useState } from "react"
import { Link, useParams, useSearchParams } from "react-router-dom"
import { BsFilter } from "react-icons/bs"
import { FilterPanel, MAX_PRICE } from "../Components/Products/FilterPanel"
import { ProductCard } from "../Components/ProductCard"
import { Wrap } from "../Components/Wrap"
import { categories, products } from "../data/products.data"
import { discountPercent } from "../utils/helpers"

const emptyFilters = { brands: [], types: [], connections: [], maxPrice: MAX_PRICE, topRated: false }

export const Products = () => {
    const { category } = useParams();
    const [searchParams] = useSearchParams();
    const query = searchParams.get('q') || ""
    const brandParam = searchParams.get('brand')
    const [filters, setFilters] = useState({ ...emptyFilters, brands: brandParam ? [brandParam] : [] })
    const [sort, setSort] = useState('featured')
    const drawer = useDisclosure();

    const currentCategory = categories.find((item) => item.slug === category)

    // start fresh when the user goes to another category or search
    useEffect(() => {
        setFilters({ ...emptyFilters, brands: brandParam ? [brandParam] : [] })
        setSort('featured')
    }, [category, query, brandParam])

    const list = useMemo(() => {
        let result = products.filter((item) => {
            if (currentCategory && item.category !== currentCategory.name) return false
            if (query && !`${item.title} ${item.brand} ${item.category} ${item.info}`.toLowerCase().includes(query.toLowerCase())) return false
            if (filters.brands.length && !filters.brands.includes(item.brand)) return false
            if (filters.types.length && !filters.types.includes(item.type)) return false
            if (filters.connections.length && !filters.connections.includes(item.connectivity)) return false
            if (item.finalPrice > filters.maxPrice) return false
            if (filters.topRated && item.rating < 4) return false
            return true
        })

        if (sort === 'low') result = [...result].sort((a, b) => a.finalPrice - b.finalPrice)
        else if (sort === 'high') result = [...result].sort((a, b) => b.finalPrice - a.finalPrice)
        else if (sort === 'rating') result = [...result].sort((a, b) => b.rating - a.rating)
        else if (sort === 'discount') result = [...result].sort((a, b) => discountPercent(b) - discountPercent(a))
        return result
    }, [currentCategory, query, filters, sort])

    const clearFilters = () => setFilters({ ...emptyFilters })

    if (category && !currentCategory) {
        return (
            <Wrap py='80px' textAlign='center'>
                <Heading fontSize='28px'>Category not found</Heading>
                <Button as={Link} to='/products' mt='20px'>See all products</Button>
            </Wrap>
        )
    }

    const title = query ? `Results for "${query}"` : currentCategory ? currentCategory.name : 'All Products'

    return (
        <Wrap py={{ base: "20px", md: "36px" }}>
            <Text fontSize='13px' color='ink.muted'>
                <Link to='/'>Home</Link> / <Link to='/products'>Products</Link>
                {currentCategory && ` / ${currentCategory.name}`}
            </Text>
            <Heading mt='8px' fontSize={{ base: "26px", md: "36px" }}>{title}</Heading>

            <Flex mt='16px' gap='8px' overflowX='auto' pb='4px'>
                <Button as={Link} to='/products' size='sm' flexShrink={0} variant={!category ? 'solid' : 'outline'}
                    borderColor='ink.line' borderRadius='full'>
                    All
                </Button>
                {categories.map((item) => (
                    <Button key={item.slug} as={Link} to={`/products/${item.slug}`} size='sm' flexShrink={0}
                        variant={category === item.slug ? 'solid' : 'outline'} borderColor='ink.line' borderRadius='full'>
                        {item.name}
                    </Button>
                ))}
            </Flex>

            <Flex mt='24px' gap='32px' align='flex-start'>
                <Box w='260px' flexShrink={0} display={{ base: "none", lg: "block" }} position='sticky' top='100px'
                    bg='ink.card' border='1px solid' borderColor='ink.line' borderRadius='16px' p='20px'>
                    <FilterPanel filters={filters} setFilters={setFilters} onClear={clearFilters} />
                </Box>

                <Box flex='1' minW='0'>
                    <Flex justify='space-between' align='center' gap='10px' mb='16px'>
                        <Text color='ink.muted' fontSize='14px'>{list.length} products</Text>
                        <Flex gap='10px'>
                            <Button leftIcon={<BsFilter size='20px' />} variant='outline' borderColor='ink.line' size='sm'
                                display={{ base: "inline-flex", lg: "none" }} onClick={drawer.onOpen}>
                                Filters
                            </Button>
                            <Select size='sm' w='190px' borderRadius='10px' value={sort} onChange={(e) => setSort(e.target.value)}>
                                <option value='featured'>Sort: Featured</option>
                                <option value='low'>Price: Low to High</option>
                                <option value='high'>Price: High to Low</option>
                                <option value='rating'>Top Rated</option>
                                <option value='discount'>Biggest Discount</option>
                            </Select>
                        </Flex>
                    </Flex>

                    {list.length === 0 ? (
                        <Box textAlign='center' py='80px' bg='ink.card' borderRadius='16px' border='1px solid' borderColor='ink.line'>
                            <Text fontSize='40px'>🎧</Text>
                            <Heading fontSize='22px' mt='8px'>No products match</Heading>
                            <Text color='ink.muted' mt='6px'>Try removing a few filters.</Text>
                            <Button mt='18px' onClick={clearFilters}>Clear filters</Button>
                        </Box>
                    ) : (
                        <Grid templateColumns={{ base: "1fr 1fr", md: "repeat(3, 1fr)" }} gap={{ base: "12px", md: "20px" }}>
                            {list.map((item) => (
                                <ProductCard key={item.id} product={item} />
                            ))}
                        </Grid>
                    )}
                </Box>
            </Flex>

            <Drawer isOpen={drawer.isOpen} onClose={drawer.onClose} placement='left'>
                <DrawerOverlay />
                <DrawerContent maxW='320px'>
                    <DrawerCloseButton />
                    <DrawerHeader />
                    <DrawerBody>
                        <FilterPanel filters={filters} setFilters={setFilters} onClear={clearFilters} />
                        <Button w='100%' my='16px' onClick={drawer.onClose}>Show {list.length} products</Button>
                    </DrawerBody>
                </DrawerContent>
            </Drawer>
        </Wrap>
    )
}
