import { useTranslation } from "react-i18next";
import { motion } from "framer-motion";
import Footer from "../components/layout/Footer";

// Neue Komponenten importieren
import WaterSection from "../components/spa/WaterSection";
import HeatSection from "../components/spa/HeatSection";
import SignatureTreatment from "../components/spa/SignatureTreatment";
import MembershipSection from "../components/spa/MembershipSection";

export default function SpaPage() {
  const { t } = useTranslation();

  return (
    <div className="w-full bg-background min-h-screen flex flex-col pt-32 transition-colors duration-500">
        
        {/* 1. HEADER (Bleibt auf der Page) */}
        <div className="container mx-auto px-6 md:px-12 mb-20 md:mb-32">
            <motion.div
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8 }}
                className="max-w-4xl"
            >
                <div className="flex items-center gap-4 mb-6">
                    <span className="h-px w-8 bg-secondary"></span>
                    <span className="text-xs uppercase tracking-[0.2em] text-muted-foreground">
                        Wellness & Retreat
                    </span>
                </div>
                <h1 className="font-serif text-6xl md:text-8xl text-foreground mb-8 leading-tight">
                    {t('spa_page.title')}
                </h1>
                <p className="text-xl md:text-2xl text-muted-foreground font-light max-w-2xl whitespace-pre-line leading-relaxed">
                    {t('spa_page.subtitle')}
                </p>
            </motion.div>
        </div>

        {/* 2. COMPONENT SECTIONS */}
        <WaterSection />
        
        <HeatSection />
        
        <SignatureTreatment />
        
        <MembershipSection />

        <Footer />
    </div>
  );
}