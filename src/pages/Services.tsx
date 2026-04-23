export default function Services() {
    return (
        <div className="min-h-screen pt-32 pb-24 px-6 relative z-10 max-w-7xl mx-auto">
            <div className="text-center mb-24">
                <h1 className="text-5xl md:text-7xl font-serif text-white font-bold mb-6">Astrology Offerings</h1>
                <p className="max-w-xl mx-auto text-zinc-400">Deep, analytical approaches utilizing multiple systems depending on your life concern.</p>
            </div>

            <div className="grid md:grid-cols-2 gap-12">
                <div className="glass-panel p-10 rounded-2xl hover:border-primary/50 transition duration-500">
                    <h2 className="text-3xl font-serif text-white mb-4">Vedic Natal Chart Reading</h2>
                    <p className="text-zinc-400 mb-6">A comprehensive 1.5-hour deep dive into your entire birth chart. Focuses on karmic patterns, strengths, challenges, and predicting Dasha periods.</p>
                    <button onClick={() => window.location.href = '/booking'} className="text-primary hover:text-white uppercase text-sm tracking-widest font-bold transition">Book this service →</button>
                </div>
                <div className="glass-panel p-10 rounded-2xl hover:border-primary/50 transition duration-500">
                    <h2 className="text-3xl font-serif text-white mb-4">Synastry & Relationship</h2>
                    <p className="text-zinc-400 mb-6">Cross-analyzing two natal charts to measure psychological compatibility, emotional sync, and spiritual bonding blocks or boons.</p>
                    <button onClick={() => window.location.href = '/booking'} className="text-primary hover:text-white uppercase text-sm tracking-widest font-bold transition">Book this service →</button>
                </div>
                <div className="glass-panel p-10 rounded-2xl hover:border-primary/50 transition duration-500">
                    <h2 className="text-3xl font-serif text-white mb-4">Annual Solar Return</h2>
                    <p className="text-zinc-400 mb-6">Forecasting the themes for your current year based on the sun's exact return to its birthplace position in your transit chart.</p>
                    <button onClick={() => window.location.href = '/booking'} className="text-primary hover:text-white uppercase text-sm tracking-widest font-bold transition">Book this service →</button>
                </div>
                <div className="glass-panel p-10 rounded-2xl hover:border-primary/50 transition duration-500 bg-gradient-to-br from-background to-accent/10 border-accent/20">
                    <h2 className="text-3xl font-serif text-white mb-4 text-gradient">Nadi Secrets Reading</h2>
                    <p className="text-zinc-400 mb-6">Access insights drawn from the ancient leaf manuscripts detailing soul destiny and specific remedial measures.</p>
                    <button onClick={() => window.location.href = '/booking'} className="text-primary hover:text-white uppercase text-sm tracking-widest font-bold transition">Book this service →</button>
                </div>
            </div>
        </div>
    );
}
