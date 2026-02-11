import { useRef, useState, useEffect } from "react";
import { useTranslation } from "react-i18next";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { motion, useMotionValue, animate, type Variants, type Easing } from "framer-motion";

const rooms = [
  {
    id: "0",
    img: "/images/doubleroom.webp",
  },
  {
    id: "1",
    img: "/images/juniorsuite.webp",
  },
  {
    id: "2",
    img: "/images/suite.webp",
  },
  {
    id: "3", // "View All" Slide
    img: "/images/rooms.webp",
    isLast: true
  }
];

// Easing: "Vogue" Style – startet schnell, endet extrem sanft und langsam
const VOGUE_EASE: Easing = [0.25, 1, 0.5, 1];

// 1. Header: Sehr subtil
const headerVariants: Variants = {
    hidden: { y: 20, opacity: 0 },
    visible: { 
        y: 0, 
        opacity: 1,
        transition: { 
            duration: 1.2, 
            ease: VOGUE_EASE 
        }
    }
};

// 2. Die einzelnen Cards: Spielerisch versetzt
const cardVariants: Variants = {
    hidden: { 
        y: 40, 
        opacity: 0,
        scale: 0.96 // "Breathing" Start
    },
    visible: (i: number) => ({
        y: 0, 
        opacity: 1,
        scale: 1,
        transition: { 
            duration: 1.4, 
            ease: VOGUE_EASE,
            delay: i * 0.15 // Staggering: Jede Karte kommt 0.15s später
        }
    })
};

