import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Card, CardContent } from "@/components/ui/card";
import { Award, Users, Target, Heart } from "lucide-react";

const AboutPage = () => {
  const values = [
    {
      icon: Award,
      title: "Профессионализм",
      description: "12 лет опыта в премиальном дизайне интерьеров",
    },
    {
      icon: Users,
      title: "Команда экспертов",
      description: "15 специалистов: дизайнеры, архитекторы, декораторы",
    },
    {
      icon: Target,
      title: "Точность",
      description: "Соблюдаем сроки и бюджет на каждом этапе",
    },
    {
      icon: Heart,
      title: "Индивидуальный подход",
      description: "Каждый проект уникален и отражает личность клиента",
    },
  ];

  return (
    <div className="min-h-screen">
      <Navbar />
      <div className="pt-20">
        {/* Hero */}
        <div className="bg-primary text-white py-20">
          <div className="container mx-auto px-4 text-center">
            <h1 className="text-5xl md:text-6xl font-heading font-bold mb-4">
              О студии VPROEKTE
            </h1>
            <p className="text-xl text-white/80 max-w-2xl mx-auto">
              Создаем пространства, которые вдохновляют
            </p>
          </div>
        </div>

        {/* Story */}
        <section className="py-20 bg-background">
          <div className="container mx-auto px-4">
            <div className="max-w-3xl mx-auto text-center">
              <h2 className="text-3xl md:text-4xl font-heading font-bold text-primary mb-6">
                Наша история
              </h2>
              <p className="text-lg text-muted-foreground leading-relaxed mb-6">
                VPROEKTE была основана в 2012 году с целью создавать уникальные
                интерьеры, которые превосходят ожидания клиентов. За более чем
                десятилетие работы мы реализовали более 50 проектов в премиум
                и бизнес сегментах.
              </p>
              <p className="text-lg text-muted-foreground leading-relaxed">
                Наш подход основан на глубоком понимании потребностей клиента,
                внимании к деталям и использовании передовых технологий в
                проектировании. Мы создаем не просто красивые интерьеры, а
                функциональные пространства, в которых приятно жить и работать.
              </p>
            </div>
          </div>
        </section>

        {/* Values */}
        <section className="py-20 bg-muted/30">
          <div className="container mx-auto px-4">
            <h2 className="text-3xl md:text-4xl font-heading font-bold text-primary text-center mb-12">
              Наши ценности
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
              {values.map((value, index) => {
                const Icon = value.icon;
                return (
                  <Card
                    key={index}
                    className="border-0 shadow-elegant text-center"
                  >
                    <CardContent className="p-8">
                      <div className="w-16 h-16 rounded-full bg-accent/10 flex items-center justify-center mx-auto mb-4">
                        <Icon className="w-8 h-8 text-accent" />
                      </div>
                      <h3 className="text-xl font-heading font-bold text-primary mb-3">
                        {value.title}
                      </h3>
                      <p className="text-muted-foreground">{value.description}</p>
                    </CardContent>
                  </Card>
                );
              })}
            </div>
          </div>
        </section>

        {/* Stats */}
        <section className="py-20 bg-primary text-white">
          <div className="container mx-auto px-4">
            <div className="grid grid-cols-1 md:grid-cols-4 gap-8 text-center">
              <div>
                <div className="text-5xl font-heading font-bold text-accent mb-2">
                  50+
                </div>
                <div className="text-white/80">Реализованных проектов</div>
              </div>
              <div>
                <div className="text-5xl font-heading font-bold text-accent mb-2">
                  12
                </div>
                <div className="text-white/80">Лет на рынке</div>
              </div>
              <div>
                <div className="text-5xl font-heading font-bold text-accent mb-2">
                  15
                </div>
                <div className="text-white/80">Специалистов в команде</div>
              </div>
              <div>
                <div className="text-5xl font-heading font-bold text-accent mb-2">
                  100%
                </div>
                <div className="text-white/80">Довольных клиентов</div>
              </div>
            </div>
          </div>
        </section>
      </div>
      <Footer />
    </div>
  );
};

export default AboutPage;
