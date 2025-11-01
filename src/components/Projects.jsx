import React from 'react';
import { FiFolder } from 'react-icons/fi'; // React Icon for project

const projects = [
  {
    id: 1,
    category: 'Web Development',
    title: 'LMS Website',
    subtitle: 'Learning Management System for Students',
    link: 'Live Demo',
    date: 'Sept 2025',
    type: 'WEB APPLICATION',
    status: 'COMPLETED',
    technologies: ['React', 'Tailwind CSS', 'Firebase'],
    bgColor: 'bg-indigo-500'
  },
  {
    id: 2,
    category: 'Web Development',
    title: 'Weather App',
    subtitle: 'Real-time Weather Forecast',
    link: 'Live Demo',
    date: 'Aug 2025',
    type: 'WEB APPLICATION',
    status: 'COMPLETED',
    technologies: ['React', 'OpenWeather API', 'CSS'],
    bgColor: 'bg-purple-500'
  },
  {
    id: 3,
    category: 'Web Development',
    title: 'Recipe Finder',
    subtitle: 'Search Recipes by Ingredients',
    link: 'Live Demo',
    date: 'Jul 2025',
    type: 'WEB APPLICATION',
    status: 'COMPLETED',
    technologies: ['React', 'Edamam API', 'Tailwind CSS'],
    bgColor: 'bg-teal-500'
  },
  {
    id: 4,
    category: 'E-Commerce',
    title: 'MFK Edibles',
    subtitle: 'Online Food Ordering Platform',
    link: 'Live Demo',
    date: 'Jun 2025',
    type: 'WEB APPLICATION',
    status: 'IN PROGRESS',
    technologies: ['React', 'Node.js', 'MongoDB', 'Stripe'],
    bgColor: 'bg-orange-500'
  }
];

const Projects = () => {

  const statusInfo = {
    'COMPLETED': {
      classes: 'font-bold text-green-500 bg-green-100 py-1 px-3 rounded-full text-xs',
      text: 'COMPLETED'
    },
    'IN PROGRESS': {
      classes: 'font-bold text-yellow-600 bg-yellow-100 py-1 px-3 rounded-full text-xs',
      text: 'IN PROGRESS'
    }
  }

  return (
    <div className="bg-gray-900 min-h-screen font-['Inter',_sans-serif] p-8 md:p-12">
      
      {/* Centered Title with React Icon */}
      <div className="flex justify-center items-center mb-12 text-white space-x-3">
        <FiFolder className="h-10 w-10" />
        <h1 className="text-4xl font-bold text-center">My Projects</h1>
      </div>

      {/* Projects Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 justify-items-center">
        {projects.map(project => (
          <div key={project.id} className="bg-white rounded-2xl shadow-lg w-full max-w-sm flex flex-col p-6">
            
            {/* Project Header */}
            <div className={`${project.bgColor} text-white p-5 rounded-2xl flex flex-col`}>
              <p className="text-sm font-semibold">{project.category}</p>
              <h3 className="text-2xl font-bold my-2">{project.title}</h3>
              <p className="text-xs font-medium uppercase tracking-wider mb-4">{project.subtitle}</p>
              <div className="flex items-center text-sm font-medium gap-2">
                <span>{project.link}</span>
                <span className="opacity-70">|</span>
                <span>{project.date}</span>
              </div>
            </div>

            {/* Project Type & Status */}
            <div className="flex justify-between items-center mt-4 mb-4 text-sm">
              <span className="text-gray-500 font-medium">{project.type}</span>
              <span className={statusInfo[project.status].classes}>{statusInfo[project.status].text}</span>
            </div>

            {/* Technologies */}
            <div className="mb-4">
              <h4 className="font-bold text-gray-800 mb-2">Technologies</h4>
              <div className="flex flex-wrap gap-2">
                {project.technologies.map(tech => (
                  <span key={tech} className="bg-gray-100 text-gray-700 text-xs font-medium px-3 py-1.5 rounded-lg">{tech}</span>
                ))}
              </div>
            </div>

            {/* Action Buttons */}
            <div className="flex justify-between mt-auto">
              <button className="font-semibold text-gray-600 hover:text-gray-800 transition-colors">View on GitHub</button>
              <button className="bg-gray-800 text-white font-semibold py-2 px-4 rounded-full hover:bg-gray-900 transition-colors">Learn More</button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Projects;
