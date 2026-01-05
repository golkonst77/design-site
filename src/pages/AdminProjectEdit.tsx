import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { getProject, updateProjectData } from '@/services/projects';
import { ProtectedRoute } from '@/components/ProtectedRoute';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { Switch } from '@/components/ui/switch';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { toast } from 'sonner';
import { ArrowLeft, Save } from 'lucide-react';

function AdminProjectEditContent() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [location, setLocation] = useState('');
  const [published, setPublished] = useState(false);
  const [project, setProject] = useState<any>(null);

  useEffect(() => {
    const loadProject = async () => {
      if (!id) return;
      
      try {
        const data = await getProject(id);
        if (data) {
          setProject(data);
          setTitle(data.title || '');
          setDescription(data.description || '');
          setLocation(data.location || '');
          setPublished(data.published || false);
        }
      } catch (error) {
        console.error('Error loading project:', error);
        toast.error('Ошибка загрузки проекта');
      } finally {
        setLoading(false);
      }
    };

    loadProject();
  }, [id]);

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!id) return;

    setSaving(true);

    try {
      await updateProjectData(id, {
        title,
        description,
        location,
        published
      });

      toast.success('Проект обновлен!');
      setTimeout(() => navigate('/admin/dashboard'), 1000);
    } catch (error: any) {
      console.error('Update error:', error);
      toast.error('Ошибка обновления: ' + error.message);
    } finally {
      setSaving(false);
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
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <p className="text-xl text-muted-foreground">Проект не найден</p>
          <Button onClick={() => navigate('/admin/dashboard')} className="mt-4">
            Вернуться к админ-панели
          </Button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-muted">
      {/* Header */}
      <div className="bg-background border-b">
        <div className="container mx-auto px-4 py-4 flex justify-between items-center">
          <div className="flex items-center gap-4">
            <Button
              variant="ghost"
              onClick={() => navigate('/admin/dashboard')}
            >
              <ArrowLeft className="h-4 w-4 mr-2" />
              Назад
            </Button>
            <h1 className="text-2xl font-heading font-bold text-primary">
              Редактирование проекта
            </h1>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Form */}
          <div className="lg:col-span-2">
            <Card>
              <CardHeader>
                <CardTitle>Информация о проекте</CardTitle>
                <CardDescription>Обновите данные проекта</CardDescription>
              </CardHeader>
              <CardContent>
                <form onSubmit={handleSave} className="space-y-6">
                  <div className="space-y-2">
                    <Label htmlFor="title">Название *</Label>
                    <Input
                      id="title"
                      value={title}
                      onChange={(e) => setTitle(e.target.value)}
                      required
                      disabled={saving}
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="description">Описание *</Label>
                    <Textarea
                      id="description"
                      value={description}
                      onChange={(e) => setDescription(e.target.value)}
                      rows={6}
                      required
                      disabled={saving}
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="location">Место</Label>
                    <Input
                      id="location"
                      value={location}
                      onChange={(e) => setLocation(e.target.value)}
                      disabled={saving}
                    />
                  </div>

                  <div className="flex items-center justify-between p-4 border rounded-lg">
                    <div>
                      <Label htmlFor="published" className="text-base font-medium">
                        Опубликован
                      </Label>
                      <p className="text-sm text-muted-foreground">
                        Проект будет виден на публичной странице портфолио
                      </p>
                    </div>
                    <Switch
                      id="published"
                      checked={published}
                      onCheckedChange={setPublished}
                      disabled={saving}
                    />
                  </div>

                  <Button 
                    type="submit" 
                    className="w-full" 
                    disabled={saving}
                  >
                    <Save className="mr-2 h-4 w-4" />
                    {saving ? 'Сохранение...' : 'Сохранить изменения'}
                  </Button>
                </form>
              </CardContent>
            </Card>
          </div>

          {/* Preview */}
          <div className="lg:col-span-1">
            <Card>
              <CardHeader>
                <CardTitle>Галерея проекта</CardTitle>
                <CardDescription>
                  {project.images?.length || 0} изображений
                </CardDescription>
              </CardHeader>
              <CardContent>
                {project.cover && (
                  <div className="mb-4">
                    <p className="text-sm font-medium mb-2">Обложка:</p>
                    <img
                      src={project.cover}
                      alt="Cover"
                      className="w-full h-48 object-cover rounded-lg"
                    />
                  </div>
                )}
                
                {project.images && project.images.length > 1 && (
                  <div>
                    <p className="text-sm font-medium mb-2">Остальные изображения:</p>
                    <div className="grid grid-cols-3 gap-2">
                      {project.images.slice(1, 7).map((img: string, idx: number) => (
                        <img
                          key={idx}
                          src={img}
                          alt={`Image ${idx + 1}`}
                          className="w-full h-20 object-cover rounded"
                        />
                      ))}
                    </div>
                    {project.images.length > 7 && (
                      <p className="text-xs text-muted-foreground mt-2">
                        и еще {project.images.length - 7}...
                      </p>
                    )}
                  </div>
                )}
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function AdminProjectEdit() {
  return (
    <ProtectedRoute>
      <AdminProjectEditContent />
    </ProtectedRoute>
  );
}


