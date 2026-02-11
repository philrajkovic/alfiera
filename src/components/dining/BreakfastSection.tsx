import { motion } from "framer-motion";
import { useTranslation } from "react-i18next";
import { Coffee } from "lucide-react";

export default function BreakfastSection() {
    const { t } = useTranslation();

    return (
        <section className="container mx-auto px-6 md:px-12 mb-32 md:mb-48">
            <div className="flex flex-col md:flex-row gap-16 md:gap-24 items-center">
                
                {/* IMAGE SIDE */}
                <motion.div 
                    initial={{ opacity: 0, scale: 0.95 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 1, ease: "easeOut" }}
                    viewport={{ once: true }}
                    className="w-full md:w-1/2 relative"
                >
                    <div className="aspect-[3/4] overflow-hidden rounded-sm shadow-xl relative">
                        <div className="absolute inset-0 bg-black/5 z-10 pointer-events-none" /> 
                        <img 
                            // Empfehlung: Hier dein lokales Bild nutzen: src="/images/food-breakfast.jpg"
                            src="https://images.unsplash.com/photo-1533777857889-4be7c70b33f7?q=80&w=2070&auto=format&fit=crop" 
                            alt="Curated Breakfast" 
                            className="w-full h-full object-cover scale-105 hover:scale-100 transition-transform duration-[2s] ease-out"
                        />
                    </div>
                </motion.div>

                {/* TEXT SIDE */}
                <motion.div 
                    initial={{ opacity: 0, x: 30 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.8, delay: 0.2 }}
                    viewport={{ once: true }}
                    className="w-full md:w-1/2 space-y-6"
                >
                    <div className="flex items-center gap-3 text-secondary mb-4">
                            <Coffee className="w-5 h-5" />
                            <span className="text-xs font-mono uppercase tracking-widest">
                                {t('dining_page.breakfast.label')}
                            </span>
                    </div>

                    <h2 className="font-serif text-5xl lg:text-6xl text-foreground leading-tight">
                        {t('dining_page.breakfast.title')}
                    </h2>
                    <p className="text-lg text-muted-foreground font-light leading-relaxed max-w-md">
                        {t('dining_page.breakfast.desc')}
                    </p>
                </motion.div>
            </div>
        </section>
    );
}