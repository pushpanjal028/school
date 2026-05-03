import { motion } from 'framer-motion';

export default function Academics() {
  const subjects = {
    'Nursery': ['English', 'Hindi', 'Maths', 'EVS', 'Art & Craft'],
    'KG': ['English', 'Hindi', 'Maths', 'EVS', 'Computer', 'Art & Craft'],
    'Class 1-5': ['English', 'Hindi', 'Maths', 'EVS', 'Computer', 'Art', 'Physical Education'],
    'Class 6-8': ['English', 'Hindi', 'Sanskrit', 'Maths', 'Science', 'Social Studies', 'Computer', 'Art', 'Physical Education']
  };

  return (
    <main className="min-h-screen pt-24 pb-12 px-4 bg-white dark:bg-gray-900">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-12"
        >
          <h1 className="text-5xl font-bold mb-4">Academics</h1>
          <p className="text-xl text-gray-600 dark:text-gray-400">
            Comprehensive curriculum designed for all-round development
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {Object.entries(subjects).map(([level, subs], i) => (
            <motion.div
              key={level}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
              className="bg-gradient-to-br from-blue-50 to-purple-50 dark:from-gray-800 dark:to-gray-700 p-6 rounded-lg"
            >
              <h3 className="text-2xl font-bold mb-4">{level}</h3>
              <ul className="space-y-2">
                {subs.map(subject => (
                  <li key={subject} className="flex items-center gap-2">
                    <span className="text-blue-600">✓</span>
                    <span>{subject}</span>
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          className="mt-12 bg-green-50 dark:bg-gray-800 p-8 rounded-lg"
        >
          <h2 className="text-3xl font-bold mb-4">Our Teaching Methodology</h2>
          <p className="text-gray-700 dark:text-gray-300 mb-4">
            We follow a student-centric approach that emphasizes:
          </p>
          <ul className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <li className="flex items-start gap-3">
              <span className="text-2xl">📚</span>
              <div>
                <h4 className="font-bold">Conceptual Learning</h4>
                <p className="text-gray-600 dark:text-gray-400 text-sm">Understanding concepts deeply</p>
              </div>
            </li>
            <li className="flex items-start gap-3">
              <span className="text-2xl">🎯</span>
              <div>
                <h4 className="font-bold">Practical Application</h4>
                <p className="text-gray-600 dark:text-gray-400 text-sm">Real-world problem solving</p>
              </div>
            </li>
            <li className="flex items-start gap-3">
              <span className="text-2xl">👥</span>
              <div>
                <h4 className="font-bold">Collaborative Learning</h4>
                <p className="text-gray-600 dark:text-gray-400 text-sm">Group discussions and projects</p>
              </div>
            </li>
            <li className="flex items-start gap-3">
              <span className="text-2xl">💻</span>
              <div>
                <h4 className="font-bold">Technology Integration</h4>
                <p className="text-gray-600 dark:text-gray-400 text-sm">Digital tools and resources</p>
              </div>
            </li>
          </ul>
        </motion.div>
      </div>
    </main>
  );
}