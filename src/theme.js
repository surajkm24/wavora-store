import { extendTheme } from '@chakra-ui/react'

const brand = {
    50: '#f0ecff',
    100: '#d9d0ff',
    200: '#bcaaff',
    300: '#9e84ff',
    400: '#8a6bff',
    500: '#7c5cff',
    600: '#6444e6',
    700: '#4d33b8',
    800: '#37258a',
    900: '#22165c',
}

const fieldStyle = {
    bg: '#121829',
    border: '1px solid',
    borderColor: '#232c47',
    _hover: { bg: '#161d33' },
    _focus: { bg: '#161d33', borderColor: 'brand.400' },
}

export const theme = extendTheme({
    config: {
        initialColorMode: 'dark',
        useSystemColorMode: false,
    },
    colors: {
        brand,
        ink: {
            bg: '#0b0f1a',
            card: '#121829',
            line: '#232c47',
            muted: '#8d97b5',
        },
    },
    fonts: {
        heading: `'Poppins', sans-serif`,
        body: `'Inter', sans-serif`,
    },
    styles: {
        global: {
            body: {
                bg: 'ink.bg',
                color: '#e8ecf8',
            },
            '::-webkit-scrollbar': { width: '10px' },
            '::-webkit-scrollbar-track': { background: '#0b0f1a' },
            '::-webkit-scrollbar-thumb': { background: '#232c47', borderRadius: '10px' },
        },
    },
    components: {
        Button: {
            baseStyle: { borderRadius: '10px', fontWeight: 600 },
            defaultProps: { colorScheme: 'brand' },
        },
        Input: {
            variants: { filled: { field: fieldStyle } },
            defaultProps: { variant: 'filled' },
        },
        Select: {
            variants: { filled: { field: fieldStyle } },
            defaultProps: { variant: 'filled' },
        },
        Textarea: {
            variants: { filled: fieldStyle },
            defaultProps: { variant: 'filled' },
        },
        Menu: {
            baseStyle: {
                list: { bg: '#121829', borderColor: '#232c47' },
                item: { bg: 'transparent', _hover: { bg: 'whiteAlpha.100' } },
            },
        },
        Modal: {
            baseStyle: { dialog: { bg: '#121829' } },
        },
        Drawer: {
            baseStyle: { dialog: { bg: '#0f1424' } },
        },
    },
})
