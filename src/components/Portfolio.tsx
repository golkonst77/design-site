import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { ArrowRight } from "lucide-react";
import portfolio1 from "@/assets/portfolio-1.jpg";
import portfolio2 from "@/assets/portfolio-2.jpg";
import portfolio3 from "@/assets/portfolio-3.jpg";

type Project = {
  id: number;
  title: string;
  style: string;
  area: string;
  image: string;
  category: string;
};

const projects: Project[] = [
  {
    id: 1,
    title: "Скандинавская квартира",
    style: "Минимализм",
    area: "85 м²",
    image: portfolio1,
    category: "minimalism",
  },
  {
    id: 2,
    title: "Элегантная неоклассика",
    style: "Неоклассика",
    area: "120 м²",
    image: portfolio2,
    category: "neoclassic",
  },
  {
    id: 3,
    title: "Современный комфорт",
    style: "Современный",
    area: "95 м²",
    image: portfolio3,
    category: "modern",
  },
  {
    id: 4,
    title: "Уютный минимализм",
    style: "Минимализм",
    area: "75 м²",
    image: portfolio1,
    category: "minimalism",
  },
  {
    id: 5,
    title: "Классика в деталях",
    style: "Неоклассика",
    area: "140 м²",
    image: portfolio2,
    category: "neoclassic",
  },
  {
    id: 6,
    title: "Теплый модерн",
    style: "Современный",
    area: "110 м²",
    image: portfolio3,
    category: "modern",
  },
];

const filters = [
  { id: "all", label: "Все проекты" },
  { id: "minimalism", label: "Минимализм" },
  { id: "neoclassic", label: "Неоклассика" },
  { id: "modern", label: "Современный" },
];

const Portfolio = () => {
  const [activeFilter, setActiveFilter] = useState("all");

  const filteredProjects =
    activeFilter === "all"
      ? projects
      : projects.filter((p) => p.category === activeFilter);

  return (
    <section className="py-20 bg-background" style={{ padding: '80px 40px' }}>
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="font-heading font-bold text-primary mb-4" style={{ fontSize: '36px' }}>
            Наши работы
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto" style={{ fontSize: '18px' }}>
            Каждый проект уникален и отражает индивидуальность наших клиентов
          </p>
        </div>

        {/* Filters */}
        <div className="flex flex-wrap justify-center gap-4 mb-12">
          {filters.map((filter) => (
            <Button
              key={filter.id}
              variant={activeFilter === filter.id ? "default" : "outline"}
              onClick={() => setActiveFilter(filter.id)}
              className="transition-smooth font-medium"
              style={{ 
                padding: '10px 20px',
                borderRadius: '4px',
                borderWidth: '2px'
              }}
            >
              {filter.label}
            </Button>
          ))}
        </div>

        {/* Projects Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-12" style={{ gap: '30px' }}>
          {filteredProjects.map((project) => (
            <Card
              key={project.id}
              className="group overflow-hidden border-0 shadow-elegant hover:shadow-hover transition-smooth cursor-pointer"
            >
              <div className="relative overflow-hidden aspect-[4/3]">
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-full object-cover transition-smooth group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-primary/80 to-transparent opacity-0 group-hover:opacity-100 transition-smooth" />
                <div className="absolute bottom-0 left-0 right-0 p-6 text-white transform translate-y-full group-hover:translate-y-0 transition-smooth">
                  <h3 className="text-xl font-heading font-bold mb-2">
                    {project.title}
                  </h3>
                  <div className="flex items-center justify-between">
                    <span className="text-sm">{project.style}</span>
                    <span className="text-sm">{project.area}</span>
                  </div>
                </div>
              </div>
              <CardContent className="p-6">
                <h3 className="text-xl font-heading font-bold text-primary mb-2">
                  {project.title}
                </h3>
                <div className="flex items-center justify-between text-muted-foreground">
                  <span className="text-sm">{project.style}</span>
                  <span className="text-sm font-medium">{project.area}</span>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* View All Button */}
        <div className="text-center">
          <Button size="lg" variant="outline" className="group">
            Смотреть все проекты
            <ArrowRight className="ml-2 h-5 w-5 transition-smooth group-hover:translate-x-1" />
          </Button>
        </div>
      </div>
    </section>
  );
};

export default Portfolio;
