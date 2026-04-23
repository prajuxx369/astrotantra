import React, { useEffect } from 'react';
import { useLocation, Link } from 'react-router-dom';
import Lenis from '@studio-freight/lenis';
import { MessageCircle } from 'lucide-react';
import CosmicBackground from './CosmicBackground';

const Layout = ({ children }: { children: React.ReactNode }) => {
    const location = useLocation();

    const [isMenuOpen, setIsMenuOpen] = React.useState(false);

    useEffect(() => {
        const lenis = new Lenis({
            duration: 1.2,
            easing: (t: number) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
            orientation: 'vertical',
            gestureOrientation: 'vertical',
            smoothWheel: true,
            wheelMultiplier: 1,
            touchMultiplier: 2,
        });

        function raf(time: number) {
            lenis.raf(time);
            requestAnimationFrame(raf);
        }
        requestAnimationFrame(raf);

        return () => lenis.destroy();
    }, [location.pathname]); // restart on nav

    const navLinks = [
        { name: 'Home', path: '/' },
        { name: 'Services', path: '/services' },
        { name: 'Pricing', path: '/pricing' },
        { name: 'Contact', path: '/contact' },
    ];

    return (
        <div className="relative min-h-screen text-zinc-300 w-full overflow-hidden">
            {/* Global Cosmic Background */}
            <CosmicBackground />

            {/* Navigation */}
            <nav className="fixed w-full z-[60] top-0 px-6 py-4 flex items-center justify-between border-b border-white/5 bg-background/50 backdrop-blur-md">
                <Link to="/" className="text-2xl font-serif text-white tracking-widest flex items-center gap-2 relative z-[70]">
                    <span className="text-primary text-3xl leading-none">A</span>strotantra
                </Link>

                {/* Desktop Nav */}
                <div className="hidden md:flex items-center gap-8 font-medium">
                    {navLinks.map((link) => (
                        <Link 
                            key={link.name} 
                            to={link.path} 
                            className={`hover:text-primary transition-colors ${location.pathname === link.path ? 'text-primary' : ''}`}
                        >
                            {link.name}
                        </Link>
                    ))}
                    <Link to="/booking" className="bg-primary text-black px-5 py-2 hover:bg-white transition-colors duration-300 uppercase tracking-widest text-sm font-bold rounded-sm">
                        Book Now
                    </Link>
                </div>

                {/* Mobile Hamburger toggle */}
                <button 
                    onClick={() => setIsMenuOpen(!isMenuOpen)}
                    className="md:hidden relative z-[70] p-2 text-white"
                >
                    <div className="w-6 h-5 flex flex-col justify-between items-end">
                        <span className={`h-0.5 bg-white transition-all duration-300 ${isMenuOpen ? 'w-6 translate-y-2 -rotate-45' : 'w-6'}`} />
                        <span className={`h-0.5 bg-white transition-all duration-300 ${isMenuOpen ? 'opacity-0' : 'w-4'}`} />
                        <span className={`h-0.5 bg-white transition-all duration-300 ${isMenuOpen ? 'w-6 -translate-y-2.5 rotate-45' : 'w-5'}`} />
                    </div>
                </button>

                {/* Mobile Nav Drawer */}
                <div className={`fixed inset-0 bg-background/95 backdrop-blur-xl z-[65] flex flex-col items-center justify-center gap-8 transition-all duration-500 md:hidden ${isMenuOpen ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'}`}>
                    {navLinks.map((link, i) => (
                        <Link 
                            key={link.name} 
                            to={link.path} 
                            onClick={() => setIsMenuOpen(false)}
                            className={`text-3xl font-serif tracking-widest transition-all duration-500 transform ${isMenuOpen ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'}`}
                            style={{ transitionDelay: `${i * 100}ms` }}
                        >
                            {link.name}
                        </Link>
                    ))}
                    <Link 
                        to="/booking" 
                        onClick={() => setIsMenuOpen(false)}
                        className={`mt-4 bg-primary text-black px-10 py-4 uppercase tracking-widest text-lg font-bold rounded-sm transition-all duration-500 transform ${isMenuOpen ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'}`}
                        style={{ transitionDelay: `${navLinks.length * 100}ms` }}
                    >
                        Book Now
                    </Link>
                </div>
            </nav>

            {/* Main Content */}
            <main className="relative z-10">{children}</main>

            {/* Footer */}
            <footer className="relative z-10 border-t border-white/5 bg-background/80 backdrop-blur pb-10 pt-20 px-6">
                <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center opacity-70 text-center md:text-left">
                    <p>&copy; {new Date().getFullYear()} Astrotantra. All rights reserved.</p>
                    <div className="flex gap-4 mt-8 md:mt-0">
                        <Link to="#" className="hover:text-white transition">Privacy Policy</Link>
                        <Link to="#" className="hover:text-white transition">Terms of Service</Link>
                    </div>
                </div>
            </footer>

            {/* Floating Chat Button */}
            <div className="fixed bottom-6 right-6 z-50">
                <Link to="/booking" className="group flex items-center justify-center w-14 h-14 bg-accent hover:bg-primary transition-colors rounded-full shadow-lg shadow-purple-900/20 glass-panel border border-white/10 hover:scale-105 duration-300">
                    <MessageCircle className="w-6 h-6 text-white" />
                    <span className="absolute -top-10 right-0 w-max bg-card text-xs text-white px-3 py-1 rounded opacity-0 group-hover:opacity-100 transition-opacity">Live Chat - Unavailable, Redirects below</span>
                </Link>
            </div>
        </div>
    );
};

export default Layout;
