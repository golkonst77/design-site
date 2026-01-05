import { useState, useEffect } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { getProject } from '@/services/projects';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import { Button } from '@/components/ui/button';
import { ArrowLeft, ChevronLeft, ChevronRight, MapPin, Calendar } from 'lucide-react';

export default function ProjectDetail() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const [project, setProject] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [currentImageIndex, setCurrentImageIndex] = useState(0);

  useEffect(() => {
    const loadProject = async () => {
      if (!id) return;
      
      try {
        const data = await getProject(id);
        if (data) {
          setProject(data);
        } else {
          navigate('/portfolio');
        }
      } catch (error) {
        console.error('Error loading project:', error);
        navigate('/portfolio');
      } finally {
        setLoading(false);
      }
    };

    loadProject();
  }, [id, navigate]);

  const nextImage = () => {
    if (project && project.images) {
      setCurrentImageIndex((prev) => 
        prev === project.images.length - 1 ? 0 : prev + 1
      );
    }
  };

  const prevImage = () => {
    if (project && project.images) {
      setCurrentImageIndex((prev) => 
        prev === 0 ? project.images.length - 1 : prev - 1
      );
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="inline-block animate-spin rounded-full h-12 w-12 border-b-2 border-primary"></div>
          <p className="mt-4 text-muted-foreground">Загрузка проекта...</p>
        </div>
      </div>
    );
  }

  if (!project) {
    return null;
  }

  return (
    <div className="min-h-screen">
      <Navbar />
      
      <div className="pt-20">
        {/* Header */}
        <div className="bg-primary text-white py-12">
          <div className="container mx-auto px-4">
            <Link to="/portfolio">
              <Button variant="ghost" className="text-white hover:text-white/80 mb-4">
                <ArrowLeft className="mr-2 h-4 w-4" />
                Назад к портфолио
              </Button>
            </Link>
            <h1 className="text-4xl md:text-5xl font-heading font-bold mb-4">
              {project.title}
            </h1>
            <div className="flex flex-wrap gap-4 text-white/80">
              {project.location && (
                <div className="flex items-center gap-2">
                  <MapPin className="h-4 w-4" />
                  <span>{project.location}</span>
                </div>
              )}
              {project.createdAt && (
                <div className="flex items-center gap-2">
                  <Calendar className="h-4 w-4" />
                  <span>
                    {new Date(project.createdAt.seconds * 1000).toLocaleDateString('ru-RU')}
                  </span>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Content */}
        <div className="container mx-auto px-4 py-12">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Gallery */}
            <div className="lg:col-span-2">
              {project.images && project.images.length > 0 ? (
                <div className="space-y-6">
                  {/* Main Image with Navigation */}
                  <div className="relative bg-muted rounded-lg overflow-hidden">
                    <img
                      src={project.images[currentImageIndex]}
                      alt={`${project.title} - Изображение ${currentImageIndex + 1}`}
                      className="w-full h-auto object-cover"
                      style={{ maxHeight: '600px' }}
                    />
                    
                    {project.images.length > 1 && (
                      <>
                        <button
                          onClick={prevImage}
                          className="absolute left-4 top-1/2 -translate-y-1/2 bg-white/90 hover:bg-white p-3 rounded-full shadow-lg transition-all"
                        >
                          <ChevronLeft className="h-6 w-6 text-primary" />
                        </button>
                        <button
                          onClick={nextImage}
                          className="absolute right-4 top-1/2 -translate-y-1/2 bg-white/90 hover:bg-white p-3 rounded-full shadow-lg transition-all"
                        >
                          <ChevronRight className="h-6 w-6 text-primary" />
                        </button>
                        
                        <div className="absolute bottom-4 left-1/2 -translate-x-1/2 bg-black/50 text-white px-4 py-2 rounded-full text-sm">
                          {currentImageIndex + 1} / {project.images.length}
                        </div>
                      </>
                    )}
                  </div>

                  {/* Thumbnail Grid */}
                  {project.images.length > 1 && (
                    <div className="grid grid-cols-4 md:grid-cols-6 gap-2">
                      {project.images.map((img: string, idx: number) => (
                        <button
                          key={idx}
                          onClick={() => setCurrentImageIndex(idx)}
                          className={`relative aspect-square rounded overflow-hidden border-2 transition-all ${
                            idx === currentImageIndex
                              ? 'border-accent'
                              : 'border-transparent hover:border-muted-foreground'
                          }`}
                        >
                          <img
                            src={img}
                            alt={`Thumbnail ${idx + 1}`}
                            className="w-full h-full object-cover"
                          />
                        </button>
                      ))}
                    </div>
                  )}
                </div>
              ) : (
                <div className="bg-muted rounded-lg p-12 text-center text-muted-foreground">
                  Изображения отсутствуют
                </div>
              )}
            </div>

            {/* Info */}
            <div className="lg:col-span-1">
              <div className="bg-white rounded-lg shadow-elegant p-6 sticky top-24">
                <h2 className="text-2xl font-heading font-bold text-primary mb-4">
                  О проекте
                </h2>
                <p className="text-muted-foreground leading-relaxed whitespace-pre-line">
                  {project.description}
                </p>
                
                {project.images && project.images.length > 0 && (
                  <div className="mt-6 pt-6 border-t">
                    <p className="text-sm text-muted-foreground">
                      Изображений в галерее: <span className="font-semibold">{project.images.length}</span>
                    </p>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>

      <Footer />
    </div>
  );
}


