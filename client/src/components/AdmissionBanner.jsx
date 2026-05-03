import { useUIStore } from '../store/uiStore';
import { FiX } from 'react-icons/fi';
import { motion } from 'framer-motion';

export default function AdmissionBanner() {
  const { showAdmissionBanner, closeBanner } = useUIStore();

  if (!showAdmissionBanner) return null;

  return (
    <motion.div
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      className="bg-gradient-to-r from-green-500 to-blue-600 text-white p-4 text-center mt-16 flex items-center justify-between"
    >
      <div className="flex-1">
        <p className="font-bold text-lg">🎓 Admissions Open for 2024-2025!</p>
        <p className="text-sm">Join Gyan Kunj Public School and excel in academics</p>
      </div>
      <button
        onClick={closeBanner}
        className="ml-4 p-2 hover:bg-white/20 rounded-full transition-colors"
      >
        <FiX size={20} />
      </button>
    </motion.div>
  );
}