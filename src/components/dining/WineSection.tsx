import { motion } from "framer-motion";
import { useTranslation } from "react-i18next";
import { Wine, ArrowRight } from "lucide-react";

export default function WineSection() {
    const { t } = useTranslation();

    return (
        <section className="relative h-[85vh] w-full overflow-hidden flex items-center justify-center bg-stone-900">
                
            {/* Background Image */}
            <div className="absolute inset-0 z-0">
                <div className="absolute inset-0 bg-black/40 z-10" />
                <img 
                    // Empfehlung: Hier dein lokales Bild nutzen: src="/images/food-cantina.jpg"
                    src="https://images.unsplash.com/photo-1516594915697-87eb3b1c14ea?q=80&w=2070&auto=format&fit=crop" 
                    alt="Wine Cellar" 
                    className="w-full h-full object-cover grayscale-[30%] animate-slow-zoom"
                />
            </div>

            <div className="relative z-20 container mx-auto px-6 text-center text-white">
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8 }}
                    viewport={{ once: true }}
                    className="max-w-3xl mx-auto space-y-8"
                >
                    {/* Badge */}
                    <span className="text-xs uppercase tracking-[0.3em] opacity-80 border border-white/30 px-4 py-2 rounded-full inline-flex items-center gap-2">
                        <Wine className="w-3 h-3" />
                        The Archive
                    </span>

                    {/* Headline */}
                    <h2 className="font-serif text-5xl md:text-7xl leading-tight text-white">
                        {t('dining_page.wine.title')}
                    </h2>
                    
                    {/* Subtitle */}
                    <p className="text-lg md:text-xl font-light opacity-90 max-w-lg mx-auto text-stone-200">
                        {t('dining_page.wine.desc')}
                    </p>
                    
                    {/* ACTION AREA */}
                    <div className="flex flex-col md:flex-row gap-6 justify-center pt-8">
                        <button className="group flex items-center gap-3 bg-white text-stone-900 px-8 py-4 rounded-full uppercase tracking-widest text-xs font-bold hover:bg-stone-200 transition-colors">
                            {t('dining_page.wine.btn')}
                            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                        </button>
                    </div>
                </motion.div>
            </div>
        </section>
    );
}