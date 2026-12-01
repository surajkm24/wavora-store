import { Box } from "@chakra-ui/react"
import { Brands } from "../Components/Home/Brands"
import { Categories } from "../Components/Home/Categories"
import { DealBanner } from "../Components/Home/DealBanner"
import { Features } from "../Components/Home/Features"
import { Hero } from "../Components/Home/Hero"
import { ProductRow } from "../Components/Home/ProductRow"
import { Testimonials } from "../Components/Home/Testimonials"
import { products } from "../data/products.data"

const bestSellers = products.filter((item) => item.tag === 'bestseller').slice(0, 4)
const newArrivals = products.filter((item) => item.tag === 'new').slice(0, 4)

export const Home = () => {
    return (
        <Box>
            <Hero />
            <Features />
            <Categories />
            <ProductRow title='Best Sellers' subtitle='What everyone is buying right now' products={bestSellers}
                link='/products' />
            <DealBanner />
            <ProductRow title='New Arrivals' subtitle='Fresh drops, just landed' products={newArrivals}
                link='/products' />
            <Brands />
            <Testimonials />
        </Box>
    )
}
