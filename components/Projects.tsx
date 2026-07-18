'use client'

import { motion } from 'framer-motion'
import { FiExternalLink, FiGithub } from 'react-icons/fi'

const Projects = () => {
  const projects = [
    {
      id: 1,
      title: 'E-Commerce Platform',
      description: 'A full-stack e-commerce platform with user authentication, product management, and payment integration.',
      tech: ['Next.js', 'TypeScript', 'Tailwind CSS', 'PostgreSQL', 'Prisma', 'Stripe'],
      github: '#',
      live: '#',
    },
    {
      id: 2,
      title: 'Task Management App',
      description: 'A collaborative task management application with real-time updates and team collaboration features.',
      tech: ['React', 'Node.js', 'MongoDB', 'Socket.io', 'Tailwind CSS'],
      github: '#',
      live: '#',
    },
    {
      id: 3,
      title: 'Blog Platform',
      description: 'A modern blog platform with markdown support, commenting system, and SEO optimization.',
      tech: ['Next.js', 'MDX', 'PostgreSQL', 'Prisma', 'Tailwind CSS'],
      github: '#',
      live: '#',
    },
    {
      id: 4,
      title: 'API Gateway',
      description: 'A scalable API gateway built with Golang, handling authentication, rate limiting, and request routing.',
      tech: ['Golang', 'Docker', 'PostgreSQL', 'Nginx', 'Redis'],
      github: '#',
      live: '#',
    },
    {
      id: 5,
      title: 'Analytics Dashboard',
      description: 'An analytics dashboard with real-time data visualization and comprehensive reporting features.',
      tech: ['React', 'Chart.js', 'Express.js', 'MongoDB', 'Tailwind CSS'],
      github: '#',
      live: '#',
    },
    {
      id: 6,
      title: 'Chat Application',
      description: 'A real-time chat application with user authentication, group messaging, and media sharing.',
      tech: ['React', 'Node.js', 'Socket.io', 'MongoDB', 'Tailwind CSS'],
      github: '#',
      live: '#',
    },
  ]

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
      },
    },
  }

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.5 },
    },
  }

  return (
    <section id="projects" className="py-20 px-4 sm:px-6 lg:px-8 bg-gray-50 dark:bg-gray-900">
      <div className="max-w-6xl mx-auto">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-4xl font-bold mb-12 text-center"
        >
          Featured Projects
        </motion.h2>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid md:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          {projects.map((project) => (
            <motion.div
              key={project.id}
              variants={itemVariants}
              className="bg-white dark:bg-black rounded-lg overflow-hidden shadow-lg hover:shadow-xl transition-shadow"
            >
              <div className="p-6">
                <h3 className="text-xl font-bold mb-2 text-blue-600">{project.title}</h3>
                <p className="text-gray-600 dark:text-gray-400 mb-4 text-sm">{project.description}</p>

                <div className="flex flex-wrap gap-2 mb-4">
                  {project.tech.map((tech, idx) => (
                    <span
                      key={idx}
                      className="bg-blue-100 dark:bg-blue-900 text-blue-800 dark:text-blue-200 px-2 py-1 rounded text-xs font-medium"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                <div className="flex gap-3 pt-4 border-t border-gray-200 dark:border-gray-700">
                  <motion.a
                    href={project.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    whileHover={{ scale: 1.1 }}
                    className="flex items-center gap-2 text-gray-600 dark:text-gray-400 hover:text-blue-600 transition-colors text-sm font-medium"
                  >
                    <FiGithub size={16} />
                    Code
                  </motion.a>
                  <motion.a
                    href={project.live}
                    target="_blank"
                    rel="noopener noreferrer"
                    whileHover={{ scale: 1.1 }}
                    className="flex items-center gap-2 text-gray-600 dark:text-gray-400 hover:text-blue-600 transition-colors text-sm font-medium"
                  >
                    <FiExternalLink size={16} />
                    Live
                  </motion.a>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}

export default Projects
