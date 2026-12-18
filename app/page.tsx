import Loader from "@/components/Loader";
import Hero from "@/components/Hero";
import Doors from "@/components/Doors";
import SelectedWork from "@/components/SelectedWork";
import Timeline from "@/components/Timeline";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <>
      <Loader />
      <main id="main">
        <Hero />
        <Doors />
        <SelectedWork />
        <Timeline />
      </main>
      <Footer />
    </>
  );
}
