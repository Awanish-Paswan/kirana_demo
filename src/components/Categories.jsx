export default function Categories() {
  const items = [
    "Rice & Wheat",
    "Oil & Ghee",
    "Snacks & Biscuits",
    "FMCG Products",
    "Daily Essentials",
    "Beverages",
  ];

  return (
    <section className="py-10 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4">
        <h2 className="text-2xl font-bold text-center mb-6">
          Products / Categories
        </h2>

        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
          {items.map((item, i) => (
            <div
              key={i}
              className="bg-white p-5 rounded-lg shadow text-center font-semibold"
            >
              {item}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
