import { useTranslation } from "react-i18next";
import { motion } from "framer-motion";
import { ArrowRight, Gift } from "lucide-react";

export default function SpaTeaser() {
  const { t } = useTranslation();

  return (
    <section className="relative h-[85vh] w-full overflow-hidden flex items-center justify-center bg-stone-900">
        
        {/* Background Image - Funktioniert im Light & Dark Mode als "Break" */}
        <div className="absolute inset-0 z-0">
            <div className="absolute inset-0 bg-black/40 z-10" /> {/* Dimmer für Lesbarkeit */}
            <img 
                src="/images/spa.webp" 
                alt="Spa Atmosphere" 
                className="w-full h-full object-cover grayscale-[30%] animate-slow-zoom" 
            />
            {/* Langsamer Zoom Effekt via CSS Class oder Motion definieren, hier statisch für Perfomance ok, 
                sonst motion.img mit scale verwenden */}
        </div>
        
        <div className="relative z-20 container mx-auto px-6 text-center text-white">
            
            <motion.div
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8 }}
                viewport={{ once: true }}
                className="max-w-3xl mx-auto space-y-8"
            >
                <span className="text-xs uppercase tracking-[0.3em] opacity-80 border border-white/30 px-4 py-2 rounded-full">
                    Wellness & Spa
                </span>

                <h2 className="font-serif text-5xl md:text-7xl leading-tight">
                    {t('spa_teaser.quote')}
                </h2>
                
                <p className="text-lg md:text-xl font-light opacity-90 max-w-lg mx-auto">
                    {t('spa_teaser.sub')}
                </p>

                {/* ACTION AREA */}
                <div className="flex flex-col md:flex-row gap-6 justify-center pt-8">
                    
                    {/* 1. Discover Button */}
                    <button className="group flex items-center gap-3 bg-white text-stone-900 px-8 py-4 rounded-full uppercase tracking-widest text-xs font-bold hover:bg-stone-200 transition-colors">
                        {t('spa_teaser.discover_btn')}
                        <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                    </button>

                    {/* 2. Voucher Button (Conversion Action) */}
                    <button className="group flex items-center gap-3 bg-transparent border border-white text-white px-8 py-4 rounded-full uppercase tracking-widest text-xs font-bold hover:bg-white hover:text-stone-900 transition-all">
                        <Gift className="w-4 h-4" />
                        {t('spa_teaser.voucher_btn')}
                    </button>
                </div>
            </motion.div>

        </div>
    </section>
  );
}