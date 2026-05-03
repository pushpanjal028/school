import { useState } from 'react';
import { motion } from 'framer-motion';

export default function Gallery() {
  const [selectedCategory, setSelectedCategory] = useState('all');

  const galleryItems = [
    { id: 1, category: 'events', title: 'Annual Sports Day', image: '🏃' },
    { id: 2, category: 'events', title: 'Science Fair', image: '🔬' },
    { id: 3, category: 'campus', title: 'School Building', image: '🏫' },
    { id: 4, category: 'campus', title: 'Classroom', image: '📚' },
    { id: 5, category: 'students', title: 'Student Success', image: '🎓' },
    { id: 6, category: 'activities', title: 'Art Class', image: '🎨' },
  ];

  const filtered = selectedCategory === 'all' 
    ? galleryItems 
    : galleryItems.filter(item => item.category === selectedCategory);

  return (
    <main className="min-h-screen pt-24 pb-12 px-4 bg-white dark:bg-gray-900">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-12"
        >
          <h1 className="text-5xl font-bold mb-4">Gallery</h1>
          <p className="text-xl text-gray-600 dark:text-gray-400">
            Moments from Gyan Kunj Public School
          </p>
        </motion.div>

        {/* Category Filter */}
        <div className="flex justify-center gap-4 mb-12 flex-wrap">
          {['all', 'events', 'campus', 'students', 'activities'].map(cat => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`px-6 py-2 rounded-lg font-bold transition-colors ${
                selectedCategory === cat
                  ? 'bg-blue-600 text-white'
                  : 'bg-gray-200 dark:bg-gray-800 text-gray-800 dark:text-white hover:bg-gray-300'
              }`}
            >
              {cat.charAt(0).toUpperCase() + cat.slice(1)}
            </button>
          ))}
        </div>

        {/* Gallery Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filtered.map((item, i) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ delay: i * 0.1 }}
              className="bg-gray-100 dark:bg-gray-800 rounded-lg overflow-hidden shadow-lg hover:shadow-xl transition-shadow cursor-pointer"
            >
              <div className="aspect-square flex items-center justify-center text-9xl bg-gradient-to-br from-blue-100 to-purple-100 dark:from-gray-700 dark:to-gray-600">
                {item.image}
              </div>
              <div className="p-4">
                <h3 className="text-lg font-bold">{item.title}</h3>
                <p className="text-gray-600 dark:text-gray-400 text-sm capitalize">{item.category}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </main>
  );
}