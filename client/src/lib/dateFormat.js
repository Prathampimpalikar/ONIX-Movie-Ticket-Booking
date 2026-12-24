export const dateFormat = (date) => {
    const parsed = new Date(date)
    if (Number.isNaN(parsed.getTime())) return String(date || '')
    return parsed.toLocaleString('en-US', {
        weekday: 'short',
        month: 'long',
        day: 'numeric',
        hour: 'numeric',
        minute: 'numeric',
    })
}
