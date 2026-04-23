export default function Contact() {
    return (
        <div className="min-h-screen pt-32 pb-24 px-6 relative z-10 max-w-5xl mx-auto flex items-center">
            <div className="grid md:grid-cols-2 gap-16 w-full">
                <div>
                    <h1 className="text-5xl font-serif font-bold text-white mb-6">Get In Touch</h1>
                    <p className="text-zinc-400 mb-12">Whether you have questions about which reading suits you best, or you seek ongoing mentorship, reach out and we'll connect the cosmic dots.</p>

                    <div className="space-y-8">
                        <div>
                            <h4 className="text-primary font-bold tracking-widest uppercase text-xs mb-2">Email</h4>
                            <p className="text-white text-lg font-serif">guidance@astrotantra.com</p>
                        </div>
                        <div>
                            <h4 className="text-primary font-bold tracking-widest uppercase text-xs mb-2">Location</h4>
                            <p className="text-white text-lg font-serif">Global consultations via Video<br />Based in cosmic alignment.</p>
                        </div>
                    </div>
                </div>

                <div className="glass-panel p-10 rounded-2xl">
                    <h3 className="text-2xl font-serif text-white mb-6">Send a Message</h3>
                    <form className="space-y-4" onSubmit={e => e.preventDefault()}>
                        <input type="text" placeholder="Your Name" required className="w-full bg-black/40 border border-white/10 p-4 rounded text-white focus:border-primary outline-none" />
                        <input type="email" placeholder="Your Email" required className="w-full bg-black/40 border border-white/10 p-4 rounded text-white focus:border-primary outline-none" />
                        <textarea placeholder="How can we help?" rows={4} required className="w-full bg-black/40 border border-white/10 p-4 rounded text-white focus:border-primary outline-none" />
                        <button type="submit" className="w-full py-4 mt-2 bg-transparent border border-primary text-primary hover:bg-primary hover:text-black font-bold uppercase tracking-widest text-sm transition rounded">Send Inquiry</button>
                    </form>
                </div>
            </div>
        </div>
    );
}
