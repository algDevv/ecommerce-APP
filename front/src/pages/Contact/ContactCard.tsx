import { motion } from "framer-motion";
import type { ReactNode } from "react";

interface ContactCardProps {
  icon: ReactNode;
  title: string;
  content: string;
  subtitle?: string;
}

const ContactCard = ({ icon, title, content, subtitle }: ContactCardProps) => {
  return (
    <motion.div
      className="flex items-start space-x-4 mb-6 p-4 bg-white rounded-lg shadow-sm hover:shadow-md transition-shadow"
      whileHover={{ scale: 1.02 }}
    >
      <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center flex-shrink-0">
        {icon}
      </div>
      <div>
        <h3 className="font-semibold text-gray-900 mb-1">{title}</h3>
        <p className="text-gray-600">{content}</p>
        {subtitle && <p className="text-sm text-gray-500 mt-1">{subtitle}</p>}
      </div>
    </motion.div>
  );
};

export default ContactCard;
