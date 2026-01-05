import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import Portfolio from "@/components/Portfolio";
import FirebasePortfolio from "@/components/FirebasePortfolio";

const PortfolioPage = () => {
  return (
    <div className="min-h-screen">
      <Navbar />
      <div className="pt-20">
        <div className="bg-primary text-white py-20">
          <div className="container mx-auto px-4 text-center">
            <h1 className="text-5xl md:text-6xl font-heading font-bold mb-4">
              Портфолио
            </h1>
            <p className="text-xl text-white/80 max-w-2xl mx-auto">
              Более 50 реализованных проектов премиум-класса
            </p>
          </div>
        </div>
        <Portfolio />
        
        {/* Firebase Projects */}
        <div className="bg-muted py-8">
          <div className="container mx-auto px-4 text-center">
            <h2 className="text-3xl font-heading font-bold text-primary mb-2">
              Проекты из админ-панели
            </h2>
            <p className="text-muted-foreground">
              Управляемые через Firebase
            </p>
          </div>
        </div>
        <FirebasePortfolio />
      </div>
      <Footer />
    </div>
  );
};

export default PortfolioPage;
