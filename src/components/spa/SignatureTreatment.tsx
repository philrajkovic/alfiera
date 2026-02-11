import { motion } from "framer-motion";
import { useTranslation } from "react-i18next";
import { Sparkles, ArrowRight } from "lucide-react";

export default function SignatureTreatment() {
    const { t } = useTranslation();

    return (
        <section className="w-full bg-stone-50 dark:bg-stone-900 py-32 mb-0">
             <div className="container mx-auto px-6 md:px-12">
                 <div className="flex flex-col md:flex-row items-center gap-16 md:gap-32">
                     
                     {/* Image Circular */}
                     <motion.div 
                        initial={{ opacity: 0, scale: 0.9 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        transition={{ duration: 1 }}
                        viewport={{ once: true }}
                        className="w-full md:w-1/2 flex justify-center"
                     >
                         <div className="relative w-[80%] aspect-[3/4]">
                             <div className="absolute top-4 -left-4 w-full h-full border border-secondary/30 rounded-full" />
                             <div className="w-full h-full rounded-full overflow-hidden relative z-10 shadow-2xl">
                                <img 
                                    src="https://images.unsplash.com/photo-1600334129128-685c5582fd35?q=80&w=2070&auto=format&fit=crop" 
                                    alt="Massage" 
                                    className="w-full h-full object-cover"
                                />
                             </div>
                             {/* Badge */}
                             <div className="absolute bottom-12 -right-8 z-20 bg-background text-foreground px-6 py-3 rounded-full shadow-lg border border-border flex items-center gap-2">
                                <Sparkles className="w-4 h-4 text-secondary" />
                                <span className="text-xs font-bold uppercase tracking-widest">Signature</span>
                             </div>
                         </div>
                     </motion.div>

                     {/* Content */}
                     <motion.div 
                        initial={{ opacity: 0, x: 30 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.8 }}
                        viewport={{ once: true }}
                        className="w-full md:w-1/2 space-y-8"
                     >
                         <span className="text-xs font-mono uppercase tracking-widest text-muted-foreground">
                             {t('spa_page.treatments.title')}
                         </span>
                         <h2 className="font-serif text-5xl md:text-6xl text-foreground leading-tight">
                             {t('spa_page.treatments.ritual_name')}
                         </h2>
                         <p className="text-lg text-muted-foreground font-light leading-relaxed">
                             {t('spa_page.treatments.ritual_desc')}
                         </p>
                         
                         <button className="group flex items-center gap-4 text-foreground font-bold uppercase tracking-widest text-xs hover:text-secondary transition-colors pt-4">
                            {t('spa_page.treatments.btn')}
                            <ArrowRight className="w-4 h-4 group-hover:translate-x-2 transition-transform" />
                         </button>
                     </motion.div>

                 </div>
             </div>
        </section>
    );
}