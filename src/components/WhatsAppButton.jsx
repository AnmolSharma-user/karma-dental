import { MessageCircle } from 'lucide-react'
import { motion } from 'framer-motion'

export default function WhatsAppButton() {
    return (
        <motion.a
            href="https://wa.me/918927315635?text=Hi%2C%20I%20would%20like%20to%20book%20an%20appointment%20at%20Karma%20Dental%20Care."
            target="_blank"
            rel="noopener noreferrer"
            className="fixed bottom-6 right-6 z-50 w-14 h-14 bg-green-500 hover:bg-green-600 text-white rounded-full flex items-center justify-center shadow-lg shadow-green-500/30 transition-colors duration-300"
            aria-label="Chat on WhatsApp"
            initial={{ scale: 0 }}
            animate={{
                scale: 1,
                y: [0, -10, 0]
            }}
            transition={{
                scale: { delay: 1, type: 'spring', stiffness: 200 },
                y: { duration: 2.5, repeat: Infinity, ease: 'easeInOut' }
            }}
            whileHover={{ scale: 1.1, rotate: 5 }}
            whileTap={{ scale: 0.9 }}
        >
            <MessageCircle size={26} />
        </motion.a>
    )
}
