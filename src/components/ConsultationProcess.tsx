import { motion, useScroll } from 'framer-motion';
import { useRef } from 'react';

const steps = [
    { step: '01', title: 'Submit Details', desc: 'Provide your exact birth data and concerns in our secure form.' },
    { step: '02', title: 'Make Payment', desc: 'Secure booking through UK, US or India global payment gateways.' },
    { step: '03', title: 'Schedule', desc: 'Select a time on the calendar that seamlessly suits your local timezone.' },
    { step: '04', title: 'Receive Guidance', desc: 'Join the video call for detailed cosmic analysis and action plans.' }
];

export default function ConsultationProcess() {
    const container = useRef(null);
    const { scrollYProgress } = useScroll({ target: container, offset: ["start center", "end center"] });

    return (
        <section ref={container} className="py-32 px-6 max-w-7xl mx-auto relative min-h-screen flex items-center">
            <div className="w-full">
                <div className="text-center mb-32">
                    <h2 className="text-sm font-bold tracking-[0.4em] uppercase text-primary/80 mb-4 block">The Journey</h2>
                    <h3 className="text-4xl md:text-5xl font-serif font-bold text-white mb-6">Consultation Process</h3>
                </div>

                <div className="relative">
                    {/* Line connection */}
                    <div className="absolute top-10 left-0 w-full h-[1px] bg-white/10 hidden lg:block" />
                    <motion.div
                        className="absolute top-10 left-0 h-[2px] bg-gradient-to-r from-primary via-accent to-primary hidden lg:block"
                        style={{ scaleX: scrollYProgress, transformOrigin: 'left', width: '100%' }}
                    />
                    
                    {/* Vertical line for mobile */}
                    <div className="absolute left-1/2 top-0 w-[1px] h-full bg-white/10 lg:hidden -translate-x-1/2 z-0" />

                    <div className="grid grid-cols-1 lg:grid-cols-4 gap-12 lg:gap-6 relative z-10">
                        {steps.map((s, i) => (
                            <motion.div
                                key={i}
                                initial={{ opacity: 0, y: 30 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true, margin: "-100px" }}
                                transition={{ delay: i * 0.2 }}
                                className="relative z-10 flex flex-col items-center text-center group"
                            >
                                <div className="w-20 h-20 rounded-full border border-white/20 bg-background flex items-center justify-center mb-8 text-2xl font-serif font-bold text-primary group-hover:scale-110 group-hover:border-primary transition duration-500 shadow-[0_0_15px_rgba(0,0,0,0.5)] group-hover:shadow-[0_0_25px_rgba(212,175,55,0.3)]">
                                    {s.step}
                                </div>
                                <h4 className="text-xl font-bold font-serif mb-4 text-white">{s.title}</h4>
                                <p className="text-zinc-400 text-sm max-w-[200px]">{s.desc}</p>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
}
