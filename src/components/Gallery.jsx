export default function Gallery() {
  const images = [
    "https://content3.jdmagicbox.com/comp/muzaffarpur/c7/9999px621.x621.160207072319.f6c7/catalogue/sanjay-kirana-store-motipur-muzaffarpur-general-stores-w86ng.jpg",
    "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQluBruU6YAxGox7vkp4ZoUVa6F4KNezCiyIg&s",
    "https://munnastor.com/wp-content/uploads/2025/12/Our-products.webp",
    "https://static.investindia.gov.in/s3fs-public/2021-04/shutterstock_1188211069.jpg",
    "https://content.jdmagicbox.com/comp/abohar/w1/9999p1634.1634.181210170306.h4w1/catalogue/sidana-kirana-and-general-store-dodewala-abohar-grocery-stores-q5ov2hdkdw.jpg",
    "https://imgstaticcontent.lbb.in/lbbnew/wp-content/uploads/sites/1/2018/05/09131032/090518lemarch.jpg",
    "https://media.newindianexpress.com/TNIE%2Fimport%2F2020%2F4%2F12%2Foriginal%2FAn_app_for_kirana.jpg?w=480&auto=format%2Ccompress&fit=max",
    "https://imgmediagumlet.lbb.in/media/2019/08/5d5be72da2c996581f710a08_1566304045802.jpg",
    "https://cdn.apartmenttherapy.info/image/upload/f_jpg,q_auto:eco,c_fill,g_auto,w_1500,ar_4:3/k%2Farchive%2F5cce31c3c20f0f4fa192572d652107f0f6404ffe",
    "https://img77.uenicdn.com/image/upload/v1568735060/business/vasugoud/55bd4014-c59e-49b5-b54c-1acd6081a079.jpg",
  ];

  return (
    <section className="py-10 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4">
        <h2 className="text-2xl font-bold text-center mb-6">
          Shop & Stock Images
        </h2>

        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
          {images.map((img, i) => (
            <div
              key={i}
              className="overflow-hidden rounded-lg shadow hover:scale-105 transition"
            >
              <img
                src={img}
                alt="Kirana Shop"
                className="w-full h-40 object-cover"
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
