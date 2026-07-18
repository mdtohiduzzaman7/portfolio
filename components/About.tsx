'use client'

import { motion } from 'framer-motion'

const About = () => {
  return (
    <section id="about" className="py-20 px-4 sm:px-6 lg:px-8 bg-gray-50 dark:bg-gray-900">
      <div className="max-w-6xl mx-auto">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-4xl font-bold mb-12 text-center"
        >
          About Me
        </motion.h2>

        <div className="grid md:grid-cols-2 gap-12">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <p className="text-lg text-gray-700 dark:text-gray-300 mb-6 leading-relaxed">
              I'm a passionate Full Stack Developer specializing in modern frontend and backend technologies.
              With a strong foundation in React, Next.js, Node.js, and Golang, I create scalable, responsive,
              and user-friendly web applications.
            </p>
            <p className="text-lg text-gray-700 dark:text-gray-300 mb-6 leading-relaxed">
              My approach is centered around writing clean, maintainable, and scalable code. I'm driven by
              problem-solving and continuous improvement, always looking for ways to build impactful products.
            </p>
            <p className="text-lg text-gray-700 dark:text-gray-300 leading-relaxed">
              Currently, I'm exploring System Design, Advanced Next.js patterns, Golang backend development,
              and Docker containerization to enhance my skills as a Software Engineer.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="bg-white dark:bg-black p-8 rounded-lg shadow-lg"
          >
            <h3 className="text-2xl font-bold mb-6">Key Highlights</h3>
            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <span className="text-blue-600 font-bold text-xl">🎯</span>
                <div>
                  <strong>Goal:</strong> Become a world-class Software Engineer
                </div>
              </li>
              <li className="flex items-start gap-3">
                <span className="text-blue-600 font-bold text-xl">🌱</span>
                <div>
                  <strong>Learning:</strong> System Design, Advanced Next.js, Golang & Docker
                </div>
              </li>
              <li className="flex items-start gap-3">
                <span className="text-blue-600 font-bold text-xl">💙</span>
                <div>
                  <strong>Passion:</strong> Building impactful products with clean architecture
                </div>
              </li>
              <li className="flex items-start gap-3">
                <span className="text-blue-600 font-bold text-xl">⚡</span>
                <div>
                  <strong>Approach:</strong> Clean, maintainable, and scalable code
                </div>
              </li>
              <li className="flex items-start gap-3">
                <span className="text-blue-600 font-bold text-xl">📍</span>
                <div>
                  <strong>Location:</strong> Bangladesh
                </div>
              </li>
              <li className="flex items-start gap-3">
                <span className="text-blue-600 font-bold text-xl">🌐</span>
                <div>
                  <strong>Available For:</strong> Remote | Onsite | Hybrid
                </div>
              </li>
            </ul>
          </motion.div>
        </div>
      </div>
    </section>
  )
}

export default About
