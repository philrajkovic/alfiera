import { useState, useEffect } from "react";
import { Menu, X } from "lucide-react";
import { useScroll } from "../../hooks/use-scroll";
import { cn } from "../../lib/utils";
import { ThemeToggle } from "../shared/ThemeToggle";
import { Link } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { motion, AnimatePresence } from "framer-motion";

export default function Navbar() {
  const { t, i18n } = useTranslation();
  const scrolled = useScroll(20);
  const [menuOpen, setMenuOpen] = useState(false);

  // SCROLL LOCK
  useEffect(() => {
    if (menuOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => { document.body.style.overflow = 'unset'; };
  }, [menuOpen]);

  const toggleLanguage = () => {
    const nextLang = i18n.language === 'en' ? 'de' : (i18n.language === 'de' ? 'it' : 'en');
    i18n.changeLanguage(nextLang);
  };

  const navLinks = [
    { name: t('nav.rooms'), href: "/rooms" },
    { name: t('nav.dining'), href: "/dining" },
    { name: t('nav.spa'), href: "/spa" },
    { name: t('nav.experiences'), href: "/experiences" },
  ];

  return (
    <>
      <header
        className={cn(
          "fixed top-0 w-full z-[60] transition-all duration-500 ease-out",
          menuOpen 
            ? "bg-transparent py-5 md:py-8 border-transparent" 
            : scrolled 
              ? "bg-background/90 backdrop-blur-md border-b border-border/50 py-3 md:py-4"
              : "bg-transparent py-5 md:py-8 border-transparent"
        )}
      >
        <div className="container mx-auto px-6 md:px-12 flex justify-between md:grid md:grid-cols-3 items-center relative z-[70]">
          
          {/* LEFT: Menu Trigger */}
          <div className="flex items-center justify-start gap-6">
            <button 
              onClick={() => setMenuOpen(!menuOpen)}
              className="flex items-center gap-3 group focus:outline-none"
              aria-label="Menu"
            >
              <div className="relative w-8 h-8 flex items-center justify-center rounded-full border border-transparent group-hover:border-border transition-colors duration-300">
                <AnimatePresence mode="wait">
                  {menuOpen ? (
                      <motion.div key="close" initial={{ rotate: -90, opacity: 0 }} animate={{ rotate: 0, opacity: 1 }} exit={{ rotate: 90, opacity: 0 }}>
                        <X className="w-5 h-5 text-foreground" />
                      </motion.div>
                  ) : (
                    <motion.div key="menu" initial={{ rotate: 0, opacity: 1 }} animate={{ rotate: 0, opacity: 1 }} exit={{ rotate: -90, opacity: 0 }}>
                        <Menu className="w-6 h-6 text-foreground" />
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
              <span className="text-xs uppercase tracking-[0.2em] font-medium hidden md:block text-foreground group-hover:text-secondary transition-colors">
                {menuOpen ? "Close" : "Menu"}
              </span>
            </button>

            <button onClick={toggleLanguage} className={cn(
                "text-xs uppercase tracking-widest font-medium text-foreground/70 hover:text-foreground transition-colors hidden md:block",
                menuOpen && "opacity-0 pointer-events-none" 
            )}>
               {i18n.language.split('-')[0]}
            </button>
          </div>

          {/* CENTER: Logo */}
          <div className="flex justify-center absolute left-1/2 -translate-x-1/2 md:relative md:left-auto md:translate-x-0">
            <Link to="/" onClick={() => setMenuOpen(false)}>
              <span className={cn(
                "font-serif font-bold tracking-tight text-foreground transition-all duration-500",
                scrolled || menuOpen ? "text-xl md:text-2xl" : "text-2xl md:text-3xl"
              )}>
                Alfiera
              </span>
            </Link>
          </div>

          {/* RIGHT: Actions */}
          <div className="flex justify-end items-center gap-4">
            <div className={cn("hidden md:block transition-opacity duration-300", menuOpen && "opacity-0 pointer-events-none")}>
                 <ThemeToggle />
            </div>
            
            <button className={cn(
                "bg-foreground text-background hover:bg-secondary hover:text-secondary-foreground px-5 py-2 md:px-6 md:py-2 rounded-full text-[10px] md:text-xs uppercase tracking-[0.15em] font-bold transition-all duration-300 shadow-md hover:shadow-lg",
                menuOpen && "bg-transparent text-foreground border border-foreground hover:bg-foreground hover:text-background"
            )}>
              {t('nav.book')}
            </button>
          </div>
        </div>
      </header>

      <AnimatePresence>
        {menuOpen && (
          <motion.div 
            initial={{ opacity: 0, clipPath: "circle(0% at 0% 0%)" }}
            animate={{ opacity: 1, clipPath: "circle(150% at 0% 0%)" }}
            exit={{ opacity: 0, clipPath: "circle(0% at 0% 0%)" }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            className="fixed inset-0 bg-white dark:bg-background text-foreground z-[55] flex flex-col justify-center items-center overflow-hidden"
          >
            <div className="absolute inset-0 opacity-[0.03] pointer-events-none flex items-center justify-center">
                 <span className="font-serif text-[20vw] md:text-[30vw] text-foreground leading-none">A</span>
            </div>

            <nav className="flex flex-col items-start space-y-2 md:space-y-4 p-4 relative z-10">
              {navLinks.map((link, i) => (
                <motion.div
                  key={link.href}
                  initial={{ opacity: 0, y: 50, skewY: 5 }}
                  animate={{ opacity: 1, y: 0, skewY: 0 }}
                  exit={{ opacity: 0, y: 20 }}
                  transition={{ delay: 0.1 + (i * 0.1), duration: 0.8, ease: "easeOut" }}
                  className="group relative"
                >
                  <Link
                    to={link.href}
                    onClick={() => setMenuOpen(false)}
                    /* group-hover:italic entfernt */
                    className="block font-serif text-5xl md:text-7xl lg:text-8xl text-stone-900 dark:text-stone-200 group-hover:text-secondary group-hover:translate-x-4 transition-all duration-500 ease-out"
                  >
                    {link.name}
                  </Link>
                </motion.div>
              ))}
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}