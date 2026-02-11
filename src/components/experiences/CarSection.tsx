import { motion } from "framer-motion";
import { useTranslation } from "react-i18next";
import { Gauge, Mountain } from "lucide-react";

export default function CarSection() {
    const { t } = useTranslation();

    return (
        <section className="w-full bg-stone-100 dark:bg-stone-950 text-foreground py-0 mb-32 md:mb-48 overflow-hidden transition-colors duration-500">
            <div className="flex flex-col lg:flex-row h-auto lg:h-[85vh]">
                
                {/* Text Content */}
                <div className="lg:w-2/5 p-12 md:p-24 flex flex-col justify-center relative z-20">
                    <motion.div
                        initial={{ opacity: 0, x: -30 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.8 }}
                        viewport={{ once: true }}
                    >
                         <div className="flex items-center gap-2 text-red-600 mb-6">
                             <Gauge className="w-5 h-5" />
                             <span className="text-xs font-bold uppercase tracking-widest">
                                 {t('experiences_page.car.badge')}
                             </span>
                         </div>
                         
                         <h2 className="font-serif text-5xl md:text-7xl mb-6 leading-tight">
                             {t('experiences_page.car.title')}
                         </h2>
                         
                         <div className="h-px w-24 bg-stone-300 dark:bg-stone-800 my-8"></div>

                         <p className="text-muted-foreground text-lg leading-relaxed mb-8">
                             {t('experiences_page.car.desc')}
                         </p>

                         <div className="flex items-center gap-4 text-xs font-mono uppercase tracking-widest text-stone-500 dark:text-stone-400 mb-10">
                             <Mountain className="w-4 h-4" />
                             {t('experiences_page.car.specs')}
                         </div>

                         <button className="self-start border border-stone-300 dark:border-stone-700 hover:border-red-600 hover:bg-red-600 hover:text-white text-foreground px-8 py-4 rounded-full uppercase tracking-widest text-xs font-bold transition-all duration-300">
                             {t('experiences_page.car.btn')}
                         </button>
                    </motion.div>
                </div>

                {/* The Visual */}
                <div className="lg:w-3/5 relative h-[50vh] lg:h-full overflow-hidden">
                    <motion.div
                        initial={{ scale: 1.1 }}
                        whileInView={{ scale: 1 }}
                        transition={{ duration: 1.5 }}
                        className="w-full h-full"
                    >
                         {/* Empfehlung: Lokales Bild nutzen: src="/images/experience-ferrari.jpg" */}
                         <img 
                            src="/images/ferrari.webp" 
                            alt="Red Ferrari" 
                            className="w-full h-full object-cover"
                        />
                        {/* Gradient */}
                        <div className="absolute inset-0 bg-gradient-to-r from-stone-100 via-transparent to-transparent dark:from-stone-950 opacity-90 lg:opacity-100 transition-colors duration-500" />
                    </motion.div>
                </div>

            </div>
        </section>
    );
}