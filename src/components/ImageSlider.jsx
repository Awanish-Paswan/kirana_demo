import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay } from "swiper/modules";
import "swiper/css";

export default function ImageSlider() {
 const images = [
  "https://content.jdmagicbox.com/comp/ludhiana/g1/0161px161.x161.200124215530.g3g1/catalogue/kamal-kirana-store-giaspura-ludhiana-provision-stores-r8ks2bs6ua.jpg?clr=",
  "https://imgs.etvbharat.com/etvbharat/prod-images/768-512-7987872-thumbnail-3x2-kira.jpg",
  "https://images.jdmagicbox.com/v2/comp/hyderabad/u5/040pxx40.xx40.100703151805.c8u5/catalogue/the-best-kirana-and-general-store-bazarghat-hyderabad-general-stores-rpvx1.jpg",
  "https://media.licdn.com/dms/image/v2/D5612AQHX4HjZypHh4w/article-cover_image-shrink_600_2000/article-cover_image-shrink_600_2000/0/1700448231451?e=2147483647&v=beta&t=UTEvLF6mLC9SJ2pEd0FW8pe-C-jDZPee5gPFS3UwPhc",
  "https://inc42.com/wp-content/uploads/2021/01/Untitled-design-63.jpg",
  "https://img.freepik.com/free-photo/dried-food-products-sold-market_181624-60209.jpg?semt=ais_user_personalization&w=740&q=80",
];

  return (
    <section>
      <Swiper
        modules={[Autoplay]}
        autoplay={{ delay: 2500 }}
        loop
        className="h-[220px] sm:h-[350px]"
      >
        {images.map((img, i) => (
          <SwiperSlide key={i}>
            <img
              src={img}
              alt="Shop"
              className="w-full h-full object-cover"
            />
          </SwiperSlide>
        ))}
      </Swiper>
    </section>
  );
}
