import { Flex, Text } from "@chakra-ui/react"
import { BsStarFill, BsStarHalf, BsStar } from "react-icons/bs"

export const StarRating = ({ rating, reviews, size = '13px' }) => {
    const stars = []
    for (let i = 1; i <= 5; i++) {
        if (rating >= i) stars.push(<BsStarFill key={i} />)
        else if (rating >= i - 0.5) stars.push(<BsStarHalf key={i} />)
        else stars.push(<BsStar key={i} />)
    }
    return (
        <Flex align='center' gap='6px'>
            <Flex color='#fbbf24' fontSize={size} gap='2px'>
                {stars}
            </Flex>
            <Text fontSize='12px' color='ink.muted'>
                {rating}{reviews ? ` (${reviews.toLocaleString('en-IN')})` : ""}
            </Text>
        </Flex>
    )
}
