import { motion, useScroll, useTransform } from 'framer-motion';
import { useRef } from 'react';
import { Link } from 'react-router-dom';

export default function Hero() {
    const container = useRef<HTMLDivElement>(null);
    const { scrollYProgress } = useScroll({
        target: container,
        offset: ['start start', 'end start']
    });

    const y = useTransform(scrollYProgress, [0, 1], ['0%', '50%']);
    const opacity = useTransform(scrollYProgress, [0, 1], [1, 0]);

    return (
        <section ref={container} className="relative min-h-screen flex items-center justify-center pt-20 px-6">
            <motion.div
                style={{ y, opacity }}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 1.5, ease: 'easeOut' }}
                className="max-w-5xl mx-auto text-center z-10"
            >
                {/* Zodiac wheel background hint */}
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[300px] h-[300px] md:w-[600px] md:h-[600px] bg-[url('https://images.unsplash.com/photo-1532074534361-bb09a38cf917?auto=format&fit=crop&q=80')] bg-contain bg-center bg-no-repeat opacity-10 mix-blend-screen animate-spin-slow pointer-events-none rounded-full" />

                <h1 className="text-4xl sm:text-5xl md:text-7xl lg:text-8xl font-bold tracking-tight mb-8">
                    Ancient <span className="text-gradient">Astrology</span><br />
                    Interpreted for the<br />
                    <span className="italic font-light">Modern World</span>
                </h1>

                <p className="text-base md:text-xl text-zinc-400 mb-12 max-w-2xl mx-auto font-light leading-relaxed px-4 md:px-0">
                    Unlock the secrets of the cosmos and map your soul's journey with deep, perceptive celestial guidance. Realize clarity, purpose, and alignment.
                </p>

                <div className="flex flex-col sm:flex-row gap-4 sm:gap-6 justify-center items-center px-6">
                    <Link to="/booking" className="w-full sm:w-auto px-8 py-4 bg-primary text-black font-bold uppercase tracking-wider text-sm hover:bg-white transition-colors duration-300 rounded shadow-[0_0_20px_rgba(212,175,55,0.4)] text-center">
                        Book Consultation
                    </Link>
                    <Link to="/contact" className="w-full sm:w-auto px-8 py-4 bg-transparent border border-white/20 text-white font-medium uppercase tracking-wider text-sm hover:border-primary hover:text-primary transition-colors duration-300 rounded text-center">
                        Schedule a Call
                    </Link>
                </div>
            </motion.div>

            {/* Hero Scroll Indicator */}
            <motion.div
                className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
                animate={{ y: [0, 10, 0] }}
                transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
            >
                <div className="w-[1px] h-16 bg-gradient-to-b from-primary to-transparent" />
                <span className="text-xs uppercase tracking-[0.3em] font-medium text-primary/70">Discover</span>
            </motion.div>
        </section>
    );
}
