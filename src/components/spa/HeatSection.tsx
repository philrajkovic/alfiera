import { motion } from "framer-motion";
import { useTranslation } from "react-i18next";
import { Flame, Wind, Droplets, Flower2 } from "lucide-react";

export default function HeatSection() {
    const { t } = useTranslation();

    return (
        <section className="container mx-auto px-6 md:px-12 mb-32 md:mb-48">
             <div className="flex flex-col lg:flex-row gap-16 lg:gap-24">
                
                {/* Left: Text & Specs */}
                <div className="lg:w-1/3 space-y-12 sticky top-32 self-start">
                    <div>
                        <div className="flex items-center gap-3 text-secondary mb-4">
                            <Flame className="w-5 h-5" />
                            <span className="text-xs font-mono uppercase tracking-widest">
                                Sauna World
                            </span>
                        </div>
                        <h2 className="font-serif text-4xl md:text-5xl text-foreground mb-6 leading-tight">
                            {t('spa_page.heat.title')}
                        </h2>
                        <p className="text-lg text-muted-foreground font-light leading-relaxed">
                            {t('spa_page.heat.desc')}
                        </p>
                    </div>

                    <div className="space-y-6">
                        <div className="flex items-center justify-between border-b border-border pb-4">
                            <span className="text-foreground font-medium">{t('spa_page.heat.sauna')}</span>
                            <Wind className="w-4 h-4 text-muted-foreground" />
                        </div>
                        <div className="flex items-center justify-between border-b border-border pb-4">
                            <span className="text-foreground font-medium">{t('spa_page.heat.steam')}</span>
                            <Droplets className="w-4 h-4 text-muted-foreground" />
                        </div>
                         <div className="flex items-center justify-between border-b border-border pb-4">
                            <span className="text-foreground font-medium">{t('spa_page.heat.bio')}</span>
                            <Flower2 className="w-4 h-4 text-muted-foreground" />
                        </div>
                    </div>
                </div>

                {/* Right: Images Grid */}
                <div className="lg:w-2/3 grid grid-cols-1 md:grid-cols-2 gap-6">
                    <motion.div 
                        initial={{ opacity: 0, y: 30 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8 }}
                        viewport={{ once: true }}
                        className="aspect-[4/5] bg-stone-100 dark:bg-stone-900 rounded-sm overflow-hidden"
                    >
                         <img 
                            src="/images/spa.webp" 
                            alt="Sauna Stones and Steam" 
                            className="w-full h-full object-cover hover:scale-105 transition-transform duration-[1.5s]"
                        />
                    </motion.div>

                    <motion.div 
                        initial={{ opacity: 0, y: 30 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8, delay: 0.2 }}
                        viewport={{ once: true }}
                        className="aspect-[4/5] bg-stone-100 dark:bg-stone-900 rounded-sm overflow-hidden md:mt-24"
                    >
                         <img 
                            src="/images/relax.webp" 
                            alt="Spa Texture Detail" 
                            className="w-full h-full object-cover hover:scale-105 transition-transform duration-[1.5s]"
                        />
                    </motion.div>
                </div>

             </div>
        </section>
    );
}