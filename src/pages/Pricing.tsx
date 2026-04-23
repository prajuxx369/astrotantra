export default function Pricing() {
    return (
        <div className="min-h-screen pt-32 pb-24 px-6 relative z-10 max-w-7xl mx-auto flex flex-col justify-center">
            <div className="text-center mb-20">
                <h1 className="text-5xl md:text-7xl font-serif text-white font-bold mb-6">Investment in Clarity</h1>
                <p className="max-w-xl mx-auto text-zinc-400">All sessions include a recording and an actionable report customized to your transits.</p>
            </div>

            <div className="grid md:grid-cols-3 gap-8">
                <div className="glass-panel p-10 rounded-2xl flex flex-col">
                    <h3 className="text-xl font-serif text-zinc-300">Targeted Question</h3>
                    <div className="my-6">
                        <span className="text-4xl font-bold font-serif text-white">$75</span><span className="text-zinc-500"> / 30 min</span>
                    </div>
                    <ul className="space-y-4 mb-10 flex-1 text-sm text-zinc-400">
                        <li>✓ Single precise topic focus</li>
                        <li>✓ Transit analysis for 6 months</li>
                        <li>✓ Video recording</li>
                    </ul>
                    <button onClick={() => window.location.href = '/booking'} className="w-full py-3 border border-white/20 hover:border-primary text-white transition rounded uppercase text-xs tracking-widest hover:text-primary">Proceed</button>
                </div>

                <div className="glass-panel p-10 rounded-2xl flex flex-col border border-primary relative transform md:-translate-y-4 shadow-[0_0_40px_rgba(212,175,55,0.15)] bg-gradient-to-b from-primary/5 to-transparent">
                    <span className="absolute -top-3 left-1/2 -translate-x-1/2 bg-primary text-black text-[10px] font-bold uppercase tracking-widest px-3 py-1 rounded-full">Most Popular</span>
                    <h3 className="text-xl font-serif text-primary">In-Depth Synthesis</h3>
                    <div className="my-6">
                        <span className="text-5xl font-bold font-serif text-white">$150</span><span className="text-zinc-500"> / 1 hr</span>
                    </div>
                    <ul className="space-y-4 mb-10 flex-1 text-sm text-zinc-300">
                        <li>✓ Full Natal Chart Reading</li>
                        <li>✓ Career, Wealth & Relationship overview</li>
                        <li>✓ Dasha & 1-Year Transit analysis</li>
                        <li>✓ Video recording + PDF Report</li>
                    </ul>
                    <button onClick={() => window.location.href = '/booking'} className="w-full py-4 bg-primary text-black font-bold uppercase text-xs tracking-widest hover:bg-white transition rounded">Schedule Now</button>
                </div>

                <div className="glass-panel p-10 rounded-2xl flex flex-col">
                    <h3 className="text-xl font-serif text-zinc-300">Synastry & Beyond</h3>
                    <div className="my-6">
                        <span className="text-4xl font-bold font-serif text-white">$250</span><span className="text-zinc-500"> / 1.5 hr</span>
                    </div>
                    <ul className="space-y-4 mb-10 flex-1 text-sm text-zinc-400">
                        <li>✓ Chart comparison (2 people)</li>
                        <li>✓ Psychological dynamics</li>
                        <li>✓ Long-term viability & remedies</li>
                        <li>✓ Extended video + Joint PDF Report</li>
                    </ul>
                    <button onClick={() => window.location.href = '/booking'} className="w-full py-3 border border-white/20 hover:border-primary text-white transition rounded uppercase text-xs tracking-widest hover:text-primary">Proceed</button>
                </div>
            </div>
        </div>
    );
}
