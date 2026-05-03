import { FiMessageCircle } from 'react-icons/fi';

export default function WhatsAppButton() {
  const phoneNumber = '918765432100'; // Replace with actual number
  const message = 'Hello! I want to know more about admissions at Gyan Kunj Public School.';
  const whatsappLink = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(message)}`;

  return (
    <a
      href={whatsappLink}
      target="_blank"
      rel="noopener noreferrer"
      className="fixed bottom-6 right-6 bg-green-500 text-white p-4 rounded-full shadow-lg hover:bg-green-600 transition-colors z-40 flex items-center justify-center"
      title="Chat with us on WhatsApp"
    >
      <FiMessageCircle size={28} />
    </a>
  );
}