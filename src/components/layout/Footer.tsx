import { useTranslation } from "react-i18next";
import { Instagram, Facebook, Mail } from "lucide-react";
import { Link } from "react-router-dom";

export default function Footer() {
  const { t } = useTranslation();

  return (
    // FOOTER CONTAINER
    // Light Mode: bg-stone-100 (helles grau/beige), Text dunkel
    // Dark Mode: bg-stone-950 (fast schwarz), Text hell
    <footer className="bg-stone-100 dark:bg-stone-950 text-stone-900 dark:text-stone-200 py-20 md:py-32 border-t border-stone-200 dark:border-stone-800 transition-colors duration-500">
      
      <div className="container mx-auto px-6 md:px-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 md:gap-8 items-start">
            
            {/* 1. BRAND & ADDRESS */}
            <div className="md:col-span-1 space-y-6">
                <Link to="/" className="block">
                    <span className="font-serif text-3xl font-bold tracking-tight">Alfiera</span>
                </Link>
                <p className="text-sm leading-relaxed text-muted-foreground whitespace-pre-line">
                    {t('footer.address')}
                </p>
                <div className="flex gap-4 pt-2">
                    <SocialLink icon={<Instagram className="w-4 h-4" />} />
                    <SocialLink icon={<Facebook className="w-4 h-4" />} />
                    <SocialLink icon={<Mail className="w-4 h-4" />} />
                </div>
            </div>

            {/* 2. NAVIGATION (Sitemap) */}
            <div className="md:col-span-1 flex flex-col gap-3 text-sm">
                <span className="text-xs uppercase tracking-widest text-muted-foreground mb-4 font-bold">Explore</span>
                <Link to="/rooms" className="hover:text-secondary transition-colors">Rooms & Suites</Link>
                <Link to="/dining" className="hover:text-secondary transition-colors">Culinary</Link>
                <Link to="/spa" className="hover:text-secondary transition-colors">Wellness & Spa</Link>
                <Link to="/experiences" className="hover:text-secondary transition-colors">Experiences</Link>
            </div>

             {/* 3. LEGAL / INFO */}
             <div className="md:col-span-1 flex flex-col gap-3 text-sm">
                <span className="text-xs uppercase tracking-widest text-muted-foreground mb-4 font-bold">Info</span>
                <Link to="/contact" className="hover:text-secondary transition-colors">Contact</Link>
                <Link to="/impressum" className="hover:text-secondary transition-colors">{t('footer.impressum')}</Link>
                <Link to="/privacy" className="hover:text-secondary transition-colors">{t('footer.privacy')}</Link>
            </div>

            {/* 4. CTA ACTION (Button Style wie Navbar) */}
            <div className="md:col-span-1 flex flex-col items-start md:items-end gap-6">
                <span className="text-xs uppercase tracking-widest text-muted-foreground hidden md:block">
                    {t('footer.location')}
                </span>
                
                {/* DER NAVBAR BUTTON STYLE */}
                <button className="bg-foreground text-background hover:bg-secondary hover:text-secondary-foreground px-8 py-4 rounded-full text-xs uppercase tracking-[0.15em] font-bold transition-all duration-300 shadow-lg hover:shadow-xl w-full md:w-auto">
                    {t('footer.book_btn')}
                </button>
            </div>

        </div>

        {/* BOTTOM BAR */}
        <div className="mt-20 pt-8 border-t border-stone-200 dark:border-stone-800 flex flex-col md:flex-row justify-between items-center text-[10px] uppercase tracking-wider text-muted-foreground">
            <span>{t('footer.rights')}</span>
            <span className="mt-2 md:mt-0 font-mono">Designed for Luxury.</span>
        </div>
      </div>
    </footer>
  );
}

function SocialLink({ icon }: { icon: React.ReactNode }) {
    return (
        <a href="#" className="w-8 h-8 rounded-full border border-stone-300 dark:border-stone-700 flex items-center justify-center text-muted-foreground hover:bg-foreground hover:text-background hover:border-foreground transition-all duration-300">
            {icon}
        </a>
    )
}