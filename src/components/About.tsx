import React from 'react';
import { Code, Palette, Zap } from 'lucide-react';

const About = () => {
  return (
    <section className="py-24 bg-white">
      <div className="container mx-auto px-6">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-gray-800 mb-6">
              About Me
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              I'm a Deepak Kumar Vishwakarma who loves bringing ideas to life through code, 
              3D artistry, and innovative digital solutions.
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 gap-16 items-center">
            <div>
              <p className="text-lg text-gray-700 leading-relaxed mb-8">
                With a passion for cutting-edge web technologies and 3D design, I specialize in 
                creating immersive digital experiences that push the boundaries of what's possible 
                on the web. My work combines technical expertise with creative vision to deliver 
                solutions that are both functional and visually stunning.
              </p>
              
              <p className="text-lg text-gray-700 leading-relaxed mb-8">
                I believe in the power of technology to tell stories, solve problems, and create 
                meaningful connections between people and digital experiences.
              </p>
              
              <div className="flex flex-wrap gap-4">
                <span className="bg-purple-100 text-purple-800 px-4 py-2 rounded-full text-sm font-semibold">
                  3D Modeling
                </span>
                <span className="bg-blue-100 text-blue-800 px-4 py-2 rounded-full text-sm font-semibold">
                  WebGL
                </span>
                <span className="bg-green-100 text-green-800 px-4 py-2 rounded-full text-sm font-semibold">
                  React
                </span>
                <span className="bg-orange-100 text-orange-800 px-4 py-2 rounded-full text-sm font-semibold">
                  TypeScript
                </span>
              </div>
            </div>
            
            <div className="grid gap-8">
              <div className="bg-gradient-to-br from-purple-50 to-purple-100 p-8 rounded-2xl">
                <Code className="w-12 h-12 text-purple-600 mb-4" />
                <h3 className="text-xl font-bold text-gray-800 mb-3">Clean Code</h3>
                <p className="text-gray-600">
                  Writing maintainable, scalable, and efficient code that stands the test of time.
                </p>
              </div>
              
              <div className="bg-gradient-to-br from-blue-50 to-blue-100 p-8 rounded-2xl">
                <Palette className="w-12 h-12 text-blue-600 mb-4" />
                <h3 className="text-xl font-bold text-gray-800 mb-3">Creative Design</h3>
                <p className="text-gray-600">
                  Crafting beautiful, intuitive interfaces that provide exceptional user experiences.
                </p>
              </div>
              
              <div className="bg-gradient-to-br from-green-50 to-green-100 p-8 rounded-2xl">
                <Zap className="w-12 h-12 text-green-600 mb-4" />
                <h3 className="text-xl font-bold text-gray-800 mb-3">Performance</h3>
                <p className="text-gray-600">
                  Optimizing for speed and efficiency to deliver lightning-fast web experiences.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;