import { motion } from "framer-motion";
import { useTranslation } from "react-i18next";
import { ArrowRight, Wind, Star, Ticket } from "lucide-react";

// Daten hier oder als Props übergeben
const vouchers = [
    {
        id: "0",
        // Empfehlung: Lokales Bild nutzen: src="/images/voucher-heli.jpg"
        img: "/images/voucher.webp", 
        icon: Wind
    },
    {
        id: "1",
         // Empfehlung: Lokales Bild nutzen: src="/images/voucher-spa.jpg"
        img: "/images/spa.webp", 
        icon: Star
    },
    {
        id: "2",
         // Empfehlung: Lokales Bild nutzen: src="/images/voucher-dinner.jpg"
        img: "/images/restaurant.webp", 
        icon: Ticket
    }
];

export default function VoucherGrid() {
    const { t } = useTranslation();

    return (
        <section className="container mx-auto px-6 md:px-12 mb-32 md:mb-48">
            <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-6">
                <h2 className="font-serif text-4xl md:text-5xl text-foreground">
                    {t('experiences_page.vouchers.title')}
                </h2>
                <span className="hidden md:block h-px flex-grow mx-12 bg-border"></span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-12">
                {vouchers.map((item, index) => {
                    const Icon = item.icon;
                    return (
                        <motion.div 
                            key={index}
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.5, delay: index * 0.1 }}
                            viewport={{ once: true }}
                            className="group cursor-pointer"
                        >
                            <div className="aspect-[4/3] overflow-hidden rounded-sm mb-6 relative bg-stone-100 dark:bg-stone-900">
                                {/* Overlay */}
                                <div className="absolute inset-0 bg-black/20 group-hover:bg-black/0 transition-all duration-500 z-10" />
                                <img 
                                    src={item.img} 
                                    alt={t(`experiences_page.vouchers.items.${index}.title`)}
                                    className="w-full h-full object-cover transition-transform duration-[1.5s] group-hover:scale-105"
                                />
                                <div className="absolute top-4 right-4 bg-white/90 backdrop-blur p-2 rounded-full z-20 opacity-0 group-hover:opacity-100 transition-opacity transform translate-y-2 group-hover:translate-y-0">
                                    <ArrowRight className="w-4 h-4 text-stone-900" />
                                </div>
                            </div>

                            <div className="space-y-2">
                                <div className="flex justify-between items-center">
                                    <h3 className="font-serif text-2xl text-foreground group-hover:text-secondary transition-colors">
                                        {t(`experiences_page.vouchers.items.${index}.title`)}
                                    </h3>
                                    <Icon className="w-4 h-4 text-muted-foreground" />
                                </div>
                                <p className="text-sm text-muted-foreground line-clamp-2 h-10 leading-relaxed">
                                    {t(`experiences_page.vouchers.items.${index}.desc`)}
                                </p>
                                <div className="pt-4 flex justify-between items-center border-t border-border mt-4">
                                    <span className="font-mono text-xs text-foreground font-bold">
                                        {t(`experiences_page.vouchers.items.${index}.price`)}
                                    </span>
                                    <span className="text-[10px] uppercase tracking-widest text-secondary font-bold opacity-0 group-hover:opacity-100 transition-opacity">
                                        {t('experiences_page.vouchers.buy_btn')}
                                    </span>
                                </div>
                            </div>
                        </motion.div>
                    )
                })}
            </div>
        </section>
    );
}