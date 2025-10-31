import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import Contact from "@/components/Contact";
import { MapPin, Phone, Mail, Clock } from "lucide-react";

const ContactPage = () => {
  return (
    <div className="min-h-screen">
      <Navbar />
      <div className="pt-20">
        {/* Hero */}
        <div className="bg-primary text-white py-20">
          <div className="container mx-auto px-4 text-center">
            <h1 className="text-5xl md:text-6xl font-heading font-bold mb-4">
              Контакты
            </h1>
            <p className="text-xl text-white/80 max-w-2xl mx-auto">
              Свяжитесь с нами удобным способом
            </p>
          </div>
        </div>

        {/* Contact Info */}
        <section className="py-20 bg-background">
          <div className="container mx-auto px-4">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-16">
              <div className="text-center">
                <div className="w-16 h-16 rounded-full bg-accent/10 flex items-center justify-center mx-auto mb-4">
                  <MapPin className="w-8 h-8 text-accent" />
                </div>
                <h3 className="font-heading font-bold text-primary mb-2">
                  Адрес
                </h3>
                <p className="text-muted-foreground">
                  Москва, ул. Примерная, д. 1
                </p>
              </div>

              <div className="text-center">
                <div className="w-16 h-16 rounded-full bg-accent/10 flex items-center justify-center mx-auto mb-4">
                  <Phone className="w-8 h-8 text-accent" />
                </div>
                <h3 className="font-heading font-bold text-primary mb-2">
                  Телефон
                </h3>
                <p className="text-muted-foreground">+7 (999) 999-99-99</p>
              </div>

              <div className="text-center">
                <div className="w-16 h-16 rounded-full bg-accent/10 flex items-center justify-center mx-auto mb-4">
                  <Mail className="w-8 h-8 text-accent" />
                </div>
                <h3 className="font-heading font-bold text-primary mb-2">
                  Email
                </h3>
                <p className="text-muted-foreground">info@vproekte.ru</p>
              </div>

              <div className="text-center">
                <div className="w-16 h-16 rounded-full bg-accent/10 flex items-center justify-center mx-auto mb-4">
                  <Clock className="w-8 h-8 text-accent" />
                </div>
                <h3 className="font-heading font-bold text-primary mb-2">
                  Время работы
                </h3>
                <p className="text-muted-foreground">Пн-Пт: 10:00 - 19:00</p>
              </div>
            </div>
          </div>
        </section>

        <Contact />
      </div>
      <Footer />
    </div>
  );
};

export default ContactPage;
