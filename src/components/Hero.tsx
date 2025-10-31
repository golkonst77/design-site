import { Button } from "@/components/ui/button";
import { ArrowRight, Play } from "lucide-react";
import heroImage from "@/assets/hero-bg.jpg";

const Hero = () => {
  return (
    <section className="relative flex items-center justify-center overflow-hidden" style={{ minHeight: '600px' }}>
      {/* Background Image with Overlay */}
      <div
        className="absolute inset-0 bg-cover bg-center z-0"
        style={{ backgroundImage: `url(${heroImage})` }}
      >
        <div className="absolute inset-0" style={{ backgroundColor: 'rgba(45, 62, 80, 0.6)' }} />
      </div>

      {/* Content */}
      <div className="container relative z-10 px-4 py-20">
        <div className="max-w-4xl mx-auto text-center animate-fade-in">
          {/* Badge */}
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/10 backdrop-blur-sm border border-white/20 text-white text-sm mb-6">
            <span className="w-2 h-2 bg-accent rounded-full animate-pulse" />
            Премиальный дизайн интерьеров
          </div>

          {/* Main Heading */}
          <h1 className="font-heading font-bold text-white mb-5 leading-tight" style={{ fontSize: 'clamp(32px, 5vw, 48px)' }}>
            Студия дизайна интерьеров{" "}
            <span className="text-accent">VPROEKTE</span>
          </h1>

          {/* Subheading */}
          <p className="text-white font-medium mb-4" style={{ fontSize: 'clamp(20px, 3vw, 28px)' }}>
            Реализуем ваш идеальный интерьер
          </p>

          {/* Description */}
          <p className="text-white/90 mb-10 max-w-2xl mx-auto leading-relaxed" style={{ fontSize: 'clamp(16px, 2vw, 18px)' }}>
            Более 50 уникальных проектов в премиум и бизнес сегменте. 
            Индивидуальный подход и внимание к каждой детали
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-16">
            <Button
              size="lg"
              variant="secondary"
              className="text-base px-8 py-6 h-auto shadow-hover"
            >
              Получить презентацию
              <ArrowRight className="ml-2 h-5 w-5" />
            </Button>
            <Button
              size="lg"
              variant="outline"
              className="text-base px-8 py-6 h-auto bg-white/10 backdrop-blur-sm border-white/30 text-white hover:bg-white/20"
            >
              <Play className="mr-2 h-5 w-5" />
              Смотреть портфолио
            </Button>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-8 max-w-3xl mx-auto">
            <div className="text-center">
              <div className="font-heading font-bold text-accent mb-2" style={{ fontSize: '48px' }}>
                50+
              </div>
              <div className="text-white/90 text-sm uppercase tracking-wide">
                Реализованных проектов
              </div>
            </div>
            <div className="text-center">
              <div className="font-heading font-bold text-accent mb-2" style={{ fontSize: '48px' }}>
                12
              </div>
              <div className="text-white/90 text-sm uppercase tracking-wide">
                Лет опыта
              </div>
            </div>
            <div className="text-center">
              <div className="font-heading font-bold text-accent mb-2" style={{ fontSize: '48px' }}>
                100%
              </div>
              <div className="text-white/90 text-sm uppercase tracking-wide">
                Довольных клиентов
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce">
        <div className="w-6 h-10 border-2 border-white/30 rounded-full flex items-start justify-center p-2">
          <div className="w-1 h-3 bg-white/60 rounded-full" />
        </div>
      </div>
    </section>
  );
};

export default Hero;
