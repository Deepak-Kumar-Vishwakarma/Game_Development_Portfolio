import React from 'react';
import { ChevronDown, Github, Linkedin, Mail } from 'lucide-react';

const Hero = () => {
  return (
    <section className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 text-white relative overflow-hidden">
      {/* Animated background elements */}
      <div className="absolute inset-0">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-purple-500/10 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-blue-500/10 rounded-full blur-3xl animate-pulse delay-1000"></div>
      </div>
      
      <div className="relative z-10 container mx-auto px-6 h-screen flex items-center">
        <div className="max-w-4xl">
          <div className="mb-8">
            <h1 className="text-5xl md:text-7xl font-bold mb-6 bg-gradient-to-r from-white via-purple-200 to-purple-400 bg-clip-text text-transparent animate-fadeInUp">
              Deepak Kumar Vishwakarma "Portfolio"
            </h1>
            <h2 className="text-2xl md:text-4xl text-gray-300 mb-8 animate-fadeInUp animation-delay-300">
              Building Interactive 3D Experiences
            </h2>
            <p className="text-lg md:text-xl text-gray-400 max-w-2xl leading-relaxed animate-fadeInUp animation-delay-600">
              Passionate game development student driven to create immersive digital experiences through cutting-edge web technologies, 3D modeling, and innovative design solutions. Dedicated to blending creativity and technology to build engaging worlds that captivate and inspire.
            </p>
          </div>
          
          <div className="flex flex-wrap gap-4 mb-12 animate-fadeInUp animation-delay-900">
            <button className="bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-700 hover:to-blue-700 px-8 py-3 rounded-full font-semibold transition-all duration-300 transform hover:scale-105 hover:shadow-lg">
              View My Work
            </button>
            <button className="border-2 border-white/20 hover:border-white/40 px-8 py-3 rounded-full font-semibold transition-all duration-300 hover:bg-white/10">
              Get In Touch
            </button>
          </div>
          
          <div className="flex gap-6 animate-fadeInUp animation-delay-1200">
            <a href="https://github.com/Deepak-Kumar-Vishwakarma" className="w-12 h-12 bg-white/10 hover:bg-white/20 rounded-full flex items-center justify-center transition-all duration-300 hover:scale-110">
              <Github className="w-5 h-5" />
            </a>
            <a href="https://www.linkedin.com/in/deepak-vishwakarma-173774292/" className="w-12 h-12 bg-white/10 hover:bg-white/20 rounded-full flex items-center justify-center transition-all duration-300 hover:scale-110">
              <Linkedin className="w-5 h-5" />
            </a>
            <a href="#" className="w-12 h-12 bg-white/10 hover:bg-white/20 rounded-full flex items-center justify-center transition-all duration-300 hover:scale-110">
              <Mail className="w-5 h-5" />
            </a>
          </div>
        </div>
      </div>
      
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
        <ChevronDown className="w-6 h-6 text-white/60" />
      </div>
    </section>
  );
};

export default Hero;