import { motion } from "framer-motion";
import { useTranslation } from "react-i18next";
import { ArrowRight, Wifi, Bath, Mountain, Bed, Sun } from "lucide-react";

// Helper Icon Map (kann auch in eine utils Datei ausgelagert werden, hier aber ok)
const iconMap: Record<string, any> = {
    wifi: Wifi,
    bath: Bath,
    view: Mountain,
    king: Bed,
    balcony: Sun,
    sun: Sun
};

interface RoomItemProps {
    room: {
        id: string;
        img: string;
        amenities: string[];
    };
    index: number;
}

export default function RoomItem({ room, index }: RoomItemProps) {
    const { t } = useTranslation();
    const isEven = index % 2 === 0;

    return (
        <section className="container mx-auto px-6 md:px-12">
            {/* Flex-Row-Reverse wenn ungerade, damit Text/Bild abwechseln */}
            <div className={`flex flex-col md:flex-row gap-12 md:gap-24 items-center ${!isEven ? 'md:flex-row-reverse' : ''}`}>
                
                {/* IMAGE SIDE */}
                <motion.div 
                    initial={{ opacity: 0, scale: 0.95 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.8 }}
                    viewport={{ once: true, margin: "-10%" }}
                    className="w-full md:w-3/5 aspect-[4/3] md:aspect-[16/10] overflow-hidden rounded-sm relative group shadow-lg"
                >
                    <img 
                        src={room.img} 
                        alt={t(`rooms_page.items.${index}.name`)} 
                        className="w-full h-full object-cover transition-transform duration-[1.5s] group-hover:scale-105"
                    />
                    {/* Price Tag Overlay */}
                    <div className="absolute bottom-0 left-0 bg-background/90 backdrop-blur-md px-6 py-4 border-tr-sm">
                        <span className="text-sm font-mono text-foreground">
                            {t(`rooms_page.items.${index}.price`)}
                        </span>
                    </div>
                </motion.div>

                {/* TEXT SIDE */}
                <motion.div 
                    initial={{ opacity: 0, x: isEven ? 30 : -30 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.8, delay: 0.2 }}
                    viewport={{ once: true, margin: "-10%" }}
                    className="w-full md:w-2/5 space-y-8"
                >
                    <div>
                        <h2 className="font-serif text-4xl md:text-5xl text-foreground mb-4">
                            {t(`rooms_page.items.${index}.name`)}
                        </h2>
                        <p className="text-muted-foreground leading-relaxed text-lg font-light">
                            {t(`rooms_page.items.${index}.desc`)}
                        </p>
                    </div>

                    {/* Amenities Grid */}
                    <div className="grid grid-cols-2 gap-y-4 gap-x-8 border-t border-border pt-6">
                        {room.amenities.map(am => {
                            const Icon = iconMap[am];
                            return (
                                <div key={am} className="flex items-center gap-3 text-sm text-muted-foreground/80">
                                    {Icon && <Icon className="w-4 h-4 stroke-1" />}
                                    <span>{t(`rooms_page.amenities.${am}`)}</span>
                                </div>
                            )
                        })}
                    </div>

                    {/* Actions */}
                    <div className="pt-6">
                        <button className="group flex items-center gap-4 bg-foreground text-background px-8 py-4 rounded-full uppercase tracking-widest text-xs font-bold hover:bg-secondary hover:text-secondary-foreground transition-all duration-300 shadow-md">
                            {t('rooms_page.book_btn')}
                            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                        </button>
                    </div>
                </motion.div>

            </div>
        </section>
    );
}