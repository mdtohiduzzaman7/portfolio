'use client'

import { motion } from 'framer-motion'
import { FiMail, FiPhone, FiMapPin } from 'react-icons/fi'

const Contact = () => {
  return (
    <section id="contact" className="py-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-4xl mx-auto">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-4xl font-bold mb-12 text-center"
        >
          Get In Touch
        </motion.h2>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="bg-white dark:bg-gray-800 rounded-lg shadow-lg p-8 md:p-12"
        >
          <div className="grid md:grid-cols-3 gap-8 mb-8">
            <div className="flex items-center gap-4">
              <div className="bg-blue-100 dark:bg-blue-900 p-3 rounded-lg">
                <FiMail className="text-blue-600 text-2xl" />
              </div>
              <div>
                <h3 className="font-bold mb-1">Email</h3>
                <a
                  href="mailto:mdtohiduzzaman7@gmail.com"
                  className="text-gray-600 dark:text-gray-400 hover:text-blue-600 transition-colors"
                >
                  mdtohiduzzaman7@gmail.com
                </a>
              </div>
            </div>

            <div className="flex items-center gap-4">
              <div className="bg-blue-100 dark:bg-blue-900 p-3 rounded-lg">
                <FiMapPin className="text-blue-600 text-2xl" />
              </div>
              <div>
                <h3 className="font-bold mb-1">Location</h3>
                <p className="text-gray-600 dark:text-gray-400">Bangladesh</p>
              </div>
            </div>

            <div className="flex items-center gap-4">
              <div className="bg-blue-100 dark:bg-blue-900 p-3 rounded-lg">
                <FiPhone className="text-blue-600 text-2xl" />
              </div>
              <div>
                <h3 className="font-bold mb-1">Availability</h3>
                <p className="text-gray-600 dark:text-gray-400">Remote/Hybrid</p>
              </div>
            </div>
          </div>

          <div className="text-center pt-8 border-t border-gray-200 dark:border-gray-700">
            <p className="text-gray-600 dark:text-gray-400 mb-6">
              I'm always open to new opportunities and interesting projects. Feel free to reach out!
            </p>
            <motion.a
              href="mailto:mdtohiduzzaman7@gmail.com"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="inline-block px-8 py-3 bg-blue-600 text-white rounded-lg font-semibold hover:bg-blue-700 transition-colors"
            >
              Send Me an Email
            </motion.a>
          </div>
        </motion.div>
      </div>
    </section>
  )
}

export default Contact
