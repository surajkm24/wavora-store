export const isValidEmail = (email) => /^\S+@\S+\.\S+$/.test(email)

export const formatPrice = (amount) => '₹' + Number(amount).toLocaleString('en-IN')

export const discountPercent = (product) => {
    return Math.round(((product.originalPrice - product.finalPrice) / product.originalPrice) * 100)
}

export const readStorage = (key, fallback) => {
    try {
        const value = JSON.parse(localStorage.getItem(key))
        return value === null || value === undefined ? fallback : value
    } catch (err) {
        return fallback
    }
}

export const writeStorage = (key, value) => {
    try {
        localStorage.setItem(key, JSON.stringify(value))
    } catch (err) {
        console.log('could not save', key)
    }
}

// small wrapper so we dont repeat the same toast options everywhere
export const notify = (toast, title, status = 'info', description) => {
    toast({
        title,
        description,
        status,
        duration: 2000,
        isClosable: true,
        position: 'top',
    })
}
