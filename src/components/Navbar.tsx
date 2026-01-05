import { useState, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import { Menu, X } from "lucide-react";
import { Button } from "@/components/ui/button";

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const location = useLocation();

  // Определяем, находимся ли мы на главной странице
  const isHomePage = location.pathname === "/";
  
  // Для не-главных страниц всегда показываем темное меню
  const shouldShowDarkNav = !isHomePage || isScrolled;

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { to: "/", label: "Главная" },
    { to: "/portfolio", label: "Портфолио" },
    { to: "/services", label: "Услуги" },
    { to: "/about", label: "О нас" },
    { to: "/contact", label: "Контакты" },
    { to: "/quiz", label: "Квиз" },
  ];

  const isActive = (path: string) => location.pathname === path;

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-smooth ${
        shouldShowDarkNav
          ? "bg-background shadow-[0_2px_10px_rgba(0,0,0,0.1)] border-b border-border"
          : "bg-transparent"
      }`}
      style={{ height: '80px' }}
    >
      <nav className="container mx-auto px-4 h-full flex items-center justify-between">
        {/* Logo */}
        <Link to="/" className="text-2xl font-heading font-bold transition-smooth hover:opacity-80" style={{ height: '40px', display: 'flex', alignItems: 'center' }}>
          <span className={shouldShowDarkNav ? "text-primary" : "text-white"}>VPROEKTE</span>
        </Link>

        {/* Desktop Navigation */}
        <div className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <Link
              key={link.to}
              to={link.to}
              className={`text-sm font-medium transition-smooth relative ${
                isActive(link.to)
                  ? shouldShowDarkNav
                    ? "text-primary"
                    : "text-white"
                  : shouldShowDarkNav
                  ? "text-muted-foreground hover:text-primary"
                  : "text-white/80 hover:text-white"
              }`}
            >
              {link.label}
              {isActive(link.to) && (
                <span className="absolute -bottom-1 left-0 right-0 h-0.5 bg-accent" />
              )}
            </Link>
          ))}
        </div>

        {/* CTA Button */}
        <div className="hidden md:block">
          <Link to="/quiz">
            <Button
              variant={shouldShowDarkNav ? "default" : "secondary"}
              className="font-medium"
            >
              Пройти квиз
            </Button>
          </Link>
        </div>

        {/* Mobile Menu Button */}
        <button
          className="md:hidden p-2"
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
        >
          {isMobileMenuOpen ? (
            <X className={shouldShowDarkNav ? "text-primary" : "text-white"} />
          ) : (
            <Menu className={shouldShowDarkNav ? "text-primary" : "text-white"} />
          )}
        </button>
      </nav>

      {/* Mobile Menu */}
      {isMobileMenuOpen && (
        <div className="md:hidden bg-background border-t border-border animate-slide-in">
          <div className="container mx-auto px-4 py-6 flex flex-col gap-4">
            {navLinks.map((link) => (
              <Link
                key={link.to}
                to={link.to}
                onClick={() => setIsMobileMenuOpen(false)}
                className={`text-base font-medium py-2 transition-smooth ${
                  isActive(link.to)
                    ? "text-primary"
                    : "text-muted-foreground hover:text-primary"
                }`}
              >
                {link.label}
              </Link>
            ))}
            <Link to="/quiz" className="w-full" onClick={() => setIsMobileMenuOpen(false)}>
              <Button className="w-full mt-2">
                Пройти квиз
              </Button>
            </Link>
          </div>
        </div>
      )}
    </header>
  );
};

export default Navbar;
