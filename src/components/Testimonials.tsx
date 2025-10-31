import { Card, CardContent } from "@/components/ui/card";
import { Quote, Star } from "lucide-react";

const testimonials = [
  {
    name: "Анна Смирнова",
    location: "Москва",
    text: "Команда VPROEKTE превзошла все наши ожидания! Они создали интерьер мечты, учитывая каждую деталь. Профессионализм на высшем уровне.",
    rating: 5,
  },
  {
    name: "Михаил Петров",
    location: "Санкт-Петербург",
    text: "Работать с VPROEKTE было настоящим удовольствием. Индивидуальный подход, креативные решения и безупречное исполнение.",
    rating: 5,
  },
  {
    name: "Елена Волкова",
    location: "Москва",
    text: "Дизайн-проект выполнен безупречно! Каждая комната стала произведением искусства. Спасибо за реализацию нашей мечты!",
    rating: 5,
  },
];

const Testimonials = () => {
  return (
    <section className="py-20" style={{ padding: '80px 40px', backgroundColor: 'hsl(192, 15%, 97%)' }}>
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="font-heading font-bold text-primary mb-4" style={{ fontSize: '36px' }}>
            Что говорят наши клиенты
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto" style={{ fontSize: '18px' }}>
            Довольные клиенты - наша главная награда
          </p>
        </div>

        {/* Testimonials Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <Card
              key={index}
              className="border-0 shadow-elegant hover:shadow-hover transition-smooth"
            >
              <CardContent className="p-8">
                {/* Quote Icon */}
                <div className="w-12 h-12 rounded-full bg-accent/10 flex items-center justify-center mb-6">
                  <Quote className="w-6 h-6 text-accent" />
                </div>

                {/* Rating */}
                <div className="flex gap-1 mb-4">
                  {Array.from({ length: testimonial.rating }).map((_, i) => (
                    <Star
                      key={i}
                      className="w-5 h-5 fill-accent text-accent"
                    />
                  ))}
                </div>

                {/* Text */}
                <p className="text-muted-foreground mb-6 leading-relaxed">
                  "{testimonial.text}"
                </p>

                {/* Author */}
                <div className="border-t border-border pt-4">
                  <div className="font-heading font-bold text-primary">
                    {testimonial.name}
                  </div>
                  <div className="text-sm text-muted-foreground">
                    {testimonial.location}
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
