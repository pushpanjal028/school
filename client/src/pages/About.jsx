import { motion } from 'framer-motion';

export default function About() {
  return (
    <main className="min-h-screen pt-24 pb-12 px-4 bg-white dark:bg-gray-900">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-12"
        >
          <h1 className="text-5xl font-bold mb-4">About Gyan Kunj</h1>
          <p className="text-xl text-gray-600 dark:text-gray-400">
            Excellence in Education Since 2015
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            className="bg-blue-50 dark:bg-gray-800 p-8 rounded-lg"
          >
            <h2 className="text-2xl font-bold mb-4">Our Mission</h2>
            <p className="text-gray-700 dark:text-gray-300">
              To provide quality education that develops the overall personality of students and prepares them for a global future while keeping them rooted in cultural values.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            className="bg-green-50 dark:bg-gray-800 p-8 rounded-lg"
          >
            <h2 className="text-2xl font-bold mb-4">Our Vision</h2>
            <p className="text-gray-700 dark:text-gray-300">
              To be a leading institution that nurtures young minds to become responsible citizens, critical thinkers, and lifelong learners in an ever-changing world.
            </p>
          </motion.div>
        </div>

        <div className="bg-gradient-to-r from-blue-600 to-purple-600 text-white p-8 rounded-lg">
          <h2 className="text-3xl font-bold mb-4">Why Choose Us?</h2>
          <ul className="space-y-3">
            <li>✅ Experienced and dedicated faculty</li>
            <li>✅ Modern curriculum aligned with CBSE standards</li>
            <li>✅ Focus on holistic development</li>
            <li>✅ State-of-the-art facilities</li>
            <li>✅ Regular parent-teacher interactions</li>
            <li>✅ Extracurricular activities and sports</li>
          </ul>
        </div>
      </div>
    </main>
  );
}