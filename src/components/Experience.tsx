import { motion, useScroll, useTransform } from 'framer-motion';
import { useRef } from 'react';

export default function Experience() {
    const ref = useRef(null);
    const { scrollYProgress } = useScroll({
        target: ref,
        offset: ["start end", "end start"]
    });

    const scale = useTransform(scrollYProgress, [0, 0.5, 1], [0.8, 1, 0.8]);
    const opacity = useTransform(scrollYProgress, [0, 0.3, 0.7, 1], [0, 1, 1, 0]);

    return (
        <section ref={ref} className="relative py-32 px-6 overflow-hidden min-h-screen flex items-center">
            {/* 3D ultra masking container via css and framer motion */}
            <motion.div
                style={{ scale, opacity }}
                className="glass-panel max-w-7xl mx-auto rounded-3xl w-full flex flex-col md:flex-row items-center justify-between p-8 md:p-24 relative z-10 before:absolute before:inset-0 before:bg-gradient-to-br before:from-primary/10 before:to-transparent before:rounded-3xl pointer-events-none"
            >
                <div className="flex-1 mb-16 md:mb-0 relative pointer-events-auto w-full">
                    <div className="absolute -left-4 md:-left-10 -top-8 md:-top-10 text-6xl md:text-[10rem] font-serif font-bold text-white/5 select-none uppercase z-0">Experience</div>
                    <h2 className="text-3xl md:text-5xl font-bold font-serif mb-6 relative z-10 text-white">Guiding Souls for over<br /><span className="text-gradient font-bold">3+ Years</span></h2>
                    <p className="text-base md:text-lg text-zinc-400 mb-8 max-w-lg leading-relaxed shadow-sm">
                        What started as a mystic inheritance became a professional journey of navigating cosmic waters.
                        Through extensive research and hundreds of successful readings, we offer professional astrology practice tailored for accurate interpretation.
                    </p>
                    <ul className="space-y-4 text-zinc-300 font-medium">
                        <li className="flex items-center gap-4 border-b border-white/10 pb-4">
                            <span className="w-8 h-8 rounded-full bg-primary/20 text-primary flex items-center justify-center font-bold text-xs">01</span>
                            <span>500+ Detailed Chart Interpretations</span>
                        </li>
                        <li className="flex items-center gap-4 border-b border-white/10 pb-4">
                            <span className="w-8 h-8 rounded-full bg-primary/20 text-primary flex items-center justify-center font-bold text-xs">02</span>
                            <span>Certified in Classical Vedic Astrology</span>
                        </li>
                        <li className="flex items-center gap-4 border-b border-white/10 pb-4">
                            <span className="w-8 h-8 rounded-full bg-primary/20 text-primary flex items-center justify-center font-bold text-xs">03</span>
                            <span>Trusted by clients internationally</span>
                        </li>
                    </ul>
                </div>

                <div className="flex-1 w-full flex justify-center items-center relative">
                    <div className="w-64 h-64 md:w-96 md:h-96 rounded-full border-2 border-primary border-dashed animate-spin-slow absolute opacity-30" />
                    <div className="w-72 h-72 md:w-[28rem] md:h-[28rem] rounded-full border border-accent/40 absolute animation-delay-500 animate-[spin_40s_linear_infinite]" />

                    <div className="relative text-center flex flex-col items-center justify-center z-10 bg-background/90 w-48 h-48 md:w-64 md:h-64 rounded-full border border-white/10 shadow-[0_0_50px_rgba(212,175,55,0.15)] glass-panel backdrop-blur-xl pointer-events-auto hover:scale-105 transition-transform duration-500">
                        <span className="text-5xl md:text-7xl font-bold font-serif text-white block mb-2 text-gradient">3+</span>
                        <span className="text-sm uppercase tracking-widest text-zinc-400 font-bold">Years<br />Practice</span>
                    </div>
                </div>
            </motion.div>
        </section>
    );
}
