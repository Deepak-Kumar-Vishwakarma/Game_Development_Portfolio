import React from 'react';
import { ExternalLink, Github, Eye, Download } from 'lucide-react';
import ModelViewer from './ModelViewer';

const Projects = () => {
  const projects = [
    {
      id: 1,
      title: 'Pumpkin Demon',
      description: 'A detailed horror-themed character model featuring intricate texturing and atmospheric lighting effects.',
      modelPath: '/models/pumpkindemon.glb',
      technologies: ['Blender'],
      category: 'Character Design',
      featured: true,
      stats: {
        polygons: '45K',
        textures: '4K',
        animations: 'none'
      }
    },
    {
      id: 2,
      title: 'Carnage_(Sculpting)',
      description: 'A detailed horror-themed character model featuring intricate texturing and atmospheric lighting effects.',
      modelPath: '/models/Carnage_(Sculpting).glb',
      technologies: ['Blender'],
      category: 'Creature',
      featured: false,
      stats: {
        polygons: '28K',
        textures: '2K',
        animations: '1'
      }
    },
    {
      id: 3,
      title: 'DemonKing(LoHeart)_Low-poly',
      description: 'Medieval Time demon king character with low-poly design, optimized for real-time applications and games.',
      modelPath: '/models/DemonKing(LoHeart)_Low-poly.glb',
      technologies: ['Blender'],
      category: 'Demon',
      featured: false,
      stats: {
        polygons: '120K',
        textures: '8K',
        animations: '1'
      }
    },
    {
      id: 4,
      title: 'The_Dark_Stalker',
      description: 'zombie model with a dark, eerie aesthetic, featuring detailed pose.',
      modelPath: '/models/The_Dark_Stalker.glb',
      technologies: ['Blender'],
      category: 'Zombies',
      featured: false,
      stats: {
        polygons: '65K',
        textures: '4K',
        animations: '1'
      }
    },
    {
      id: 5,
      title: 'G3D_worker',
      description: 'Alien life form with complex organic shapes, procedural textures, and dynamic poses.',
      modelPath: '/models/G3D_worker.glb',
      technologies: [ 'Blender'],
      category: 'Worker',
      featured: false,
      stats: {
        polygons: '85K',
        textures: '6K',
        animations: '15'
      }
    },
    {
      id: 6,
      title: 'G3DX',
      description: 'Advanced city with working on Logo of G3DX',
      modelPath: '/models/G3D.glb',
      technologies: ['Blender'],
      category: 'Building',
      featured: false,
      stats: {
        polygons: '85K',
        textures: '6K',
        animations: '1'
      }
    },
    {
      id: 7,
      title: 'graveyard',
      description: 'Graveyard scene with tombstones, eerie trees, and atmospheric lighting, perfect for horror-themed projects.',
      modelPath: '/models/graveyard.glb',
      technologies: ['Blender'],
      category: 'Building',
      featured: false,
      stats: {
        polygons: '75K',
        textures: '5K',
        animations: '1'
      }
    },
    {
      id: 8,
      title: 'Low-Poly_graveyard',
      description: 'Low-poly graveyard scene with stylized tombstones and minimalistic trees, optimized for real-time applications and games.',
      modelPath: '/models/Low-Poly_graveyard.glb',
      technologies: ['Blender'],
      category: 'Building',
      featured: false,
      stats: {
        polygons: '95K',
        textures: '7K',
        animations: '1'
      }
    }
  ];

  const featuredProject = projects.find(p => p.featured);
  const regularProjects = projects.filter(p => !p.featured);

  return (
    <section className="py-24 bg-gradient-to-br from-gray-50 via-white to-blue-50">
      <div className="container mx-auto px-6">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-gray-800 mb-6">
              3D Model Showcase
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Explore my collection of detailed 3D models spanning characters, environments, 
              props, and creatures. Each piece demonstrates advanced modeling, texturing, and animation techniques.
            </p>
          </div>

          {/* Featured Project */}
          {featuredProject && (
            <div className="mb-20">
              <div className="bg-gradient-to-br from-purple-50 via-blue-50 to-indigo-50 rounded-3xl p-8 md:p-12 shadow-2xl border border-white/20">
                <div className="grid lg:grid-cols-2 gap-12 items-center">
                  <div>
                    <div className="flex items-center gap-3 mb-6">
                      <div className="bg-gradient-to-r from-purple-600 to-blue-600 text-white px-4 py-2 rounded-full text-sm font-semibold">
                        Featured Project
                      </div>
                      <span className="bg-white/80 text-purple-700 px-3 py-1 rounded-full text-sm font-medium">
                        {featuredProject.category}
                      </span>
                    </div>
                    
                    <h3 className="text-3xl font-bold text-gray-800 mb-4">
                      {featuredProject.title}
                    </h3>
                    
                    <p className="text-lg text-gray-600 mb-6 leading-relaxed">
                      {featuredProject.description}
                    </p>

                    {/* Stats */}
                    <div className="grid grid-cols-3 gap-4 mb-8">
                      <div className="bg-white/60 rounded-xl p-4 text-center">
                        <div className="text-2xl font-bold text-purple-600">{featuredProject.stats.polygons}</div>
                        <div className="text-sm text-gray-600">Polygons</div>
                      </div>
                      <div className="bg-white/60 rounded-xl p-4 text-center">
                        <div className="text-2xl font-bold text-blue-600">{featuredProject.stats.textures}</div>
                        <div className="text-sm text-gray-600">Textures</div>
                      </div>
                      <div className="bg-white/60 rounded-xl p-4 text-center">
                        <div className="text-2xl font-bold text-indigo-600">{featuredProject.stats.animations}</div>
                        <div className="text-sm text-gray-600">Animations</div>
                      </div>
                    </div>
                    
                    <div className="flex flex-wrap gap-3 mb-8">
                      {featuredProject.technologies.map((tech) => (
                        <span key={tech} className="bg-white/80 text-gray-700 px-4 py-2 rounded-full text-sm font-medium shadow-sm">
                          {tech}
                        </span>
                      ))}
                    </div>
                    
                    <div className="flex gap-4">
                      <button className="flex items-center gap-2 bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-700 hover:to-blue-700 text-white px-6 py-3 rounded-full font-semibold transition-all duration-300 transform hover:scale-105 shadow-lg">
                        <Eye className="w-4 h-4" />
                        View Details
                      </button>
                      <button className="flex items-center gap-2 bg-white/80 hover:bg-white text-gray-700 px-6 py-3 rounded-full font-semibold transition-all duration-300 hover:shadow-lg border border-gray-200">
                        <Download className="w-4 h-4" />
                        Download
                      </button>
                    </div>
                  </div>
                  
                  <div className="relative">
                    <div className="bg-white rounded-2xl p-6 shadow-2xl">
                      <ModelViewer 
                        src={featuredProject.modelPath}
                        alt={featuredProject.title}
                        className="w-full h-96 rounded-xl"
                      />
                    </div>
                    {/* Floating elements */}
                    <div className="absolute -top-4 -right-4 w-20 h-20 bg-gradient-to-br from-purple-400 to-blue-500 rounded-full opacity-20 animate-pulse"></div>
                    <div className="absolute -bottom-6 -left-6 w-16 h-16 bg-gradient-to-br from-blue-400 to-indigo-500 rounded-full opacity-20 animate-pulse delay-1000"></div>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Regular Projects Grid */}
          <div className="grid md:grid-cols-2 xl:grid-cols-4 gap-8">
            {regularProjects.map((project, index) => (
              <div key={project.id} className="group bg-white rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-500 overflow-hidden transform hover:-translate-y-2">
                {/* Model Viewer */}
                <div className="relative h-64 bg-gradient-to-br from-gray-100 to-gray-200 overflow-hidden">
                  <ModelViewer 
                    src={project.modelPath}
                    alt={project.title}
                    className="w-full h-full"
                    autoRotate={true}
                  />
                  
                  {/* Overlay */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    <div className="absolute bottom-4 left-4 right-4 flex gap-2">
                      <button className="flex-1 bg-white/90 hover:bg-white text-gray-800 px-3 py-2 rounded-lg text-sm font-medium transition-colors duration-200 flex items-center justify-center gap-1">
                        <Eye className="w-3 h-3" />
                        View
                      </button>
                      <button className="flex-1 bg-white/90 hover:bg-white text-gray-800 px-3 py-2 rounded-lg text-sm font-medium transition-colors duration-200 flex items-center justify-center gap-1">
                        <Download className="w-3 h-3" />
                        Get
                      </button>
                    </div>
                  </div>

                  {/* Category Badge */}
                  <div className="absolute top-4 left-4">
                    <span className="bg-white/90 text-gray-700 px-3 py-1 rounded-full text-xs font-semibold">
                      {project.category}
                    </span>
                  </div>
                </div>

                {/* Content */}
                <div className="p-6">
                  <h3 className="text-xl font-bold text-gray-800 mb-3 group-hover:text-purple-600 transition-colors duration-200">
                    {project.title}
                  </h3>
                  
                  <p className="text-gray-600 text-sm mb-4 leading-relaxed">
                    {project.description}
                  </p>

                  {/* Mini Stats */}
                  <div className="grid grid-cols-3 gap-2 mb-4">
                    <div className="text-center">
                      <div className="text-sm font-bold text-purple-600">{project.stats.polygons}</div>
                      <div className="text-xs text-gray-500">Polys</div>
                    </div>
                    <div className="text-center">
                      <div className="text-sm font-bold text-blue-600">{project.stats.textures}</div>
                      <div className="text-xs text-gray-500">Tex</div>
                    </div>
                    <div className="text-center">
                      <div className="text-sm font-bold text-indigo-600">{project.stats.animations}</div>
                      <div className="text-xs text-gray-500">Anims</div>
                    </div>
                  </div>
                  
                  {/* Technologies */}
                  <div className="flex flex-wrap gap-1 mb-4">
                    {project.technologies.slice(0, 2).map((tech) => (
                      <span key={tech} className="bg-gray-100 text-gray-600 px-2 py-1 rounded text-xs font-medium">
                        {tech}
                      </span>
                    ))}
                    {project.technologies.length > 2 && (
                      <span className="bg-gray-100 text-gray-600 px-2 py-1 rounded text-xs font-medium">
                        +{project.technologies.length - 2}
                      </span>
                    )}
                  </div>

                  {/* Action Button */}
                  <button className="w-full bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-700 hover:to-blue-700 text-white py-2 px-4 rounded-lg font-medium transition-all duration-300 transform group-hover:scale-105">
                    Explore Model
                  </button>
                </div>
              </div>
            ))}
          </div>

          {/* Call to Action */}
          <div className="text-center mt-16">
            <div className="bg-gradient-to-r from-purple-600 to-blue-600 rounded-2xl p-8 text-white">
              <h3 className="text-2xl font-bold mb-4">Ready to Collaborate?</h3>
              <p className="text-purple-100 mb-6 max-w-2xl mx-auto">
                I'm always excited to work on new 3D projects. Whether you need character modeling, 
                environment design, or technical consultation, let's bring your vision to life.
              </p>
              <button className="bg-white text-purple-600 hover:bg-gray-100 px-8 py-3 rounded-full font-semibold transition-all duration-300 transform hover:scale-105">
                Start a Project
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Projects;