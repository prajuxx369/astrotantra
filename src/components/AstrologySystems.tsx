import { motion } from 'framer-motion';
import { Book, Compass, Layers } from 'lucide-react';

const systems = [
    {
        title: 'Vedic Astrology',
        desc: 'Jyotish, the science of light. A 5,000-year-old framework focusing on karmic patterns, planetary periods (Dashas), and spiritual evolution.',
        icon: <Book className="w-10 h-10 text-primary mb-6" />
    },
    {
        title: 'Nadi Astrology',
        desc: 'Ancient thumb-impression based readings or detailed planetary alignments that reveal profound specifics about your destiny and past lives.',
        icon: <Compass className="w-10 h-10 text-primary mb-6" />
    },
    {
        title: 'Integrated Interpretation',
        desc: 'A synthetic approach combining multiple systems for 360-degree clarity, validating predictions across different astrological lenses.',
        icon: <Layers className="w-10 h-10 text-primary mb-6" />
    }
];

export default function AstrologySystems() {
    return (
        <section className="py-24 px-6 max-w-7xl mx-auto relative z-10 w-full min-h-screen flex items-center">
            <div className="w-full">
                <div className="text-center mb-16">
                    <h2 className="text-sm font-bold tracking-[0.4em] uppercase text-primary/80 mb-4 block">Our Methods</h2>
                    <h3 className="text-4xl md:text-5xl font-serif font-bold text-white mb-6">Astrology Systems</h3>
                    <p className="max-w-xl mx-auto text-zinc-400">We utilize time-tested traditional systems synergistically to provide the most accurate life map possible.</p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    {systems.map((sys, idx) => (
                        <motion.div
                            key={idx}
                            initial={{ opacity: 0, y: 50 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true, margin: "-50px" }}
                            transition={{ duration: 0.6, delay: 0.2 * idx }}
                            className="glass-panel p-10 rounded-2xl hover:bg-card/80 transition-colors border border-white/5 hover:border-primary/30 group"
                        >
                            {sys.icon}
                            <h4 className="text-2xl font-serif font-bold mb-4 text-white group-hover:text-primary transition-colors">{sys.title}</h4>
                            <p className="text-zinc-400 leading-relaxed group-hover:text-zinc-300 transition-colors">{sys.desc}</p>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}
