import { useRef, useState, useEffect } from "react";
import { useTranslation } from "react-i18next";
import { motion, useScroll, AnimatePresence, type Variants } from "framer-motion";

const items = [
  {
    id: 0,
    img: "https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?q=80&w=2070&auto=format&fit=crop", 
  },
  {
    id: 1,
    img: "/images/restaurant.webp", 
  },
  {
    id: 2,
    img: "https://images.unsplash.com/photo-1510812431401-41d2bd2722f3?q=80&w=2070&auto=format&fit=crop", 
  },
];

// Easing: Etwas direkter als vorher, aber immer noch weich am Ende
const DIRECT_EASE: [number, number, number, number] = [0.25, 1, 0.5, 1];

const fadeInUp: Variants = {
    hidden: { y: 20, opacity: 0 },
    visible: { 
        y: 0, 
        opacity: 1, 
        transition: { duration: 0.8, ease: DIRECT_EASE } 
    }
};

export default function Culinary() {
  const { t } = useTranslation();
  const containerRef = useRef<HTMLDivElement>(null);
  const [activeIndex, setActiveIndex] = useState(0);

  // Scroll Progress des gesamten 300vh Containers messen
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"],
  });

  useEffect(() => {
    const unsubscribe = scrollYProgress.on("change", (latest) => {
      // Aufteilung des Scrollwegs in 3 Abschnitte
      if (latest < 0.33) setActiveIndex(0);
      else if (latest < 0.66) setActiveIndex(1);
      else setActiveIndex(2);
    });
    return () => unsubscribe();
  }, [scrollYProgress]);

  return (
    // Container ist 3x so hoch wie der Screen, damit wir "Scrollraum" haben
    <section ref={containerRef} className="relative h-[300vh] bg-white dark:bg-background">
      
      {/* Sticky Wrapper */}
      <div className="sticky top-0 h-screen overflow-hidden flex flex-col justify-center">
        
        <div className="container mx-auto px-6 md:px-12 flex flex-col md:flex-row items-center h-full">
            
            {/* --- LINKE SEITE (TEXT) --- */}
            <div className="w-full md:w-1/2 relative z-10 flex flex-col justify-center h-full md:pr-12">
                
                {/* Statischer Header (Initial animiert) */}
                <motion.div 
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true }}
                    variants={fadeInUp}
                    className="mb-12 md:mb-16"
                >
                    <div className="flex items-center gap-4 mb-6">
                        <span className="h-px w-12 bg-secondary"></span>
                        <span className="text-xs uppercase tracking-[0.25em] text-muted-foreground">
                            {t('culinary.label')}
                        </span>
                    </div>
                    <h2 className="font-serif text-5xl md:text-7xl leading-tight text-foreground whitespace-pre-line">
                        {t('culinary.title')}
                    </h2>
                </motion.div>

                {/* Wechselnder Content Bereich */}
                <div className="relative h-48 w-full"> 
                    <AnimatePresence mode="wait">
                        <motion.div
                            key={activeIndex}
                            // Startet leicht versetzt (15px) für Bewegungseffekt
                            initial={{ opacity: 0, y: 15 }}
                            // Endet an Ort und Stelle
                            animate={{ opacity: 1, y: 0 }}
                            // Blendet beim Gehen leicht nach oben aus (-15px)
                            exit={{ opacity: 0, y: -15 }}
                            // DURATION REDUZIERT: 0.8 -> 0.5s für direkteres Feedback
                            transition={{ duration: 0.5, ease: "easeOut" }}
                            className="absolute top-0 left-0 max-w-md"
                        >
                            <h3 className="text-3xl md:text-4xl font-serif text-foreground mb-6 transition-colors">
                                {t(`culinary.items.${activeIndex}.headline`)}
                            </h3>
                            <p className="text-lg text-muted-foreground font-light leading-relaxed">
                                {t(`culinary.items.${activeIndex}.desc`)}
                            </p>
                        </motion.div>
                    </AnimatePresence>
                </div>

            </div>


            {/* --- RECHTE SEITE (BILDER) --- */}
            <div className="hidden md:flex w-1/2 h-full items-center justify-center pl-16">
                <div className="relative w-[80%] aspect-[3/4] overflow-hidden rounded-sm bg-stone-100 dark:bg-stone-900 shadow-2xl">
                    
                    {items.map((item, index) => (
                        <motion.div
                            key={item.id}
                            className="absolute inset-0 w-full h-full"
                            initial={{ opacity: 0 }}
                            animate={{ 
                                opacity: activeIndex === index ? 1 : 0,
                                // Scale Effekt etwas reduziert für weniger Unruhe
                                scale: activeIndex === index ? 1 : 1.05,
                                zIndex: activeIndex === index ? 10 : 0
                            }}
                            // Auch hier: Schnellerer Übergang (0.8s) statt 1.4s
                            transition={{ duration: 0.8, ease: "easeInOut" }}
                        >
                            <div className="absolute inset-0 bg-black/10 z-10 mix-blend-multiply pointer-events-none" />
                            <img 
                                src={item.img} 
                                alt="Culinary Detail" 
                                className="w-full h-full object-cover"
                            />
                        </motion.div>
                    ))}

                </div>
            </div>

        </div>
      </div>
    </section>
  );
}