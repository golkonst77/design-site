import { Link } from "react-router-dom";
import { Mail, Phone, MapPin, Instagram, Facebook, Youtube } from "lucide-react";

const Footer = () => {
  return (
    <footer className="text-white py-16" style={{ backgroundColor: 'hsl(210, 22%, 24%)', padding: '60px 40px 30px' }}>
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
          {/* Company Info */}
          <div>
            <h3 className="text-2xl font-heading font-bold mb-4">VPROEKTE</h3>
            <p className="mb-6 leading-relaxed" style={{ color: 'hsl(192, 15%, 94%)', opacity: 0.9 }}>
              Премиальная студия дизайна интерьеров. Создаем уникальные
              пространства с 2012 года.
            </p>
            <div className="flex gap-4">
              <a
                href="#"
                className="w-10 h-10 rounded-full bg-white/10 hover:bg-accent flex items-center justify-center transition-smooth"
              >
                <Instagram className="w-5 h-5" />
              </a>
              <a
                href="#"
                className="w-10 h-10 rounded-full bg-white/10 hover:bg-accent flex items-center justify-center transition-smooth"
              >
                <Facebook className="w-5 h-5" />
              </a>
              <a
                href="#"
                className="w-10 h-10 rounded-full bg-white/10 hover:bg-accent flex items-center justify-center transition-smooth"
              >
                <Youtube className="w-5 h-5" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-heading font-bold text-lg mb-4">Навигация</h4>
            <ul className="space-y-3">
              <li>
                <Link
                  to="/"
                  className="text-white/70 hover:text-white transition-smooth"
                >
                  Главная
                </Link>
              </li>
              <li>
                <Link
                  to="/portfolio"
                  className="text-white/70 hover:text-white transition-smooth"
                >
                  Портфолио
                </Link>
              </li>
              <li>
                <Link
                  to="/services"
                  className="text-white/70 hover:text-white transition-smooth"
                >
                  Услуги
                </Link>
              </li>
              <li>
                <Link
                  to="/about"
                  className="text-white/70 hover:text-white transition-smooth"
                >
                  О нас
                </Link>
              </li>
              <li>
                <Link
                  to="/contact"
                  className="text-white/70 hover:text-white transition-smooth"
                >
                  Контакты
                </Link>
              </li>
            </ul>
          </div>

          {/* Services */}
          <div>
            <h4 className="font-heading font-bold text-lg mb-4">Услуги</h4>
            <ul className="space-y-3">
              <li className="text-white/70">Дизайн-проект</li>
              <li className="text-white/70">3D визуализация</li>
              <li className="text-white/70">Комплектация</li>
              <li className="text-white/70">Авторский надзор</li>
              <li className="text-white/70">Консультации</li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="font-heading font-bold text-lg mb-4">Контакты</h4>
            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <MapPin className="w-5 h-5 text-accent mt-1 flex-shrink-0" />
                <span className="text-white/70">
                  Москва, ул. Примерная, д. 1
                </span>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="w-5 h-5 text-accent flex-shrink-0" />
                <a
                  href="tel:+79999999999"
                  className="text-white/70 hover:text-white transition-smooth"
                >
                  +7 (999) 999-99-99
                </a>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="w-5 h-5 text-accent flex-shrink-0" />
                <a
                  href="mailto:info@vproekte.ru"
                  className="text-white/70 hover:text-white transition-smooth"
                >
                  info@vproekte.ru
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-white/10 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-white/60 text-sm">
            © 2024 VPROEKTE. Все права защищены.
          </p>
          <div className="flex gap-6">
            <Link
              to="#"
              className="text-white/60 hover:text-white text-sm transition-smooth"
            >
              Политика конфиденциальности
            </Link>
            <Link
              to="#"
              className="text-white/60 hover:text-white text-sm transition-smooth"
            >
              Договор оферты
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
