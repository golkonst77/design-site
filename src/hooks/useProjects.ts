import { useState, useEffect } from 'react';
import { getAllProjects, addProject, updateProjectData, deleteProjectData } from '@/services/projects';
import { getProjects } from '@/services/projects';
import { uploadImages, deleteProjectFolder } from '@/services/storage';

// Хук для администратора - все проекты
export function useProjects() {
  const [projects, setProjects] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  const load = async () => {
    setLoading(true);
    const data = await getAllProjects();
    setProjects(data);
    setLoading(false);
  };

  useEffect(() => {
    load();
  }, []);

  return {
    projects,
    loading,
    create: async (data: any, files: File[]) => {
      const urls = await uploadImages(data.id, files);
      await addProject({ ...data, images: urls, cover: urls[0] });
      await load();
    },
    update: async (id: string, data: any) => {
      await updateProjectData(id, data);
      await load();
    },
    delete: async (id: string) => {
      await deleteProjectFolder(id);
      await deleteProjectData(id);
      await load();
    }
  };
}

// Хук для публичной страницы - только опубликованные проекты
export function usePublic() {
  const [projects, setProjects] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    getProjects().then(p => {
      setProjects(p);
      setLoading(false);
    });
  }, []);

  return { projects, loading };
}


