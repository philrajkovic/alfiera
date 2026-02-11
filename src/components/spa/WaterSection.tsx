import { motion } from "framer-motion";
import { useTranslation } from "react-i18next";
import { Droplets } from "lucide-react";

export default function WaterSection() {
    const { t } = useTranslation();

    return (
        <section className="w-full mb-32 md:mb-48 relative">
            <div className="w-full h-[80vh] overflow-hidden relative group">
                <div className="absolute inset-0 bg-black/20 z-10 transition-opacity duration-1000 group-hover:bg-black/10" />
                <motion.img 
                    initial={{ scale: 1.1 }}
                    animate={{ scale: 1 }}
                    transition={{ duration: 2, ease: "easeOut" }}
                    // Empfehlung: Lokales Bild nutzen: src="/images/spa-pool.jpg"
                    src="/images/pool.webp" 
                    alt="Infinity Pool" 
                    className="w-full h-full object-cover"
                />
                
                {/* Floating Content Box */}
                <motion.div 
                    initial={{ opacity: 0, y: 50 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, delay: 0.3 }}
                    viewport={{ once: true }}
                    className="absolute bottom-12 left-6 md:bottom-24 md:left-24 z-20 bg-white/10 backdrop-blur-md border border-white/20 p-8 md:p-12 max-w-lg text-white"
                >
                     <div className="flex items-center gap-3 mb-6 opacity-80">
                         <Droplets className="w-5 h-5" />
                         <span className="text-xs font-mono uppercase tracking-widest">
                             32°C Infinity Pool
                         </span>
                    </div>
                    <h2 className="font-serif text-3xl md:text-4xl mb-4 leading-tight">
                        {t('spa_page.intro.title')}
                    </h2>
                    <p className="font-light leading-relaxed text-white/90">
                        {t('spa_page.intro.desc')}
                    </p>
                </motion.div>
            </div>
        </section>
    );
}