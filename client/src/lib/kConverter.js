export const kConverter = (num) => {
    const n = Number(num || 0)
    if (n >= 1000) {
        return (n / 1000).toFixed(1) + 'k'
    }
    return String(n)
}
