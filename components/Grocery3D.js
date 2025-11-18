import Image from "next/image";

const platforms = [
  { name: "Blinkit", logo: "/blinkit.png" },
  { name: "Instamart", logo: "/instamart.png" },
  { name: "Zepto", logo: "/zepto.png" },
  { name: "BigBasket", logo: "/bigbasket.png" },
];

export default function Grocery3D() {
  return (
    <div className="flex justify-center space-x-4 mt-6">
      {platforms.map((platform) => (
        <div key={platform.name} className="bg-white p-4 rounded-lg shadow-md">
          <Image src={platform.logo} width={60} height={60} alt={platform.name} />
        </div>
      ))}
    </div>
  );
}
