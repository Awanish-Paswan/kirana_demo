export default function WhyChooseUs() {
  const reasons = [
    "Bulk Supply Available",
    "Trusted Local Distributor",
    "On-Time Delivery",
    "Best Wholesale Rates",
  ];

  return (
    <section className="py-10">
      <div className="max-w-7xl mx-auto px-4">
        <h2 className="text-2xl font-bold text-center mb-6">
          Why Choose Us
        </h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4">
          {reasons.map((r, i) => (
            <div
              key={i}
              className="bg-green-50 border-l-4 border-green-600 p-4 rounded shadow"
            >
              ✅ {r}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
