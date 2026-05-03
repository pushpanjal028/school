import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import HeroScene from '../scenes/HeroScene';

export default function Home() {
  return (
    <main className="min-h-screen">
      {/* Hero Section */}
      <section className="h-screen flex items-center justify-center relative overflow-hidden pt-16">
        <div className="absolute inset-0 z-0">
          <HeroScene />
        </div>
        <div className="relative z-10 text-center text-white px-4">
          <motion.h1
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-5xl md:text-7xl font-bold mb-4 drop-shadow-lg"
          >
            Gyan Kunj Public School
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-xl md:text-2xl mb-8 drop-shadow-lg"
          >
            Excellence in Education from Nursery to Class 8
          </motion.p>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.4 }}
            className="flex gap-4 justify-center flex-wrap"
          >
            <Link
              to="/admissions"
              className="bg-yellow-400 text-gray-900 px-8 py-3 rounded-lg font-bold hover:bg-yellow-500 transition-colors"
            >
              Admissions
            </Link>
            <Link
              to="/about"
              className="bg-white/20 text-white px-8 py-3 rounded-lg font-bold hover:bg-white/30 transition-colors border border-white"
            >
              Learn More
            </Link>
          </motion.div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 px-4 bg-gray-50 dark:bg-gray-900">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-4xl font-bold text-center mb-12">Why Choose Us?</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { icon: '📚', title: 'Quality Education', desc: 'Comprehensive curriculum with modern teaching methods' },
              { icon: '🏆', title: 'Excellence', desc: 'Consistent performance in academics and co-curricular activities' },
              { icon: '👨‍🏫', title: 'Expert Faculty', desc: 'Experienced and dedicated teachers committed to student growth' },
            ].map((feature, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.2 }}
                className="p-6 bg-white dark:bg-gray-800 rounded-lg shadow-lg text-center"
              >
                <div className="text-5xl mb-4">{feature.icon}</div>
                <h3 className="text-xl font-bold mb-2">{feature.title}</h3>
                <p className="text-gray-600 dark:text-gray-400">{feature.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Principal's Message */}
      <section className="py-20 px-4 bg-blue-600 text-white">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-4xl font-bold mb-8">Principal's Message</h2>
          <div className="bg-white/10 p-8 rounded-lg backdrop-blur-sm">
            <p className="text-lg leading-relaxed mb-6">
              "Welcome to Gyan Kunj Public School. We are committed to providing holistic education that nurtures academic excellence and personal growth. Our mission is to prepare students for a global future while keeping them rooted in our cultural values."
            </p>
            <p className="font-semibold">- Dr. Rajesh Kumar, Principal</p>
          </div>
        </div>
      </section>
    </main>
  );
}