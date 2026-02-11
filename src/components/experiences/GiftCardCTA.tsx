import { useTranslation } from "react-i18next";
import { Gift } from "lucide-react";

export default function GiftCardCTA() {
    const { t } = useTranslation();

    return (
        <section className="container mx-auto px-6 md:px-12 mb-32">
            <div className="bg-stone-50 dark:bg-stone-900 rounded-sm p-12 md:p-24 text-center relative overflow-hidden transition-colors duration-500">
                {/* Decorative BG Icon */}
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 opacity-[0.03] pointer-events-none text-foreground">
                    <Gift className="w-96 h-96" />
                </div>

                <div className="relative z-10 max-w-2xl mx-auto space-y-6">
                    <span className="text-xs font-mono uppercase tracking-widest text-secondary">
                        The Perfect Gift
                    </span>
                    <h2 className="font-serif text-4xl md:text-5xl text-foreground">
                        {t('experiences_page.giftcard.title')}
                    </h2>
                    <p className="text-lg text-muted-foreground font-light leading-relaxed">
                        {t('experiences_page.giftcard.desc')}
                    </p>
                    <div className="pt-6">
                        <button className="bg-foreground text-background px-10 py-4 rounded-full uppercase tracking-widest text-xs font-bold hover:bg-secondary hover:text-secondary-foreground transition-all shadow-lg hover:shadow-xl">
                            {t('experiences_page.giftcard.btn')}
                        </button>
                    </div>
                </div>
            </div>
        </section>
    );
}