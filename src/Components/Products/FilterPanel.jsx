import { Box, Button, Checkbox, Flex, Slider, SliderFilledTrack, SliderThumb, SliderTrack, Stack, Switch, Text } from "@chakra-ui/react"
import { brands } from "../../data/products.data"
import { formatPrice } from "../../utils/helpers"

export const MAX_PRICE = 20000

const types = ['Over Ear', 'On Ear', 'In Ear']
const connections = ['Wireless', 'Wired', 'Bluetooth & Wired']

const Group = ({ title, children }) => (
    <Box py='16px' borderBottom='1px solid' borderColor='ink.line'>
        <Text fontWeight={600} mb='10px' fontSize='15px'>{title}</Text>
        {children}
    </Box>
)

const CheckList = ({ options, selected, onToggle }) => (
    <Stack spacing='8px'>
        {options.map((item) => (
            <Checkbox key={item} isChecked={selected.includes(item)} onChange={() => onToggle(item)}>
                <Text fontSize='14px'>{item}</Text>
            </Checkbox>
        ))}
    </Stack>
)

export const FilterPanel = ({ filters, setFilters, onClear }) => {
    const toggle = (key, value) => {
        setFilters((prev) => {
            const list = prev[key].includes(value) ? prev[key].filter((ele) => ele !== value) : [...prev[key], value]
            return { ...prev, [key]: list }
        })
    }

    return (
        <Box>
            <Flex justify='space-between' align='center'>
                <Text fontWeight={700} fontSize='18px'>Filters</Text>
                <Button variant='link' size='sm' onClick={onClear}>Clear all</Button>
            </Flex>
            <Group title='Brand'>
                <CheckList options={brands} selected={filters.brands} onToggle={(v) => toggle('brands', v)} />
            </Group>
            <Group title='Type'>
                <CheckList options={types} selected={filters.types} onToggle={(v) => toggle('types', v)} />
            </Group>
            <Group title='Connectivity'>
                <CheckList options={connections} selected={filters.connections} onToggle={(v) => toggle('connections', v)} />
            </Group>
            <Group title='Max price'>
                <Text fontSize='14px' color='ink.muted' mb='10px'>Up to {formatPrice(filters.maxPrice)}</Text>
                <Slider min={500} max={MAX_PRICE} step={500} value={filters.maxPrice}
                    onChange={(v) => setFilters((prev) => ({ ...prev, maxPrice: v }))}>
                    <SliderTrack bg='ink.line'>
                        <SliderFilledTrack bg='brand.400' />
                    </SliderTrack>
                    <SliderThumb />
                </Slider>
            </Group>
            <Flex py='16px' justify='space-between' align='center'>
                <Text fontSize='14px'>4★ and above</Text>
                <Switch isChecked={filters.topRated} colorScheme='brand'
                    onChange={() => setFilters((prev) => ({ ...prev, topRated: !prev.topRated }))} />
            </Flex>
        </Box>
    )
}
