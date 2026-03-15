import React from 'react';
import { motion } from 'framer-motion';
import { ExternalLink, Github } from 'lucide-react';
import { Button } from '@/components/ui/button';

const Projects = () => {
  const projects = [
    {
      title: 'Smile Artist — Social Platform for Writers',
      description:
        'Built a full-stack social platform with authentication, profiles, follow system, and dynamic content feeds. Implemented real-time Buddy matchmaking chat using Supabase Realtime. Designed scalable PostgreSQL schema and integrated backend logic. Added notifications, search, trending, and theme customization.',
      technologies: [
        'React',
        'TypeScript',
        'Supabase',
        'PostgreSQL',
        'Vite',
        'Tailwind CSS',
        'AI microservice'
      ],
      date: 'Ongoing',
      demoLink: 'https://app.smileartist.org',
      githubLink: 'https://github.com/Smileartist/smileartist-frontend'
    },
    {
      title: 'Role Fit - AI-powered resume tailoring platform',
      description:
        'RoleFit is designed to help job seekers apply faster by automatically aligning their resume with job requirements and improving ATS compatibility.',
      technologies: ['Next.js', 'OpenAI', 'Supabase', 'PostgreSQL', 'Plasmo-react', 'Tailwind CSS'],
      date: 'Ongoing',
      demoLink: 'https://rolefitai.smileartist.org',
      githubLink: 'https://github.com/Smileartist/RoleFit'
    },
    {
      title: 'Kharcha-Paani — Personal Finance Tracker',
      description:
        'Developed responsive expense tracking app with real-time balance updates. Implemented secure authentication and row-level security policies. Built transaction management system with multi-language and currency support. Designed mobile-optimized dashboard with adaptive navigation.',
      technologies: [
        'React',
        'Vite',
        'Firebase',
        'Firestore',
        'Tailwind CSS'
      ],
      date: 'Ongoing',
      demoLink: 'https://app.kharcha-paani.smileartist.org',
      githubLink: 'https://github.com/Smileartist/Kharcha-Paani'
    },
    {
      title: 'Prompt AI - AI-powered prompt engineering platform and library',
      description:
        'PromptVault is a small AI-powered productivity tool designed to help users generate, organize, and manage AI prompts The application converts simple user ideas into structured prompts, automatically categorizes them using AI, and stores them in a searchable prompt library.',
      technologies: ['React', 'Vite', 'Firebase', 'Firestore', 'Tailwind CSS', 'OpenAI', 'Python', 'Flask API'],
      date: 'Ongoing',
      demoLink: 'https://promptai.smileartist.org',
      githubLink: 'https://github.com/Smileartist/PromptAI'
    },
    {
      title: 'Secure Steps — Real-Time Safety App',
      description:
        'Built geolocation-based safety platform with real-time risk zone reporting. Implemented SOS system storing live GPS coordinates in Firestore. Integrated interactive mapping and contact management workflow. Designed community-driven alert and reporting system.',
      technologies: ['JavaScript', 'Firebase', 'Firestore', 'Leaflet.js'],
      date: 'Ongoing',
      demoLink: 'https://securesteps.smileartist.org',
      githubLink: 'https://github.com/Smileartist/secure-steps'
    }

  ];

  return (
    <section id="projects" className="py-20 px-4 bg-slate-950">
      <div className="container mx-auto">

        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
            Featured Projects
          </h2>
          <div className="w-20 h-1 bg-blue-400 mx-auto mb-6"></div>
          <p className="text-white/70 text-lg max-w-2xl mx-auto">
            A selection of my web development projects
          </p>
        </motion.div>

        {/* Projects Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project, index) => (
            <motion.div
              key={project.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              whileHover={{ y: -8 }}
              className="bg-slate-800/50 backdrop-blur-sm border border-blue-400/20 rounded-xl overflow-hidden flex flex-col"
            >
              <div className="p-6 flex flex-col flex-grow">
                <h3 className="text-xl font-bold text-white mb-3">
                  {project.title}
                </h3>

                <p className="text-white/70 text-sm mb-4 flex-grow">
                  {project.description}
                </p>

                <div className="flex flex-wrap gap-2 mb-4">
                  {project.technologies.map((tech) => (
                    <span
                      key={tech}
                      className="px-3 py-1 bg-blue-400/10 border border-blue-400/30 rounded-full text-blue-300 text-xs"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                <div className="flex gap-3 mt-auto">
                  {project.demoLink && (
                    <Button
                      asChild
                      variant="outline"
                      size="sm"
                      className="border-blue-400 text-blue-400 hover:bg-blue-400/10 flex-1"
                    >
                      <a
                        href={project.demoLink}
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        <ExternalLink size={16} className="mr-2" />
                        Live Demo
                      </a>
                    </Button>
                  )}

                  <Button
                    asChild
                    variant="outline"
                    size="sm"
                    className="border-blue-400 text-blue-400 hover:bg-blue-400/10"
                  >
                    <a
                      href={project.githubLink}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <Github size={16} className="mr-2" />
                      Code
                    </a>
                  </Button>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
};

export default Projects;