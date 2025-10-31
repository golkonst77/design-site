import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { CheckCircle, Pencil, ShoppingBag, Eye } from "lucide-react";

const services = [
  {
    icon: CheckCircle,
    title: "Консультация и планировка",
    description:
      "Обсуждаем ваши потребности, замеряем помещение, создаем концепцию",
    features: [
      "Выезд на объект",
      "Анализ пространства",
      "Концепция дизайна",
      "Планировочное решение",
    ],
  },
  {
    icon: Pencil,
    title: "Дизайн-проект и визуализация",
    description:
      "Разрабатываем полный дизайн-проект с детальными визуализациями",
    features: [
      "3D визуализация",
      "Чертежи и схемы",
      "Подбор материалов",
      "Спецификации",
    ],
  },
  {
    icon: ShoppingBag,
    title: "Комплектация и закупки",
    description: "Подбираем и закупаем все необходимые материалы и мебель",
    features: [
      "Поиск поставщиков",
      "Контроль качества",
      "Логистика",
      "Скидки от партнеров",
    ],
  },
  {
    icon: Eye,
    title: "Авторский надзор и сдача",
    description: "Контролируем реализацию проекта на всех этапах",
    features: [
      "Контроль выполнения",
      "Решение вопросов",
      "Финальная приемка",
      "Гарантия качества",
    ],
  },
];

const Services = () => {
  return (
    <section className="py-20 bg-background" style={{ padding: '80px 40px' }}>
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="font-heading font-bold text-primary mb-4" style={{ fontSize: '36px' }}>
            Наш процесс работы
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto" style={{ fontSize: '18px', color: 'hsl(200, 6%, 51%)' }}>
            Мы превращаем ваши идеи в реальность за 4 простых этапа
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-12">
          {services.map((service, index) => {
            const Icon = service.icon;
            return (
              <Card
                key={index}
                className="relative border-0 shadow-elegant hover:shadow-hover transition-smooth group"
              >
                {/* Step Number */}
                <div className="absolute -top-4 -left-4 w-12 h-12 rounded-full bg-accent text-white flex items-center justify-center font-heading font-bold text-xl shadow-lg">
                  {index + 1}
                </div>

                <CardContent className="p-6 pt-8">
                  {/* Icon */}
                  <div className="w-14 h-14 rounded-lg bg-accent/10 flex items-center justify-center mb-4 group-hover:bg-accent/20 transition-smooth">
                    <Icon className="w-7 h-7 text-accent" />
                  </div>

                  {/* Title */}
                  <h3 className="text-xl font-heading font-bold text-primary mb-3">
                    {service.title}
                  </h3>

                  {/* Description */}
                  <p className="text-muted-foreground mb-4 text-sm leading-relaxed">
                    {service.description}
                  </p>

                  {/* Features */}
                  <ul className="space-y-2">
                    {service.features.map((feature, idx) => (
                      <li
                        key={idx}
                        className="flex items-center text-sm text-muted-foreground"
                      >
                        <CheckCircle className="w-4 h-4 text-accent mr-2 flex-shrink-0" />
                        {feature}
                      </li>
                    ))}
                  </ul>
                </CardContent>

                {/* Connector Line (hidden on last item) */}
                {index < services.length - 1 && (
                  <div className="hidden lg:block absolute top-1/2 -right-4 w-8 h-0.5 bg-border" />
                )}
              </Card>
            );
          })}
        </div>

        {/* CTA */}
        <div className="text-center">
          <Button size="lg" className="shadow-lg">
            Начать проект
          </Button>
        </div>
      </div>
    </section>
  );
};

export default Services;
