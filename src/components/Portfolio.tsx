import { ExternalLink } from 'lucide-react';
import { useState } from 'react';

export default function Portfolio() {
  const [filter, setFilter] = useState('all');

  const categories = ['all', 'design', 'branding', 'web', 'mobile'];

  const projects = [
    {
      id: 1,
      title: 'Brand Identity Design',
      category: 'branding',
      description: 'Complete brand identity for a modern tech startup',
      image: 'https://images.pexels.com/photos/1181244/pexels-photo-1181244.jpeg?auto=compress&cs=tinysrgb&w=800',
    },
    {
      id: 2,
      title: 'E-Commerce Website',
      category: 'web',
      description: 'Full-stack e-commerce platform with modern design',
      image: 'https://images.pexels.com/photos/326508/pexels-photo-326508.jpeg?auto=compress&cs=tinysrgb&w=800',
    },
    {
      id: 3,
      title: 'Mobile App Design',
      category: 'mobile',
      description: 'Clean and intuitive mobile app for fitness tracking',
      image: 'https://images.pexels.com/photos/887751/pexels-photo-887751.jpeg?auto=compress&cs=tinysrgb&w=800',
    },
    {
      id: 4,
      title: 'Creative Campaign',
      category: 'design',
      description: 'Award-winning creative campaign for luxury brand',
      image: 'https://images.pexels.com/photos/1629236/pexels-photo-1629236.jpeg?auto=compress&cs=tinysrgb&w=800',
    },
    {
      id: 5,
      title: 'Corporate Branding',
      category: 'branding',
      description: 'Professional branding package for financial services',
      image: 'https://images.pexels.com/photos/3183197/pexels-photo-3183197.jpeg?auto=compress&cs=tinysrgb&w=800',
    },
    {
      id: 6,
      title: 'Portfolio Website',
      category: 'web',
      description: 'Minimalist portfolio for creative professional',
      image: 'https://images.pexels.com/photos/1779487/pexels-photo-1779487.jpeg?auto=compress&cs=tinysrgb&w=800',
    },
  ];

  const filteredProjects = filter === 'all'
    ? projects
    : projects.filter(project => project.category === filter);

  return (
    <section id="portfolio" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-5xl font-bold text-neutral-900 mb-4">Featured Work</h2>
          <p className="text-xl text-neutral-600 max-w-2xl mx-auto mb-8">
            A selection of recent projects that showcase my creative capabilities
          </p>

          <div className="flex flex-wrap justify-center gap-3">
            {categories.map((category) => (
              <button
                key={category}
                onClick={() => setFilter(category)}
                className={`px-6 py-2 rounded-full font-medium transition-all ${
                  filter === category
                    ? 'bg-neutral-900 text-white shadow-lg'
                    : 'bg-neutral-100 text-neutral-600 hover:bg-neutral-200'
                }`}
              >
                {category.charAt(0).toUpperCase() + category.slice(1)}
              </button>
            ))}
          </div>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredProjects.map((project) => (
            <div
              key={project.id}
              className="group relative overflow-hidden rounded-2xl bg-neutral-100 aspect-square cursor-pointer"
            >
              <img
                src={project.image}
                alt={project.title}
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-neutral-900 via-neutral-900/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                <div className="absolute bottom-0 left-0 right-0 p-6 text-white transform translate-y-4 group-hover:translate-y-0 transition-transform duration-300">
                  <div className="flex items-start justify-between mb-2">
                    <h3 className="text-2xl font-bold">{project.title}</h3>
                    <ExternalLink className="w-6 h-6 flex-shrink-0" />
                  </div>
                  <p className="text-neutral-300 text-sm">{project.description}</p>
                  <span className="inline-block mt-3 px-3 py-1 bg-white/20 backdrop-blur-sm rounded-full text-xs font-medium">
                    {project.category}
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
