export default function ProjectCard({ project }: any) {
  return (
    <div className="bg-white rounded shadow overflow-hidden">
      <img 
        src={project.cover} 
        alt={project.title} 
        className="w-full h-48 object-cover" 
      />
      <div className="p-4">
        <h3 className="font-bold">{project.title}</h3>
      </div>
    </div>
  );
}


