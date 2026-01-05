import { Link } from 'react-router-dom';
import { usePublic } from '@/hooks/useProjects';
import ProjectCard from './ProjectCard';

export default function FirebasePortfolio() {
  const { projects, loading } = usePublic();

  return (
    <section className="bg-background">
      {/* Section Header */}
      <div className="container mx-auto px-4 py-16">
        <div className="text-center mb-12">
          <h2 className="font-heading font-bold text-primary mb-4" style={{ fontSize: '36px' }}>
            Портфолио дизайнера интерьера
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto" style={{ fontSize: '18px' }}>
            Реализованные проекты премиум-класса
          </p>
        </div>
      </div>

      {/* Projects */}
      <div className="container mx-auto px-4 pb-16">
        {loading ? (
          <div className="text-center py-12">
            <div className="inline-block animate-spin rounded-full h-12 w-12 border-b-2 border-primary"></div>
            <p className="mt-4 text-muted-foreground">Загрузка проектов...</p>
          </div>
        ) : projects.length === 0 ? (
          <div className="text-center py-12">
            <p className="text-muted-foreground text-lg">Проектов пока не опубликовано</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {projects.map((project) => (
              <Link 
                key={project.id} 
                to={`/projects/${project.id}`}
                className="block transition-transform hover:scale-105"
              >
                <ProjectCard project={project} />
              </Link>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}


