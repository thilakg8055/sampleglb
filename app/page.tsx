import Navbar from "@/components/Navbar/Navbar";
import Hero from "@/components/Hero/Hero";
import CarReveal from "@/components/CarReveal/CarReveal";
import Performance from "@/components/Performance/Performance";
import Exterior from "@/components/Exterior/Exterior";
import Interior from "@/components/Interior/Interior";
import Configurator from "@/components/Configurator/Configurator";
import Specs from "@/components/Specs/Specs";
import Booking from "@/components/Booking/Booking";
import Footer from "@/components/Footer/Footer";

export default function Home() {
  return (
    <main className="relative">
      <Navbar />
      <Hero />
      <CarReveal />
      <Performance />
      <Exterior />
      <Interior />
      <Configurator />
      <Specs />
      <Booking />
      <Footer />
    </main>
  );
}
