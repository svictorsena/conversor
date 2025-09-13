export function convertCurrency(amount: string, rate: number) {
    return (parseFloat(amount) * rate).toFixed(2)
}