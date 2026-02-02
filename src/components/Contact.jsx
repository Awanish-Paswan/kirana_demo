export default function Contact() {
  return (
    <section className="py-10 bg-gray-50" id="map">
      <div className="max-w-7xl mx-auto px-4">
        <h2 className="text-2xl font-bold text-center mb-6">
          Contact Us
        </h2>

        <div className="grid md:grid-cols-2 gap-6">
          <div>
            <p className="mb-2">📞 Phone: 9876543210</p>
            <p className="mb-2">💬 WhatsApp Available</p>
            <p className="mb-2">📍 Address: Lucknow, Uttar Pradesh</p>
          </div>

          <iframe
            className="w-full h-64 rounded"
            src="https://www.google.com/maps?q=lucknow&output=embed"
            loading="lazy"
          ></iframe>
        </div>
      </div>
    </section>
  );
}
