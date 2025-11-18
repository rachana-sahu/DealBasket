import Header from "../components/Header";
import SearchBar from "../components/SearchBar";
import { motion } from "framer-motion";

export default function Home() {
  return (
    <div>
      <Header />
      <SearchBar />

      {/* 📦 Grocery Platforms */}
      <motion.div 
        className="flex justify-center gap-4 my-4"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.6 }}
      >
        <img src="/blinkit.png" className="h-10 w-10" />
        <img src="/instamart.png" className="h-10 w-10" />
        <img src="/zepto.png" className="h-10 w-10" />
        <img src="/bigbasket.png" className="h-10 w-10" />
      </motion.div>

      {/* 🛍️ Trending Products */}
      <motion.div 
        className="product-grid"
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7 }}
      >
        <div className="product-card">🍎 Apples</div>
        <div className="product-card">🍞 Bread</div>
        <div className="product-card">🥛 Milk</div>
        <div className="product-card">🥦 Broccoli</div>
      </motion.div>
    </div>
  );
}
