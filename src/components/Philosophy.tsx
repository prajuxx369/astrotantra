import { motion } from 'framer-motion';
import { useRef } from 'react';
import { useInView } from 'framer-motion';

export default function Philosophy() {
    const ref = useRef(null);
    const isInView = useInView(ref, { once: true, margin: "-100px" });

    const text = "As above, so below. Your existence is a microcosm of the boundless universe. We reveal the intricate patterns of the planets aligning at your birth to guide you towards an illuminated destiny.";

    const words = text.split(" ");

    return (
        <section className="py-16 px-6 md:py-24 md:px-20 max-w-6xl mx-auto flex items-center justify-center min-h-[50vh] md:min-h-[60vh]">
            <div className="flex flex-col gap-6 md:gap-12 text-center md:text-left items-center md:items-start">
                <h2 className="text-[10px] md:text-sm font-bold tracking-[0.3em] md:tracking-[0.4em] uppercase text-primary/80 block">Our Philosophy</h2>
                <h3 ref={ref} className="text-xl sm:text-2xl md:text-5xl lg:text-6xl font-light leading-snug text-white/90">
                    {words.map((word, index) => (
                        <span key={index} className="inline-block overflow-hidden mr-1.5 md:mr-3 mb-0.5 md:mb-2">
                            <motion.span
                                className="inline-block"
                                initial={{ y: "100%", rotateX: 45, opacity: 0 }}
                                animate={isInView ? { y: 0, rotateX: 0, opacity: 1 } : {}}
                                transition={{
                                    duration: 0.8,
                                    ease: [0.33, 1, 0.68, 1],
                                    delay: index * 0.05
                                }}
                            >
                                {word}
                            </motion.span>
                        </span>
                    ))}
                </h3>
                <div className="w-16 md:w-1/3 h-px bg-gradient-to-r from-primary to-transparent mt-2 md:mt-8" />
            </div>
        </section>
    );
}
