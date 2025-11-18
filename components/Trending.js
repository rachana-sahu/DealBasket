import Image from "next/image";

const products = [
  { name: "Atta", img: "/atta.png" },
  { name: "Rice", img: "/rice.png" },
  { name: "Detergent", img: "/detergent.png" },
  { name: "Coffee", img: "/coffee.png" },
];

export default function Trending() {
  return (
    <div className="mt-6 text-center">
      <h2 className="text-lg font-semibold text-gray-800">Trending Items</h2>
      <div className="flex justify-center space-x-4 mt-4">
        {products.map((product) => (
          <div key={product.name} className="p-2 rounded-lg bg-white shadow-md">
            <Image src={product.img} width={50} height={50} alt={product.name} />
            <p className="text-sm">{product.name}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
