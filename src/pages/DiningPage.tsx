import { useTranslation } from "react-i18next";
import { motion } from "framer-motion";
import Footer from "../components/layout/Footer";

// Neue Komponenten importieren
import BreakfastSection from "../components/dining/BreakfastSection";
import DinnerSection from "../components/dining/DinnerSection";
import WineSection from "../components/dining/WineSection";

export default function DiningPage() {
  const { t } = useTranslation();

  return (
    <div className="w-full bg-background min-h-screen flex flex-col pt-32 transition-colors duration-500">
        
        {/* 1. HEADER (Bleibt als Einleitung auf der Page) */}
        <div className="container mx-auto px-6 md:px-12 mb-24 md:mb-32">
            <motion.div
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8 }}
                className="max-w-4xl"
            >
                <div className="flex items-center gap-4 mb-6">
                    <span className="h-px w-8 bg-secondary"></span>
                    <span className="text-xs uppercase tracking-[0.2em] text-muted-foreground">
                        Restaurant & Bar
                    </span>
                </div>
                <h1 className="font-serif text-6xl md:text-8xl text-foreground mb-8 leading-tight">
                    {t('dining_page.title')}
                </h1>
                <p className="text-xl md:text-2xl text-muted-foreground font-light max-w-2xl whitespace-pre-line leading-relaxed">
                    {t('dining_page.subtitle')}
                </p>
            </motion.div>
        </div>

        {/* 2. COMPONENT SECTIONS */}
        <BreakfastSection />
        
        <DinnerSection />
        
        <WineSection />

        <Footer />
    </div>
  );
}