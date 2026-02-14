export default function Button({ children, variant = 'primary', className = '', href, onClick, ...props }) {
    const base = 'inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-full font-semibold text-sm tracking-wide transition-all duration-300 cursor-pointer'

    const variants = {
        primary: 'bg-emerald-brand text-white hover:bg-emerald-dark hover:shadow-lg hover:shadow-emerald-brand/25 active:scale-[0.97]',
        outline: 'border-2 border-emerald-brand text-emerald-brand hover:bg-emerald-brand hover:text-white active:scale-[0.97]',
        gold: 'bg-gold text-white hover:bg-gold-light hover:shadow-lg hover:shadow-gold/25 active:scale-[0.97]',
        white: 'bg-white text-emerald-brand hover:bg-off-white hover:shadow-lg active:scale-[0.97]',
    }

    const classes = `${base} ${variants[variant] || variants.primary} ${className}`

    if (href) {
        return <a href={href} className={classes} {...props}>{children}</a>
    }

    return <button className={classes} onClick={onClick} {...props}>{children}</button>
}
