import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { useTranslation } from "react-i18next";
// 'cn' Import entfernt, da nicht genutzt

export default function Philosophy() {
  const { t } = useTranslation();
  const containerRef = useRef(null);

  // Parallax Logic
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"],
  });

  const y1 = useTransform(scrollYProgress, [0, 1], [0, -100]); 
  const y2 = useTransform(scrollYProgress, [0, 1], [0, 100]);

  return (
    <section 
        ref={containerRef} 
        className="relative py-24 md:py-40 bg-background overflow-hidden"
    >
      <div className="container mx-auto px-6 md:px-12">
        
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12 md:gap-24">
            
            {/* LEFT COLUMN: Sticky Headline */}
            <div className="md:col-span-5 relative">
                <div className="md:sticky md:top-32 space-y-8">
                    <motion.div 
                        initial={{ opacity: 0, x: -20 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.8 }}
                        viewport={{ once: true }}
                        className="flex items-center gap-4"
                    >
                        <span className="h-px w-12 bg-secondary"></span>
                        <span className="text-xs uppercase tracking-[0.2em] text-muted-foreground">
                            {t('philosophy.label')}
                        </span>
                    </motion.div>

                    <motion.h2 
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8, delay: 0.2 }}
                        viewport={{ once: true }}
                        className="font-serif text-4xl md:text-6xl leading-tight text-foreground whitespace-pre-line"
                    >
                        {t('philosophy.headline')}
                    </motion.h2>

                    {/* Decorative Image Left */}
                    <motion.div 
                        style={{ y: y2 }} // Parallax Down
                        className="hidden md:block w-full aspect-[3/4] mt-12 overflow-hidden rounded-sm"
                    >
                         <img 
                            src="/images/morning.webp" 
                            alt="Detail Art" 
                            className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-700"
                         />
                    </motion.div>
                </div>
            </div>

            {/* RIGHT COLUMN: Scrolling Text & Images */}
            <div className="md:col-span-7 space-y-24 md:space-y-32 md:pt-20">
                
                {/* Text Block 1 */}
                <motion.p 
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8 }}
                    viewport={{ once: true }}
                    className="text-lg md:text-xl font-light leading-relaxed text-muted-foreground max-w-lg"
                >
                    {t('philosophy.text_1')}
                </motion.p>

                {/* Parallax Image Right */}
                <motion.div 
                    style={{ y: y1 }} // Parallax Up
                    className="w-full md:w-[90%] ml-auto aspect-video overflow-hidden rounded-sm shadow-xl"
                >
                    <img 
                        src="/images/relax.webp" 
                        alt="Interior Architecture" 
                        className="w-full h-full object-cover scale-110"
                    />
                </motion.div>

                 {/* Text Block 2 */}
                 <div className="flex flex-col md:flex-row gap-8 items-start">
                    <span className="font-serif text-6xl text-secondary/20">"</span>
                    <div>
                        <motion.p 
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.8 }}
                            viewport={{ once: true }}
                            className="text-lg md:text-xl font-light leading-relaxed text-muted-foreground mb-8"
                        >
                            {t('philosophy.text_2')}
                        </motion.p>
                        <p className="font-serif text-xl italic text-foreground">
                            {t('philosophy.quote')}
                        </p>
                    </div>
                 </div>

            </div>

        </div>
      </div>
    </section>
  );
}