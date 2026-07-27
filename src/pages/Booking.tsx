import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Calendar from 'react-calendar';
import 'react-calendar/dist/Calendar.css';

// Price configuration for each service
const SERVICE_PRICES: Record<string, { usd: number; label: string }> = {
    'Vedic Astrology Reading (1 hr)': { usd: 150, label: '$150 USD' },
    'Compatibility / Synastry (1.5 hrs)': { usd: 250, label: '$250 USD' },
    'Career & Finance Focus (1 hr)': { usd: 150, label: '$150 USD' },
    'Nadi Astrology Reading': { usd: 200, label: '$200 USD' }
};

export default function Booking() {
    const [step, setStep] = useState(1);
    const [date, setDate] = useState<Date | null>(new Date());
    const [time, setTime] = useState('');
    const [timezone, setTimezone] = useState(Intl.DateTimeFormat().resolvedOptions().timeZone);
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        phone: '',
        country: '',
        birthDate: '',
        birthTime: '',
        birthPlace: '',
        service: 'Vedic Astrology Reading (1 hr)',
        concern: ''
    });
    const [isSubmitting, setIsSubmitting] = useState(false);

    const paypalEmail = import.meta.env.VITE_PAYPAL_EMAIL || 'Ketuverse7@gmail.com';
    const paypalEnv = import.meta.env.VITE_PAYPAL_ENV || 'sandbox'; // sandbox or production

    // Detect return from PayPal checkout
    useEffect(() => {
        const params = new URLSearchParams(window.location.search);
        if (params.get('status') === 'success') {
            const name = params.get('name') || '';
            const email = params.get('email') || '';
            const service = params.get('service') || '';
            const dateStr = params.get('date') || '';
            const timeVal = params.get('time') || '';
            const tzVal = params.get('timezone') || '';

            setFormData(prev => ({
                ...prev,
                name,
                email,
                service
            }));
            if (dateStr) {
                setDate(new Date(dateStr));
            }
            setTime(timeVal);
            setTimezone(tzVal);
            setStep(4);
        }
    }, []);

    const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));
    };

    const handleNext = (e: React.FormEvent) => {
        e.preventDefault();
        setStep((s) => s + 1);
    };

    const handleConfirmAndRedirect = async () => {
        setIsSubmitting(true);
        try {
            // 1. Submit form data to FormSubmit.co so you get the email immediately
            await fetch("https://formsubmit.co/ajax/Ketuverse7@gmail.com", {
                method: "POST",
                headers: { 
                    'Content-Type': 'application/json',
                    'Accept': 'application/json'
                },
                body: JSON.stringify({
                    ...formData,
                    appointmentDate: date?.toDateString(),
                    appointmentTime: time,
                    timezone: timezone,
                    amountCharged: SERVICE_PRICES[formData.service]?.label || '$150 USD',
                    _subject: `New Paid Consultation Booking: ${formData.name}`
                })
            });

            // 2. Build the redirect URL returning the client back to the success step
            const baseUrl = paypalEnv === 'sandbox' 
                ? 'https://www.sandbox.paypal.com/cgi-bin/webscr' 
                : 'https://www.paypal.com/cgi-bin/webscr';
            
            const returnUrl = `${window.location.origin}${window.location.pathname}?status=success&name=${encodeURIComponent(formData.name)}&email=${encodeURIComponent(formData.email)}&service=${encodeURIComponent(formData.service)}&date=${encodeURIComponent(date?.toDateString() || '')}&time=${encodeURIComponent(time)}&timezone=${encodeURIComponent(timezone)}`;

            const price = SERVICE_PRICES[formData.service]?.usd || 150;

            const paypalParams = new URLSearchParams({
                cmd: '_xclick',
                business: paypalEmail,
                item_name: formData.service,
                amount: price.toString(),
                currency_code: 'USD',
                return: returnUrl,
                cancel_return: `${window.location.origin}${window.location.pathname}`
            });

            // 3. Redirect the user to PayPal
            window.location.href = `${baseUrl}?${paypalParams.toString()}`;

        } catch (error) {
            console.error("Redirection flow failed", error);
            // Move to success step as fallback if email sending failed, so user is not stuck
            setStep(4);
        } finally {
            setIsSubmitting(false);
        }
    };

    return (
        <div className="min-h-screen pt-32 pb-24 px-6 flex items-center justify-center relative z-10 w-full">
            <div className="max-w-2xl w-full glass-panel p-8 md:p-12 rounded-2xl relative shadow-[0_0_50px_rgba(212,175,55,0.05)] border border-primary/20">
                {/* Progress Indicator */}
                <div className="flex justify-between mb-12 relative">
                    <div className="absolute top-1/2 left-0 w-full h-[1px] bg-white/10 -translate-y-1/2 z-0" />
                    <div className="absolute top-1/2 left-0 h-[1px] bg-primary -translate-y-1/2 z-0 transition-all duration-500 delay-150" style={{ width: `${((step - 1) / 3) * 100}%` }} />
                    {[1, 2, 3, 4].map(s => (
                        <div key={s} className={`w-10 h-10 rounded-full flex items-center justify-center relative z-10 text-sm font-bold transition-all duration-500 ${step >= s ? 'bg-primary text-black scale-110 shadow-[0_0_15px_rgba(212,175,55,0.4)]' : 'bg-[#1a1130] text-zinc-500 border border-white/10'}`}>
                            {s}
                        </div>
                    ))}
                </div>

                <AnimatePresence mode="wait">
                    {step === 1 && (
                        <motion.form key="form" initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: 20 }} onSubmit={handleNext} className="space-y-6">
                            <div className="text-center mb-8">
                                <h2 className="text-3xl font-serif text-white mb-2">Consultation Details</h2>
                                <p className="text-zinc-400 text-sm">Provide your birth data for accurate interpretation.</p>
                            </div>
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                <input required name="name" value={formData.name} onChange={handleInputChange} type="text" placeholder="Full Name" className="w-full bg-black/40 border border-white/10 p-3 rounded text-white focus:border-primary outline-none focus:ring-1 focus:ring-primary transition-all" />
                                <input required name="email" value={formData.email} onChange={handleInputChange} type="email" placeholder="Email Address" className="w-full bg-black/40 border border-white/10 p-3 rounded text-white focus:border-primary outline-none" />
                                <input required name="phone" value={formData.phone} onChange={handleInputChange} type="tel" placeholder="Phone Number" className="w-full bg-black/40 border border-white/10 p-3 rounded text-white focus:border-primary outline-none" />
                                <input required name="country" value={formData.country} onChange={handleInputChange} type="text" placeholder="Country of Residence" className="w-full bg-black/40 border border-white/10 p-3 rounded text-white focus:border-primary outline-none" />

                                <div className="md:col-span-2 mt-4"><label className="text-xs text-primary/80 uppercase tracking-widest mb-2 block">Birth Information</label></div>
                                <input required name="birthDate" value={formData.birthDate} onChange={handleInputChange} type="date" className="w-full bg-black/40 border border-white/10 p-3 rounded text-white focus:border-primary outline-none" />
                                <input required name="birthTime" value={formData.birthTime} onChange={handleInputChange} type="time" className="w-full bg-black/40 border border-white/10 p-3 rounded text-white focus:border-primary outline-none" />
                                <input required name="birthPlace" value={formData.birthPlace} onChange={handleInputChange} type="text" placeholder="Place of Birth (City, Country)" className="w-full bg-black/40 border border-white/10 p-3 rounded text-white focus:border-primary outline-none md:col-span-2" />

                                <div className="md:col-span-2 mt-4"><label className="text-xs text-primary/80 uppercase tracking-widest mb-2 block">Consultation Needs</label></div>
                                <select name="service" value={formData.service} onChange={handleInputChange} className="w-full bg-black/40 border border-white/10 p-3 rounded text-white focus:border-primary outline-none md:col-span-2 appearance-none">
                                    <option>Vedic Astrology Reading (1 hr)</option>
                                    <option>Compatibility / Synastry (1.5 hrs)</option>
                                    <option>Career & Finance Focus (1 hr)</option>
                                    <option>Nadi Astrology Reading</option>
                                </select>
                                <textarea name="concern" value={formData.concern} onChange={handleInputChange} placeholder="Primary Concern or Question..." rows={3} className="w-full bg-black/40 border border-white/10 p-3 rounded text-white focus:border-primary outline-none md:col-span-2" />
                            </div>
                            <button type="submit" className="w-full py-4 mt-6 bg-primary text-black font-bold uppercase tracking-wider text-sm hover:bg-white transition flex items-center justify-center gap-2 rounded">
                                Proceed to Scheduling
                            </button>
                        </motion.form>
                    )}

                    {step === 2 && (
                        <motion.div key="schedule" initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: 20 }} className="space-y-6 flex flex-col items-center">
                            <div className="text-center mb-4">
                                <h2 className="text-3xl font-serif text-white mb-2">Schedule Appointment</h2>
                                <p className="text-zinc-400 text-sm">Select your timezone and preferred slot.</p>
                            </div>

                            <select
                                value={timezone}
                                onChange={e => setTimezone(e.target.value)}
                                className="w-full max-w-sm bg-black/40 border border-white/10 p-3 rounded text-white mb-6 border-primary/50 text-center"
                            >
                                {Intl.supportedValuesOf('timeZone').map(tz => (
                                    <option key={tz} value={tz}>{tz}</option>
                                ))}
                            </select>

                            <div className="bg-black/40 p-4 rounded-xl border border-white/10 w-full max-w-sm [&_.react-calendar]:border-none [&_.react-calendar]:bg-transparent [&_.react-calendar__navigation__label]:text-white [&_abbr]:text-zinc-300 [&_.react-calendar__tile--active]:!bg-primary [&_.react-calendar__tile--active]:!text-black [&_.react-calendar__tile]:hover:bg-white/10 [&_.react-calendar__month-view__days__day--weekend]:text-accent text-white">
                                <Calendar onChange={(val: any) => setDate(val as Date)} value={date} minDate={new Date()} />
                            </div>

                            <div className="flex gap-2 w-full max-w-sm overflow-x-auto pb-2 snap-x justify-center">
                                {['10:00 AM', '1:00 PM', '4:00 PM', '8:00 PM'].map(t => (
                                    <button
                                        key={t}
                                        type="button"
                                        onClick={() => setTime(t)}
                                        className={`px-4 py-2 shrink-0 rounded snap-center transition ${time === t ? 'bg-primary text-black font-bold' : 'bg-black/40 text-zinc-300 border border-white/10 hover:border-primary/50'}`}
                                    >
                                        {t}
                                    </button>
                                ))}
                            </div>

                            <div className="flex gap-4 w-full max-w-sm mt-8">
                                <button
                                    type="button"
                                    onClick={() => setStep(1)}
                                    className="w-1/2 py-4 bg-transparent border border-white/20 text-white font-bold uppercase tracking-wider text-sm hover:border-primary transition rounded"
                                >
                                    Back
                                </button>
                                <button
                                    type="button"
                                    disabled={!time || isSubmitting}
                                    onClick={handleConfirmAndRedirect}
                                    className="w-1/2 py-4 bg-primary text-black font-bold uppercase tracking-wider text-sm hover:bg-white transition disabled:opacity-50 disabled:cursor-not-allowed rounded flex items-center justify-center gap-2"
                                >
                                    {isSubmitting ? (
                                        <>
                                            <div className="w-5 h-5 border-2 border-black/20 border-t-black rounded-full animate-spin"></div>
                                            <span>Redirecting...</span>
                                        </>
                                    ) : (
                                        'Confirm & Pay'
                                    )}
                                </button>
                            </div>
                        </motion.div>
                    )}

                    {step === 4 && (
                        <motion.div key="success" initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} className="text-center py-12 space-y-6">
                            <div className="w-24 h-24 rounded-full bg-primary/20 text-primary flex items-center justify-center mx-auto text-4xl mb-6 shadow-[0_0_30px_rgba(212,175,55,0.3)]">
                                ✓
                            </div>
                            <h2 className="text-4xl font-serif text-white">Booking Confirmed</h2>
                            <p className="text-zinc-400 max-w-md mx-auto leading-relaxed">
                                Thank you, <span className="text-white">{formData.name}</span>! Your consultation is scheduled for <span className="text-white font-medium">{date?.toLocaleDateString()} at {time}</span> ({timezone}).<br /><br />
                                A confirmation email with the video link and instructions has been sent to <span className="text-white">{formData.email}</span>.
                            </p>
                            <button onClick={() => window.location.href = '/'} className="mt-8 px-8 py-3 bg-transparent border border-white/20 text-white uppercase text-xs tracking-widest hover:border-primary transition rounded">
                                Return to Home
                            </button>
                        </motion.div>
                    )}
                </AnimatePresence>
            </div>
        </div>
    );
}
