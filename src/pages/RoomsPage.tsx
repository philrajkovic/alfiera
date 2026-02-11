import { useTranslation } from "react-i18next";
import { motion } from "framer-motion";
import Footer from "../components/layout/Footer";
import RoomItem from "../components/rooms/RoomItem"; // IMPORT

// Room Data (Verwendung der neuen lokalen Bilder wird empfohlen!)
const roomsData = [
  {
    id: "suite",
    // img: "/images/room-suite.jpg", // Empfohlen: Lokaler Pfad
    img: "/images/suite.webp",
    amenities: ["view", "bath", "king", "wifi"]
  },
  {
    id: "terrace",
    // img: "/images/room-terrace.jpg", // Empfohlen: Lokaler Pfad
    img: "/images/doubleroom.webp",
    amenities: ["balcony", "king", "wifi"]
  },
  {
    id: "panorama",
    // img: "/images/room-bath.jpg", // Empfohlen: Lokaler Pfad
    img: "/images/juniorsuite.webp",
    amenities: ["sun", "king", "wifi"]
  },
  {
    id: "double",
    // img: "/images/vertical-balcony.jpg", // Evtl. nicht ideal, da horizontaler container
    img: "/images/rooms.webp",
    amenities: ["wifi", "bath"]
  }
];

export default function RoomsPage() {
  const { t } = useTranslation();

  return (
    <div className="w-full bg-background min-h-screen flex flex-col pt-32 transition-colors duration-500">
        
        {/* PAGE HEADER */}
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
                        Hotel Alfiera
                    </span>
                </div>
                <h1 className="font-serif text-6xl md:text-8xl text-foreground mb-6">
                    {t('rooms_page.title')}
                </h1>
                <p className="text-xl md:text-2xl text-muted-foreground font-light max-w-2xl">
                    {t('rooms_page.subtitle')}
                </p>
            </motion.div>
        </div>

        {/* ROOM LIST */}
        <div className="flex flex-col gap-32 md:gap-40 pb-32">
            {roomsData.map((room, index) => (
                <RoomItem key={room.id} room={room} index={index} />
            ))}
        </div>

        <Footer />
    </div>
  );
}