import { FaPhoneAlt, FaWhatsapp, FaMapMarkerAlt } from "react-icons/fa";

export default function Header() {
  return (
    <header className="sticky top-0 z-50 bg-green-800 text-white shadow">
      <div className="max-w-7xl mx-auto px-4 py-3 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
        <div>
          <h1 className="text-xl font-bold">Sharma Kirana Supply</h1>
          <p className="text-sm text-green-100">
            Trusted Kirana Goods Supplier
          </p>
        </div>

        <div className="flex gap-2">
          <a
            href="tel:9876543210"
            className="flex items-center gap-1 bg-white text-green-800 px-3 py-2 rounded text-sm font-semibold"
          >
            <FaPhoneAlt /> Call
          </a>

          <a
            href="https://wa.me/919876543210"
            className="flex items-center gap-1 bg-orange-500 px-3 py-2 rounded text-sm font-semibold"
          >
            <FaWhatsapp /> WhatsApp
          </a>

          <a
            href="#map"
            className="flex items-center gap-1 border border-white px-3 py-2 rounded text-sm"
          >
            <FaMapMarkerAlt /> Map
          </a>
        </div>
      </div>
    </header>
  );
}
