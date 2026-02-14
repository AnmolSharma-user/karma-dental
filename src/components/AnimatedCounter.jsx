import { useEffect, useRef, useState } from 'react'
import { useInView } from 'framer-motion'

export default function AnimatedCounter({ target, suffix = '', prefix = '', duration = 2000 }) {
    const [count, setCount] = useState(0)
    const ref = useRef(null)
    const isInView = useInView(ref, { once: true })
    const hasAnimated = useRef(false)

    useEffect(() => {
        if (!isInView || hasAnimated.current) return
        hasAnimated.current = true

        const startTime = performance.now()
        const isDecimal = target % 1 !== 0

        function animate(currentTime) {
            const elapsed = currentTime - startTime
            const progress = Math.min(elapsed / duration, 1)
            // Ease out cubic
            const eased = 1 - Math.pow(1 - progress, 3)
            const current = eased * target

            setCount(isDecimal ? parseFloat(current.toFixed(1)) : Math.floor(current))

            if (progress < 1) {
                requestAnimationFrame(animate)
            } else {
                setCount(target)
            }
        }

        requestAnimationFrame(animate)
    }, [isInView, target, duration])

    return (
        <span ref={ref}>
            {prefix}{count}{suffix}
        </span>
    )
}
