import { motion } from "framer-motion";
import { useTranslation } from "react-i18next";
import { Utensils } from "lucide-react";

export default function DinnerSection() {
    const { t } = useTranslation();

    return (
        <section className="container mx-auto px-6 md:px-12 mb-32 md:mb-48 relative z-10">
            <div className="flex flex-col md:flex-row gap-16 items-center">
                
                {/* TEXT SIDE (Left) */}
                <div className="w-full md:w-1/2 space-y-8">
                    <div className="flex items-center gap-3 text-secondary mb-4">
                            <Utensils className="w-5 h-5" />
                            <span className="text-xs font-mono uppercase tracking-widest">
                                {t('dining_page.dinner.label')}
                            </span>
                    </div>
                        <h2 className="font-serif text-5xl md:text-6xl text-foreground leading-tight">
                        {t('dining_page.dinner.title')}
                    </h2>
                    <p className="text-lg text-muted-foreground font-light leading-relaxed max-w-md">
                        {t('dining_page.dinner.desc')}
                    </p>
                    
                    {/* Optional: Hier könnte noch ein Bild eingefügt werden, z.B. /images/food-finedining.jpg */}
                </div>

                {/* The "Menu Card" (Right) */}
                <motion.div 
                    initial={{ opacity: 0, rotateY: 15 }}
                    whileInView={{ opacity: 1, rotateY: 0 }}
                    transition={{ duration: 1, type: "spring" }}
                    viewport={{ once: true }}
                    className="w-full md:w-1/2 flex justify-center perspective-1000"
                >
                    <div className="bg-white dark:bg-stone-950 p-8 md:p-12 shadow-2xl max-w-md w-full border border-stone-200 dark:border-stone-800 relative">
                        {/* Decorative Tape */}
                        <div className="absolute -top-3 left-1/2 -translate-x-1/2 w-16 h-6 bg-secondary/20 backdrop-blur-sm -rotate-2"></div>

                        <h3 className="font-serif text-2xl text-center mb-8 pb-4 border-b border-stone-100 dark:border-stone-800">
                            {t('dining_page.menu_preview.title')}
                        </h3>

                        <div className="space-y-8 text-center font-serif text-stone-600 dark:text-stone-300">
                            <div>
                                <p className="text-xs uppercase tracking-widest text-muted-foreground mb-1">Starter</p>
                                <p className="text-lg">{t('dining_page.menu_preview.starter')}</p>
                            </div>
                            <div>
                                <p className="text-xs uppercase tracking-widest text-muted-foreground mb-1">Main</p>
                                <p className="text-xl italic text-foreground">{t('dining_page.menu_preview.main')}</p>
                            </div>
                            <div>
                                <p className="text-xs uppercase tracking-widest text-muted-foreground mb-1">Dessert</p>
                                <p className="text-lg">{t('dining_page.menu_preview.dessert')}</p>
                            </div>
                        </div>

                        <div className="mt-12 pt-6 border-t border-stone-100 dark:border-stone-800 text-center">
                            <span className="font-mono text-xs text-muted-foreground">Chef Marco Rinaldi</span>
                        </div>
                    </div>
                </motion.div>
            </div>
        </section>
    );
}