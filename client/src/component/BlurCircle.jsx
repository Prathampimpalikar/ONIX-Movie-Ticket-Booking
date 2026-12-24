const BlurCircle = ({ top = "auto", right = "auto", left = "auto", bottom = "auto" }) => {
    return (
        <div
            className="absolute -z-10 h-56 w-56 aspect-square rounded-full bg-primary/10 dark:bg-primary/25 blur-3xl pointer-events-none"
            style={{ top, right, left, bottom }}
        />
    )
}

export default BlurCircle
