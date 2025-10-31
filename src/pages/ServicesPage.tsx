import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import Services from "@/components/Services";

const ServicesPage = () => {
  return (
    <div className="min-h-screen">
      <Navbar />
      <div className="pt-20">
        <div className="bg-primary text-white py-20">
          <div className="container mx-auto px-4 text-center">
            <h1 className="text-5xl md:text-6xl font-heading font-bold mb-4">
              Наши услуги
            </h1>
            <p className="text-xl text-white/80 max-w-2xl mx-auto">
              Полный цикл работ от концепции до реализации
            </p>
          </div>
        </div>
        <Services />
      </div>
      <Footer />
    </div>
  );
};

export default ServicesPage;
