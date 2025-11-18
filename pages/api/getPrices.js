export default async function handler(req, res) {
  const { item } = req.query;

  const prices = [
    { name: item, price: Math.floor(Math.random() * 100), store: "Blinkit" },
    { name: item, price: Math.floor(Math.random() * 100), store: "Zepto" },
    { name: item, price: Math.floor(Math.random() * 100), store: "Instamart" },
  ];

  res.status(200).json(prices);
}