export default function RoomsShowcase() {
  const { t } = useTranslation();
  
  // CONTAINER REFS
  const containerRef = useRef<HTMLDivElement>(null);
  const [containerWidth, setContainerWidth] = useState(0);
  const [contentWidth, setContentWidth] = useState(0);

  // MOTION VALUES
  const x = useMotionValue(0);
  const [currentIndex, setCurrentIndex] = useState(0);

  // Dimensionen messen
  useEffect(() => {
    const updateDimensions = () => {
      if (containerRef.current) {
        setContainerWidth(containerRef.current.offsetWidth);
        
        const isMobile = window.innerWidth < 768;
        const gap = 24; 
        const slideWidth = isMobile 
            ? window.innerWidth * 0.85 
            : window.innerWidth * 0.45;
        
        const total = (slideWidth + gap) * rooms.length + (isMobile ? 24 : 48); 
        setContentWidth(total);
      }
    };

    updateDimensions();
    window.addEventListener("resize", updateDimensions);
    return () => window.removeEventListener("resize", updateDimensions);
  }, []);


  // Scroll Logic
  const scrollToIndex = (index: number) => {
    const isMobile = window.innerWidth < 768;
    const gap = 24;
    const slideWidth = isMobile ? window.innerWidth * 0.85 : window.innerWidth * 0.45;
    
    let newX = -(index * (slideWidth + gap));
    
    const maxScroll = -(contentWidth - containerWidth);
    if (newX > 0) newX = 0;
    if (newX < maxScroll) newX = maxScroll;

    animate(x, newX, {
        type: "spring",
        stiffness: 200, // Etwas weicher als vorher (300 -> 200)
        damping: 40,    // Mehr Dämpfung für "Heavy Luxury" Feel
    });
    setCurrentIndex(index);
  };

  const handleNext = () => {
      if (currentIndex < rooms.length - 1) scrollToIndex(currentIndex + 1);
  };

  const handlePrev = () => {
      if (currentIndex > 0) scrollToIndex(currentIndex - 1);
  };

  const handleDragEnd = () => {
    const currentX = x.get();
    const isMobile = window.innerWidth < 768;
    const gap = 24;
    const slideWidth = isMobile ? window.innerWidth * 0.85 : window.innerWidth * 0.45;
    const itemFullWidth = slideWidth + gap;

    let targetIndex = Math.round(-currentX / itemFullWidth);

    if (targetIndex < 0) targetIndex = 0;
    if (targetIndex > rooms.length - 1) targetIndex = rooms.length - 1;

    scrollToIndex(targetIndex);
  };

  return (
    <section className="py-24 md:py-40 bg-background border-t border-border/40 overflow-hidden">
      
      {/* HEADER SECTION */}
      <motion.div 
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-100px" }}
        className="container mx-auto px-6 md:px-12 mb-16 md:mb-24 flex flex-col md:flex-row md:items-end justify-between gap-8"
      >
        <div className="space-y-6">
            <motion.div variants={headerVariants} className="flex items-center gap-4">
                <span className="h-px w-8 bg-secondary"></span>
                <span className="text-xs uppercase tracking-[0.2em] text-muted-foreground">
                    {t('rooms_section.subtitle')}
                </span>
            </motion.div>
            
            <motion.h2 
                variants={headerVariants} 
                className="font-serif text-5xl md:text-7xl leading-tight text-foreground"
            >
                {t('rooms_section.title')}
            </motion.h2>
        </div>

        {/* Navigation Buttons - Fade in slightly delayed */}
        <motion.div 
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 1, delay: 0.5 }}
            viewport={{ once: true }}
            className="hidden md:flex gap-4"
        >
            <button 
                onClick={handlePrev}
                disabled={currentIndex === 0}
                className="w-14 h-14 rounded-full border border-border flex items-center justify-center hover:bg-foreground hover:text-background hover:border-foreground transition-all duration-300 disabled:opacity-20 disabled:hover:bg-transparent disabled:hover:text-foreground disabled:hover:border-border disabled:cursor-not-allowed"
            >
                <ArrowLeft className="w-5 h-5" />
            </button>
            <button 
                onClick={handleNext}
                disabled={currentIndex === rooms.length - 1}
                className="w-14 h-14 rounded-full border border-border flex items-center justify-center hover:bg-foreground hover:text-background hover:border-foreground transition-all duration-300 disabled:opacity-20 disabled:hover:bg-transparent disabled:hover:text-foreground disabled:hover:border-border disabled:cursor-not-allowed"
            >
                <ArrowRight className="w-5 h-5" />
            </button>
        </motion.div>
      </motion.div>

      {/* SLIDER SECTION */}
      <div 
        ref={containerRef} 
        className="w-full overflow-hidden cursor-default"
      >
        <motion.div 
            style={{ x }}
            drag="x"
            dragConstraints={{ 
                left: -(contentWidth - containerWidth), 
                right: 0 
            }}
            dragElastic={0.1}
            onDragEnd={handleDragEnd}
            className="flex gap-6 px-6 md:px-12 pb-12"
            
            // HIER STARTET DIE "WELLE"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-10%" }}
        >
            {rooms.map((room, index) => (
                <motion.div 
                    key={room.id} 
                    // Custom Prop für den Stagger Index übergeben
                    custom={index}
                    variants={cardVariants}
                    className="relative shrink-0 w-[85vw] md:w-[45vw] group"
                >
                    {/* Nummerierung - Leichtes Parallax/Delay Feeling durch separate Animation? 
                        Nein, wir lassen sie "mitfahren" für Stabilität, aber sie ist absolut positioniert.
                    */}
                    {!room.isLast && (
                        <span className="absolute -top-12 left-0 font-serif text-6xl md:text-8xl text-foreground/5 group-hover:text-foreground/10 transition-colors duration-500 z-10 select-none pointer-events-none">
                            0{index + 1}
                        </span>
                    )}

                    {/* Bild Container */}
                    <div className="relative aspect-[16/9] overflow-hidden rounded-sm bg-stone-100 dark:bg-stone-900 shadow-sm pointer-events-none select-none">
                        <div className="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition-colors duration-500 z-10" />
                        
                        <img
                            src={room.img}
                            draggable="false" 
                            alt={!room.isLast ? t(`rooms_section.items.${index}.name`) : "View All"}
                            className={`h-full w-full object-cover transition-transform duration-[1.5s] ease-out group-hover:scale-105 ${room.isLast ? 'grayscale' : ''}`}
                        />
                    </div>

                    {/* Text Infos - Sanftes Fade In */}
                    {!room.isLast ? (
                        <div className="mt-6 flex justify-between items-start border-b border-border pb-6 group-hover:border-foreground/30 transition-colors pointer-events-none select-none">
                            <div>
                                <h3 className="font-serif text-3xl md:text-4xl text-foreground group-hover:text-secondary transition-colors duration-300">
                                    {t(`rooms_section.items.${index}.name`)}
                                </h3>
                                <p className="text-muted-foreground font-light text-base mt-2 max-w-xs md:max-w-md line-clamp-2 leading-relaxed">
                                    {t(`rooms_section.items.${index}.desc`)}
                                </p>
                            </div>
                            <span className="text-[10px] font-mono border border-border px-3 py-1 rounded-full text-muted-foreground mt-2 whitespace-nowrap uppercase tracking-wider">
                                {t(`rooms_section.items.${index}.size`)}
                            </span>
                        </div>
                    ) : (
                        <div className="mt-6 flex items-center justify-between border-b border-border pb-6 group-hover:border-foreground transition-colors pointer-events-none select-none">
                            <h3 className="font-serif text-3xl md:text-4xl text-foreground">View All Rooms</h3>
                            <ArrowRight className="w-6 h-6 text-foreground group-hover:translate-x-2 transition-transform" />
                        </div>
                    )}
                </motion.div>
            ))}
        </motion.div>
      </div>

    </section>
  );
}