'use client'

import { motion } from 'framer-motion'

const Skills = () => {
  const skillCategories = [
    {
      title: '📝 Languages',
      skills: ['JavaScript', 'TypeScript', 'Golang', 'Python', 'C++', 'C'],
    },
    {
      title: '🎨 Frontend Development',
      skills: ['React', 'Next.js', 'Tailwind CSS', 'Bootstrap', 'shadcn/ui', 'HeroUI', 'Framer Motion', 'Axios'],
    },
    {
      title: '⚙️ Backend Development',
      skills: ['Node.js', 'Express.js', 'Golang', 'REST API', 'JWT', 'Better Auth', 'Docker', 'Nginx'],
    },
    {
      title: '🗄️ Database & ORM',
      skills: ['MongoDB', 'PostgreSQL', 'Prisma'],
    },
    {
      title: '🛠️ Tools & Technologies',
      skills: ['Git', 'GitHub', 'GitHub Actions', 'CI/CD', 'Firebase', 'Vercel', 'Netlify', 'Postman', 'Thunder Client', 'VS Code', 'Figma'],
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
    <section id="skills" className="py-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-6xl mx-auto">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-4xl font-bold mb-12 text-center"
        >
          Technical Skills
        </motion.h2>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid md:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          {skillCategories.map((category, idx) => (
            <motion.div
              key={idx}
              variants={itemVariants}
              className="bg-white dark:bg-gray-800 p-6 rounded-lg shadow-lg hover:shadow-xl transition-shadow"
            >
              <h3 className="text-xl font-bold mb-4 text-blue-600">{category.title}</h3>
              <div className="flex flex-wrap gap-2">
                {category.skills.map((skill, i) => (
                  <motion.span
                    key={i}
                    whileHover={{ scale: 1.05 }}
                    className="bg-blue-100 dark:bg-blue-900 text-blue-800 dark:text-blue-200 px-3 py-1 rounded-full text-sm font-medium cursor-default"
                  >
                    {skill}
                  </motion.span>
                ))}
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}

export default Skills
