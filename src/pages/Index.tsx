import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Channel from "@/components/Channel";
import Legends from "@/components/Legends";
import Servers from "@/components/Servers";
import Footer from "@/components/Footer";

const Index = () => {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <main>
        <Hero />
        <Channel />
        <Legends />
        <Servers />
      </main>
      <Footer />
    </div>
  );
};

export default Index;
