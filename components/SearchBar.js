import { motion } from "framer-motion";

export default function SearchBar() {
  return (
    <motion.div
      className="flex flex-col items-center my-6"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
    >
      <input
        type="text"
        placeholder="Search groceries..."
        className="w-2/3 p-3 border border-gray-300 rounded-full focus:ring-2 focus:ring-[var(--accent-color)]"
      />
    </motion.div>
  );
}
