import Hero from "../components/home/Hero";
import Philosophy from "../components/home/Philosophy";
import RoomsShowcase from "../components/home/RoomsShowcase";
import Culinary from "../components/home/Culinary";
import SpaTeaser from "../components/home/SpaTeaser"; // NEU
import Footer from "../components/layout/Footer"; // NEU (Globaler Footer)

export default function HomePage() {
  return (
    <div className="flex flex-col w-full"> 
      
      <Hero />
      <Philosophy />
      <RoomsShowcase />
      <Culinary />
      
      {/* 1. Spa Section mit Voucher Action */}
      <SpaTeaser />
      
      {/* 2. Globaler Footer (Light/Dark kompatibel) */}
      <Footer />
      
    </div>
  );
}