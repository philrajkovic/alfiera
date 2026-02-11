import { motion, type Variants } from "framer-motion";
import { useTranslation } from "react-i18next";
import { ArrowDown, Sun } from "lucide-react";

export default function Hero() {
  const { t } = useTranslation();

  const titleVariants: Variants = {
    hidden: { y: 60, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: { 
        duration: 1.2, 
        ease: [0.16, 1, 0.3, 1] 
      }
    }
  };

  const imageVariants: Variants = {
    hidden: { 
      scale: 1.1, 
      opacity: 0 
    },
    visible: {
      scale: 1,
      opacity: 1,
      transition: { 
        duration: 1.8, 
        ease: "easeOut" 
      }
    }
  };

  return (
    <div className="relative h-screen min-h-[700px] w-full bg-white dark:bg-background pt-24 md:pt-28 pb-6 md:pb-12 md:px-16 flex flex-col justify-between overflow-hidden transition-colors duration-500">
      
      {/* 1. Main Content Area */}
      <div className="relative w-full h-full flex items-center justify-center">
        
        <motion.div
            initial="hidden"
            animate="visible"
            variants={imageVariants}
            style={{ willChange: "transform, opacity" }} 
            className="relative w-full h-full md:w-full md:h-full overflow-hidden md:rounded-sm shadow-2xl bg-stone-900"
        >
            <div className="absolute inset-0 bg-black/40 z-10 pointer-events-none" />
            
            <img
                src="/images/reception.webp"
                alt="Alfiera Interior"
                loading="eager"
                className="w-full h-full object-cover grayscale-[10%] hover:grayscale-0 transition-all duration-[3s] ease-in-out scale-105 hover:scale-100"
            />
        </motion.div>

        {/* The Typography */}
        <div className="absolute inset-0 z-20 flex flex-col items-center justify-center text-center text-white pointer-events-none drop-shadow-lg">
            
            <motion.div
                initial="hidden"
                animate="visible"
                transition={{ staggerChildren: 0.15, delayChildren: 0.2 }}
                className="flex flex-col items-center justify-center pb-8 md:pb-0"
            >
                <motion.h1
                    variants={titleVariants}
                    style={{ willChange: "transform, opacity" }}
                    className="font-serif text-[13vw] md:text-[7.5vw] leading-[0.85] md:leading-[0.9] tracking-tighter md:tracking-tight"
                >
                    {t('hero.title_part1')}
                </motion.h1>

                <motion.div variants={titleVariants} className="flex items-center justify-center gap-3 md:gap-8 my-2 md:my-0">
                     <span className="font-sans text-[10px] md:text-xs tracking-[0.2em] md:tracking-[0.4em] uppercase opacity-90 hidden md:block text-white">
                        Est. 2026
                     </span>
                     
                     <h1 className="font-serif text-[13vw] md:text-[7.5vw] leading-[0.85] md:leading-[0.9] italic tracking-tight md:tracking-normal text-white px-2">
                        {t('hero.title_part2')}
                     </h1>
                     
                     <span className="font-sans text-[10px] md:text-xs tracking-[0.2em] md:tracking-[0.4em] uppercase opacity-90 hidden md:block text-white">
                        Brixen
                     </span>
                </motion.div>

                <motion.h1
                    variants={titleVariants}
                    style={{ willChange: "transform, opacity" }}
                    className="font-serif text-[13vw] md:text-[7.5vw] leading-[0.85] md:leading-[0.9] tracking-tighter md:tracking-tight"
                >
                    {t('hero.title_part3')}
                </motion.h1>
            </motion.div>
        </div>
      </div>

      {/* 2. Footer / Metadata */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5, duration: 1 }}
        className="absolute bottom-6 left-0 w-full px-6 md:px-16 flex justify-between items-end z-30"
      >
        {/* Wetter Info - Theme-abhängig */}
        <div className="hidden md:flex w-1/3 items-center gap-4">
             <div className="flex items-center gap-3 border-l border-white/20 pl-4 dark:md:border-stone-800">
                <Sun className="w-4 h-4 text-white md:text-secondary opacity-80" />
                <div className="flex items-center gap-2">
                    <span className="text-[10px] uppercase tracking-widest text-white md:text-foreground opacity-60 whitespace-nowrap">Brixen Today:</span>
                    <span className="text-xs font-mono text-white md:text-foreground whitespace-nowrap">Sunny, 18°C</span>
                </div>
             </div>
        </div>

        {/* Scroll Indicator - JETZT KOMPLETT WEISS (Zwingend) */}
        <div className="w-full md:w-1/3 flex justify-center">
            <div className="flex flex-col items-center gap-3 cursor-pointer group">
                <span className="text-[10px] uppercase tracking-[0.3em] text-white opacity-80 group-hover:opacity-100 transition-all duration-300 drop-shadow-sm">
                    Scroll
                </span>
                <div className="relative flex items-center justify-center w-10 h-10">
                    <div className="absolute inset-0 bg-white/10 dark:bg-black/20 backdrop-blur-md rounded-full border border-white/20 shadow-lg group-hover:bg-white/20 transition-all duration-500" />
                    {/* Pfeil immer Weiß */}
                    <ArrowDown className="relative w-4 h-4 text-white animate-bounce" />
                </div>
            </div>
        </div>

        {/* Koordinaten - Theme-abhängig */}
        <div className="w-1/3 flex justify-end hidden md:flex">
            <span className="text-[10px] font-mono opacity-50 border border-border px-2 py-1 rounded-full text-foreground transition-colors duration-500">
                46.7150° N, 11.6559° E
            </span>
        </div>
      </motion.div>

    </div>
  );
}