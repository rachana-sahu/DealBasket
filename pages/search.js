import { useState } from "react";
import axios from "axios";

export default function SearchResults() {
  const [results, setResults] = useState([]);

  const searchGrocery = async () => {
    const res = await axios.get("/api/getPrices?item=Milk");
    setResults(res.data);
  };

  return (
    <div className="p-6">
      <button
        onClick={searchGrocery}
        className="px-4 py-2 bg-blue-500 text-white rounded-lg shadow-lg"
      >
        Get Best Prices
      </button>

      <div className="mt-4">
        {results.map((item, index) => (
          <div key={index} className="p-3 bg-white shadow-md rounded-md my-3">
            {item.name} - ₹{item.price} on {item.store}
          </div>
        ))}
      </div>
    </div>
  );
}
