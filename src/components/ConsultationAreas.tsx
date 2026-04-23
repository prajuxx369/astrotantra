import { motion } from 'framer-motion';
import { Heart, Briefcase, Plus, TrendingUp, Home, Globe } from 'lucide-react';

const areas = [
    { icon: Heart, label: "Marriage & Relationships", desc: "Timing, compatibility, and karmic connections." },
    { icon: Briefcase, label: "Career & Business", desc: "Vocational aptitude, transitions, and wealth timing." },
    { icon: Plus, label: "Health & Vitality", desc: "Medical astrology patterns and preventative periods." },
    { icon: TrendingUp, label: "Wealth & Finance", desc: "Investment potential and financial blockages." },
    { icon: Home, label: "Property & Relocation", desc: "Astrocartography and auspicious living environments." },
    { icon: Globe, label: "Spiritual Path", desc: "Soul purpose, karmic lessons, and spiritual evolution." },
];

export default function ConsultationAreas() {
    return (
        <section className="py-24 px-6 relative max-w-7xl mx-auto min-h-screen flex flex-col justify-center">
            <div className="flex flex-col md:flex-row justify-between items-end mb-16">
                <div>
                    <h2 className="text-sm font-bold tracking-[0.4em] uppercase text-primary/80 mb-4 block">Guidance</h2>
                    <h3 className="text-4xl md:text-5xl font-serif font-bold text-white">Consultation Areas</h3>
                </div>
                <p className="max-w-md text-zinc-400 text-right mt-6 md:mt-0">
                    Find clarity and actionable wisdom across every facet of human experience.
                </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {areas.map((area, idx) => (
                    <motion.div
                        key={idx}
                        initial={{ opacity: 0, scale: 0.95 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        viewport={{ once: true, margin: "-50px" }}
                        transition={{ duration: 0.5, delay: idx * 0.1 }}
                        className="relative p-8 rounded-xl bg-card/40 backdrop-blur-sm border border-white/5 hover:border-accent/40 transition-colors overflow-hidden group"
                    >
                        <area.icon className="w-8 h-8 text-primary mb-6 relative z-10 opacity-80 group-hover:opacity-100 group-hover:scale-110 transition-all duration-300" />
                        <h4 className="text-xl font-bold font-serif mb-3 text-white relative z-10">{area.label}</h4>
                        <p className="text-zinc-400 relative z-10">{area.desc}</p>
                        <div className="absolute top-0 right-0 -mt-10 -mr-10 w-32 h-32 bg-gradient-to-bl from-accent/20 to-transparent rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />
                    </motion.div>
                ))}
            </div>
        </section>
    );
}
